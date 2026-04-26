// src/assets/queueSimulation.js

// ─────────────────────────────────────────────────────────────────────────────
// 1. توليد الأحداث العشوائية مع الأرقام العشوائية
// ─────────────────────────────────────────────────────────────────────────────

function generateRandomFromDistribution(distribution, returnRandomDigit = false) {
  if (!distribution || distribution.length === 0) {
    return returnRandomDigit ? { time: 1, randomDigit: 1, from: 1, to: 100 } : 1
  }
  
  const random = Math.random()
  const randomDigit = Math.floor(random * 100) + 1
  let cumulative = 0
  let cumulativePercent = 0
  let prevCumulativePercent = 0
  
  for (const item of distribution) {
    prevCumulativePercent = cumulativePercent
    cumulative += item.probability
    cumulativePercent = cumulative * 100
    
    if (random <= cumulative) {
      if (returnRandomDigit) {
        return { 
          time: item.time, 
          randomDigit: randomDigit,
          from: Math.floor(prevCumulativePercent) + 1,
          to: Math.floor(cumulativePercent)
        }
      }
      return item.time
    }
  }
  
  const lastItem = distribution[distribution.length - 1]
  if (returnRandomDigit) {
    return { 
      time: lastItem?.time || 1, 
      randomDigit: randomDigit,
      from: Math.floor((1 - (lastItem?.probability || 0)) * 100) + 1,
      to: 100
    }
  }
  return lastItem?.time || 1
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. المحاكاة الرئيسية (Single Server Queue)
// ─────────────────────────────────────────────────────────────────────────────

export function simulateQueue(services, interarrivals, nCustomers) {
  if (!services || services.length === 0 || !interarrivals || interarrivals.length === 0 || nCustomers <= 0) {
    return {
      results: [],
      queueLengthOverTime: [],
      simulationInfo: { numberOfCustomers: 0, systemStartTime: 0, systemEndTime: 0, totalSimulationTime: 0 },
      waitingInfo: { totalWaitingTime: 0, numberOfCustomersWaiting: 0, averageWaitingTime: 0, averageWaitingTimeForWaiting: 0, waitingProbability: 0 },
      systemInfo: { averageSystemIdleTime: 0, totalSystemIdleTime: 0, systemIdleProbability: 0, totalServiceTime: 0, averageServiceTime: 0, serverUtilization: 0 }
    }
  }

  const events = []
  let currentTime = 0
  let nextArrival = generateRandomFromDistribution(interarrivals, true)
  let nextArrivalTime = nextArrival.time
  
  // توليد أحداث الوصول
  for (let i = 1; i <= nCustomers; i++) {
    const arrivalTime = currentTime + nextArrivalTime
    events.push({
      type: "Arrival",
      customerID: i,
      time: arrivalTime,
      interarrivalTime: nextArrivalTime,
      arrivalRandomDigit: nextArrival.randomDigit,
      interarrivalFrom: nextArrival.from,
      interarrivalTo: nextArrival.to
    })
    currentTime = arrivalTime
    
    if (i < nCustomers) {
      nextArrival = generateRandomFromDistribution(interarrivals, true)
      nextArrivalTime = nextArrival.time
    }
  }
  
  events.sort((a, b) => a.time - b.time)
  
  const results = []
  let serverFreeTime = 0
  let totalWaitTime = 0
  let totalSystemTime = 0
  let queueLengthSum = 0
  let lastEventTime = events[0]?.time || 0
  let currentQueueLength = 0
  const queueLengthOverTime = []
  
  let customersWhoWaited = 0
  let totalServiceTime = 0
  let lastDepartureTime = 0
  
  for (const event of events) {
    const timeDiff = event.time - lastEventTime
    queueLengthSum += currentQueueLength * timeDiff
    lastEventTime = event.time
    
    if (event.type === "Arrival") {
      const serviceResult = generateRandomFromDistribution(services, true)
      const serviceTime = serviceResult.time
      const serviceRandomDigit = serviceResult.randomDigit
      const serviceFrom = serviceResult.from
      const serviceTo = serviceResult.to
      
      const waitTime = Math.max(0, serverFreeTime - event.time)
      const startServiceTime = Math.max(event.time, serverFreeTime)
      const departureTime = startServiceTime + serviceTime
      const systemTime = departureTime - event.time
      const serverIdleTime = results.length === 0 ? 0 : Math.max(0, event.time - (results[results.length - 1]?.departureTime || event.time))
      
      if (waitTime > 0) {
        currentQueueLength++
        customersWhoWaited++
      }
      
      totalWaitTime += waitTime
      totalSystemTime += systemTime
      totalServiceTime += serviceTime
      
      results.push({
        customerID: event.customerID,
        arrivalTime: event.time,
        interarrivalTime: event.interarrivalTime,
        arrivalRandomDigit: event.arrivalRandomDigit,
        interarrivalFrom: event.interarrivalFrom || 1,
        interarrivalTo: event.interarrivalTo || 100,
        serviceRandomDigit: serviceRandomDigit,
        serviceFrom: serviceFrom,
        serviceTo: serviceTo,
        serviceTime: serviceTime,
        startServiceTime: startServiceTime,
        waitTime: waitTime,
        serverIdleTime: serverIdleTime,
        departureTime: departureTime,
        systemTime: systemTime
      })
      
      serverFreeTime = departureTime
      lastDepartureTime = departureTime
      
      events.push({
        type: "Departure",
        customerID: event.customerID,
        time: departureTime
      })
      
      events.sort((a, b) => a.time - b.time)
    } else if (event.type === "Departure") {
      currentQueueLength = Math.max(0, currentQueueLength - 1)
    }
    
    queueLengthOverTime.push({
      time: event.time,
      queueLength: currentQueueLength
    })
  }
  
  const systemStartTime = results[0]?.arrivalTime || 0
  const systemEndTime = lastDepartureTime
  const totalTime = Math.max(0.01, systemEndTime - systemStartTime)
  
  let totalIdleTime = 0
  let lastBusyEndTime = systemStartTime
  
  for (const customer of results) {
    if (customer.arrivalTime > lastBusyEndTime) {
      totalIdleTime += customer.arrivalTime - lastBusyEndTime
    }
    lastBusyEndTime = Math.max(lastBusyEndTime, customer.departureTime)
  }
  
  const serverBusyTime = totalTime - totalIdleTime
  const serverUtilization = serverBusyTime / totalTime
  const waitingProbability = results.length > 0 ? customersWhoWaited / results.length : 0
  const avgWaitTimeForWaiting = customersWhoWaited > 0 ? totalWaitTime / customersWhoWaited : 0
  const systemIdleProbability = totalTime > 0 ? totalIdleTime / totalTime : 0
  const avgServiceTime = results.length > 0 ? totalServiceTime / results.length : 0
  
  return {
    results,
    queueLengthOverTime,
    simulationInfo: {
      numberOfCustomers: results.length,
      systemStartTime: parseFloat(systemStartTime.toFixed(2)),
      systemEndTime: parseFloat(systemEndTime.toFixed(2)),
      totalSimulationTime: parseFloat(totalTime.toFixed(2))
    },
    waitingInfo: {
      totalWaitingTime: parseFloat(totalWaitTime.toFixed(2)),
      numberOfCustomersWaiting: customersWhoWaited,
      averageWaitingTime: results.length > 0 ? parseFloat((totalWaitTime / results.length).toFixed(2)) : 0,
      averageWaitingTimeForWaiting: parseFloat(avgWaitTimeForWaiting.toFixed(2)),
      waitingProbability: parseFloat(waitingProbability.toFixed(4))
    },
    systemInfo: {
      averageSystemIdleTime: results.length > 0 ? parseFloat((totalIdleTime / results.length).toFixed(2)) : 0,
      totalSystemIdleTime: parseFloat(totalIdleTime.toFixed(2)),
      systemIdleProbability: parseFloat(systemIdleProbability.toFixed(4)),
      totalServiceTime: parseFloat(totalServiceTime.toFixed(2)),
      averageServiceTime: parseFloat(avgServiceTime.toFixed(2)),
      serverUtilization: parseFloat(serverUtilization.toFixed(4))
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. تحويل النتائج لجدول الأحداث
// ─────────────────────────────────────────────────────────────────────────────

export function getTableData(simulationResults) {
  if (!simulationResults?.results?.length) return []
  
  return simulationResults.results.map(customer => ({
    type: "Arrival",
    customerID: customer.customerID,
    time: customer.arrivalTime.toFixed(2)
  }))
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. حساب المقاييس المشتقة
// ─────────────────────────────────────────────────────────────────────────────

export function getDerivedMetrics(simulationResults) {
  if (!simulationResults?.simulationInfo) {
    return {
      "Simulation Information": {
        "Number of Customers": 0,
        "System Start Time": 0,
        "System End Time": 0
      },
      "Waiting Information": {
        "Total Waiting Time": 0,
        "Number of Customers Waiting": 0,
        "Average Waiting Time": 0,
        "Average Waiting Time (For Waiting Customers)": 0,
        "Waiting Probability": 0
      },
      "System Information": {
        "Average System Idle Time": 0,
        "Total System Idle Time": 0,
        "System Idle Probability": 0,
        "Total Service Time": 0,
        "Average Service Time": 0
      }
    }
  }
  
  return {
    "Simulation Information": {
      "Number of Customers": simulationResults.simulationInfo.numberOfCustomers,
      "System Start Time": simulationResults.simulationInfo.systemStartTime,
      "System End Time": simulationResults.simulationInfo.systemEndTime
    },
    "Waiting Information": {
      "Total Waiting Time": simulationResults.waitingInfo.totalWaitingTime,
      "Number of Customers Waiting": simulationResults.waitingInfo.numberOfCustomersWaiting,
      "Average Waiting Time": simulationResults.waitingInfo.averageWaitingTime,
      "Average Waiting Time (For Waiting Customers)": simulationResults.waitingInfo.averageWaitingTimeForWaiting,
      "Waiting Probability": simulationResults.waitingInfo.waitingProbability
    },
    "System Information": {
      "Average System Idle Time": simulationResults.systemInfo.averageSystemIdleTime,
      "Total System Idle Time": simulationResults.systemInfo.totalSystemIdleTime,
      "System Idle Probability": simulationResults.systemInfo.systemIdleProbability,
      "Total Service Time": simulationResults.systemInfo.totalServiceTime,
      "Average Service Time": simulationResults.systemInfo.averageServiceTime
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. حساب الـ Score (8 مقاييس كاملة)
// ─────────────────────────────────────────────────────────────────────────────

export function getScore(derivedData) {
  const waitingInfo = derivedData["Waiting Information"] || {}
  const systemInfo = derivedData["System Information"] || {}
  const simInfo = derivedData["Simulation Information"] || {}
  
  const totalCustomers = simInfo["Number of Customers"] || 1
  const totalWaitingTime = waitingInfo["Total Waiting Time"] || 0
  const customersWaiting = waitingInfo["Number of Customers Waiting"] || 0
  const avgWaitTime = waitingInfo["Average Waiting Time"] || 0
  const avgWaitForWaiting = waitingInfo["Average Waiting Time (For Waiting Customers)"] || 0
  const waitingProb = waitingInfo["Waiting Probability"] || 0
  const avgIdleTime = systemInfo["Average System Idle Time"] || 0
  const totalIdleTime = systemInfo["Total System Idle Time"] || 0
  const idleProb = systemInfo["System Idle Probability"] || 0
  
  // 1. Total Waiting Time Score
  let totalWaitingTimeScore = 0
  const maxAcceptableTotalWait = totalCustomers * 5
  if (totalWaitingTime <= 0) totalWaitingTimeScore = 100
  else if (totalWaitingTime <= maxAcceptableTotalWait * 0.2) totalWaitingTimeScore = 90
  else if (totalWaitingTime <= maxAcceptableTotalWait * 0.4) totalWaitingTimeScore = 80
  else if (totalWaitingTime <= maxAcceptableTotalWait * 0.6) totalWaitingTimeScore = 65
  else if (totalWaitingTime <= maxAcceptableTotalWait * 0.8) totalWaitingTimeScore = 50
  else if (totalWaitingTime <= maxAcceptableTotalWait) totalWaitingTimeScore = 35
  else totalWaitingTimeScore = 20
  
  // 2. Number of Customers Waiting Score
  let customersWaitingScore = 0
  if (customersWaiting === 0) customersWaitingScore = 100
  else if (customersWaiting <= totalCustomers * 0.2) customersWaitingScore = 85
  else if (customersWaiting <= totalCustomers * 0.4) customersWaitingScore = 70
  else if (customersWaiting <= totalCustomers * 0.6) customersWaitingScore = 55
  else if (customersWaiting <= totalCustomers * 0.8) customersWaitingScore = 40
  else customersWaitingScore = 25
  
  // 3. Average Waiting Time Score
  let avgWaitTimeScore = 0
  if (avgWaitTime <= 0.5) avgWaitTimeScore = 100
  else if (avgWaitTime <= 1) avgWaitTimeScore = 90
  else if (avgWaitTime <= 2) avgWaitTimeScore = 80
  else if (avgWaitTime <= 3) avgWaitTimeScore = 70
  else if (avgWaitTime <= 4) avgWaitTimeScore = 60
  else if (avgWaitTime <= 5) avgWaitTimeScore = 50
  else if (avgWaitTime <= 7) avgWaitTimeScore = 40
  else if (avgWaitTime <= 10) avgWaitTimeScore = 30
  else if (avgWaitTime <= 15) avgWaitTimeScore = 20
  else avgWaitTimeScore = 10
  
  // 4. Average Waiting Time (For Waiting Customers) Score
  let avgWaitForWaitingScore = 0
  if (avgWaitForWaiting <= 1) avgWaitForWaitingScore = 100
  else if (avgWaitForWaiting <= 2) avgWaitForWaitingScore = 85
  else if (avgWaitForWaiting <= 3) avgWaitForWaitingScore = 70
  else if (avgWaitForWaiting <= 5) avgWaitForWaitingScore = 55
  else if (avgWaitForWaiting <= 7) avgWaitForWaitingScore = 40
  else if (avgWaitForWaiting <= 10) avgWaitForWaitingScore = 30
  else if (avgWaitForWaiting <= 15) avgWaitForWaitingScore = 20
  else avgWaitForWaitingScore = 10
  
  // 5. Waiting Probability Score
  let waitingProbScore = 0
  if (waitingProb <= 0.1) waitingProbScore = 100
  else if (waitingProb <= 0.2) waitingProbScore = 90
  else if (waitingProb <= 0.3) waitingProbScore = 80
  else if (waitingProb <= 0.4) waitingProbScore = 70
  else if (waitingProb <= 0.5) waitingProbScore = 60
  else if (waitingProb <= 0.6) waitingProbScore = 50
  else if (waitingProb <= 0.7) waitingProbScore = 40
  else if (waitingProb <= 0.8) waitingProbScore = 30
  else if (waitingProb <= 0.9) waitingProbScore = 20
  else waitingProbScore = 10
  
  // 6. Average System Idle Time Score
  let avgSystemIdleTimeScore = 0
  if (avgIdleTime >= 0.8 && avgIdleTime <= 1.2) avgSystemIdleTimeScore = 100
  else if (avgIdleTime >= 0.6 && avgIdleTime <= 1.4) avgSystemIdleTimeScore = 85
  else if (avgIdleTime >= 0.4 && avgIdleTime <= 1.6) avgSystemIdleTimeScore = 70
  else if (avgIdleTime >= 0.2 && avgIdleTime <= 1.8) avgSystemIdleTimeScore = 55
  else if (avgIdleTime >= 0.1 && avgIdleTime <= 2.0) avgSystemIdleTimeScore = 40
  else avgSystemIdleTimeScore = 25
  
  // 7. Total System Idle Time Score
  let totalSystemIdleTimeScore = 0
  const totalSimTime = totalCustomers * 2 || 1
  const idlePercentage = totalIdleTime / totalSimTime
  if (idlePercentage >= 0.2 && idlePercentage <= 0.35) totalSystemIdleTimeScore = 100
  else if (idlePercentage >= 0.15 && idlePercentage <= 0.45) totalSystemIdleTimeScore = 85
  else if (idlePercentage >= 0.1 && idlePercentage <= 0.55) totalSystemIdleTimeScore = 70
  else if (idlePercentage >= 0.05 && idlePercentage <= 0.65) totalSystemIdleTimeScore = 50
  else if (idlePercentage <= 0.05) totalSystemIdleTimeScore = 30
  else totalSystemIdleTimeScore = 20
  
  // 8. System Idle Probability Score
  let systemIdleProbScore = 0
  if (idleProb >= 0.2 && idleProb <= 0.35) systemIdleProbScore = 100
  else if (idleProb >= 0.15 && idleProb <= 0.45) systemIdleProbScore = 85
  else if (idleProb >= 0.1 && idleProb <= 0.55) systemIdleProbScore = 70
  else if (idleProb >= 0.05 && idleProb <= 0.65) systemIdleProbScore = 50
  else if (idleProb <= 0.05) systemIdleProbScore = 30
  else systemIdleProbScore = 20
  
  const allScores = [totalWaitingTimeScore, customersWaitingScore, avgWaitTimeScore, avgWaitForWaitingScore, waitingProbScore, avgSystemIdleTimeScore, totalSystemIdleTimeScore, systemIdleProbScore]
  const totalScore = Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
  
  let scoreState = "", scoreColor = ""
  if (totalScore >= 92) { scoreState = "Excellent"; scoreColor = "#22c55e" }
  else if (totalScore >= 82) { scoreState = "Very Good"; scoreColor = "#4ade80" }
  else if (totalScore >= 72) { scoreState = "Good"; scoreColor = "#facc15" }
  else if (totalScore >= 62) { scoreState = "Average"; scoreColor = "#fb923c" }
  else if (totalScore >= 52) { scoreState = "Poor"; scoreColor = "#ef4444" }
  else { scoreState = "Very Poor"; scoreColor = "#dc2626" }
  
  return {
    score: totalScore,
    scoreState,
    scoreColor,
    scoreMetrics: {
      "Total Waiting Time Score": totalWaitingTimeScore,
      "Number of Customers Waiting Score": customersWaitingScore,
      "Average Waiting Time Score": avgWaitTimeScore,
      "Average Waiting Time (For Waiting Customers) Score": avgWaitForWaitingScore,
      "Waiting Probability Score": waitingProbScore,
      "Average System Idle Time Score": avgSystemIdleTimeScore,
      "Total System Idle Time Score": totalSystemIdleTimeScore,
      "System Idle Probability Score": systemIdleProbScore
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. بيانات الرسم البياني
// ─────────────────────────────────────────────────────────────────────────────

export const getQueueChartData = (simulationResults) => {
  if (!simulationResults?.queueLengthOverTime?.length) return []
  
  const data = []
  let lastCount = 0
  
  for (const point of simulationResults.queueLengthOverTime) {
    data.push({
      time: point.time,
      count: lastCount
    })
    data.push({
      time: point.time,
      count: point.queueLength
    })
    lastCount = point.queueLength
  }
  
  return data
}