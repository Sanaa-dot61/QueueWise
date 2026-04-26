// src/assets/excelFunctions.js

import * as XLSX from 'xlsx'
import { simulateQueue, getTableData, getDerivedMetrics, getScore, getQueueChartData } from "./queueSimulation"

let lastSimulationResult = null
let lastWorksheetData = null

const exportToExcel = (simulationResult, inputData) => {
  // Arrival Table
  let arrivalCumulative = 0
  const arrivalTable = inputData.interarrivals.map((item, idx) => {
    arrivalCumulative += item.probability
    const from = idx === 0 ? 1 : Math.floor((arrivalCumulative - item.probability) * 100) + 1
    const to = Math.floor(arrivalCumulative * 100)
    return [item.time, item.probability, arrivalCumulative.toFixed(2), from, to]
  })

  // Service Table
  let serviceCumulative = 0
  const serviceTable = inputData.services.map((item, idx) => {
    serviceCumulative += item.probability
    const from = idx === 0 ? 1 : Math.floor((serviceCumulative - item.probability) * 100) + 1
    const to = Math.floor(serviceCumulative * 100)
    return [item.time, item.probability, serviceCumulative.toFixed(2), from, to]
  })

  // Customers Table
  const customersTable = simulationResult.results.map(c => [
    c.customerID, c.arrivalRandomDigit, c.interarrivalTime,
    c.arrivalTime.toFixed(2), c.startServiceTime.toFixed(2),
    c.serviceRandomDigit, c.serviceTime.toFixed(2),
    c.departureTime.toFixed(2), c.waitTime.toFixed(2),
    c.serverIdleTime.toFixed(2), c.systemTime.toFixed(2)
  ])

  const wsData = []
  wsData.push(['Arrival Probability', '', '', '', '', '', 'Service Probability', '', '', '', ''])
  wsData.push(['Interarrival', 'Probability', 'Cumulative Probability', 'From', 'To', '', 'Time', 'Probability', 'Cumulative Probability', 'From', 'To'])
  
  const maxRows = Math.max(arrivalTable.length, serviceTable.length)
  for (let i = 0; i < maxRows; i++) {
    const row = []
    if (i < arrivalTable.length) row.push(...arrivalTable[i])
    else row.push('', '', '', '', '')
    row.push('')
    if (i < serviceTable.length) row.push(...serviceTable[i])
    else row.push('', '', '', '', '')
    wsData.push(row)
  }
  
  wsData.push([])
  wsData.push(['Customer No.', 'Rand. Digit', 'Interarriv. Time', 'Arrival Time', 'Start Time', 'Rand. Digit', 'Service Duration', 'End Time', 'Cust. Waiting Time', 'Server Idle Time', 'Cust. Spent Time'])
  wsData.push(...customersTable)
  
  const ws = XLSX.utils.aoa_to_sheet(wsData)
  ws['!cols'] = [{ wch: 15 }, { wch: 12 }, { wch: 18 }, { wch: 12 }, { wch: 12 }, { wch: 5 }, { wch: 10 }, { wch: 12 }, { wch: 18 }, { wch: 12 }, { wch: 18 }]
  
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Simulation')
  const fileName = `Queue_Simulation_${Date.now()}.xlsx`
  XLSX.writeFile(wb, fileName)
  return fileName
}

export const exportQueueingSystemData = (data) => {
  console.log("Starting simulation with data:", data)
  lastWorksheetData = data
  
  try {
    const simulationResult = simulateQueue(data.services, data.interarrivals, data.numberOfCustomers)
    lastSimulationResult = simulationResult
    console.log("Simulation complete:", simulationResult.results.length, "customers")
    
    const fileName = exportToExcel(simulationResult, data)
    alert(`✅ Simulation Complete!\nFile: ${fileName}\nCustomers: ${simulationResult.results.length}`)
  } catch (error) {
    console.error("Error:", error)
    alert(`❌ Error: ${error.message}`)
  }
}

export const getQueueingSystemData = (worksheet) => {
  return worksheet || lastWorksheetData
}

export const getQueueingSystemTableData = () => {
  if (!lastSimulationResult) return []
  return getTableData(lastSimulationResult)
}

export const getQueuingSystemDerivedMetrics = () => {
  if (!lastSimulationResult) return {}
  return getDerivedMetrics(lastSimulationResult)
}

export const getQueuingSystemScore = () => {
  if (!lastSimulationResult) return { score: 0, scoreState: 'N/A', scoreColor: '#fff', scoreMetrics: {} }
  const derivedData = getDerivedMetrics(lastSimulationResult)
  return getScore(derivedData)
}

export const getQueueingSystemProbability = (worksheet) => {
  return {
    interarrivals: worksheet?.interarrivals || [],
    services: worksheet?.services || [],
    numberOfCustomers: worksheet?.numberOfCustomers || 0
  }
}

export const getQueueChartDataWrapper = () => {
  if (!lastSimulationResult) return []
  return getQueueChartData(lastSimulationResult)
}