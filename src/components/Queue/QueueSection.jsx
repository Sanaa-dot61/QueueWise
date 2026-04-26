import React from 'react'
import QueueTable from "./QueueTable"
import QueueChart from "./QueueChart"
import QueueMetrics from './QueueMetrics'
import QueueScore from './QueueScore'
import QueueForm from './QueueForm'
import { getQueueingSystemData, getQueueingSystemTableData, getQueuingSystemDerivedMetrics, getQueuingSystemScore, getQueueingSystemProbability } from "../../assets/excelFunctions";
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// ─── Tab Content Component ───────────────────────────────────────────────────

const TabContent = ({ value, activeTab, children }) => {
  if (value !== activeTab) return null
  return <>{children}</>
}

// ─── Main Component ──────────────────────────────────────────────────────────

const QueueSection = ({ worksheet, activeTab = "charts" }) => {
  const queueData = getQueueingSystemData(worksheet)
  const tableData = getQueueingSystemTableData(queueData)
  const derivedData = getQueuingSystemDerivedMetrics(queueData)
  const score = getQueuingSystemScore(derivedData)
  const probability = getQueueingSystemProbability(worksheet)

  return (
    <>
      {/* Charts Tab */}
      <TabContent value="charts" activeTab={activeTab}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex flex-col"
        >
          {/* Chart section with increased height and bottom margin */}
          <div className="flex flex-col gap-6 my-6">
            <p className="text-center text-2xl font-medium text-zinc-900 dark:text-zinc-50">
              Customers Arrival and Departure Chart
            </p>
            <div className="h-[60dvh]">
              <QueueChart data={tableData} />
            </div>
          </div>
          
          {/* Table section with top margin for spacing */}
          <div className="mt-32 mb-10 ">
            <QueueTable data={tableData} />
          </div>
        </motion.div>
      </TabContent>

      {/* Analytics Tab */}
      <TabContent value="analytics" activeTab={activeTab}>
        <div className="mb-10 ">
        <QueueMetrics derivedData={derivedData} />
        </div>
      </TabContent>

      {/* Score Tab */}
      <TabContent value="score" activeTab={activeTab}>
        <div className="mb-10 ">
        <QueueScore score={score} />
        </div>
      </TabContent>

      {/* Form Tab */}
      <TabContent value="form" activeTab={activeTab}>
        <QueueForm 
          initialInterarrivals={probability.interarrivals} 
          initialServices={probability.services} 
          initialNumberOfCustomers={probability.numberOfCustomers}
        />
      </TabContent>
    </>
  )
}

export default QueueSection