import { motion } from 'framer-motion'
import { getQueuingSystemDerivedMetrics } from "../../assets/excelFunctions"
import { useEffect, useState } from 'react'

// ─── Metric card ──────────────────────────────────────────────────────────────

const MetricCard = ({ label, value }) => {
  const isPercent = label.toLowerCase().includes('probability')

  let display = value
  if (typeof value === 'number') {
    if (isPercent) {
      display = `${(value * 100).toFixed(1)}%`
    } else {
      display = value.toFixed(2)
    }
  }

  return (
    <div className="flex-1 min-w-[220px] bg-white dark:bg-gray-900/50 rounded-2xl px-5 py-4 border border-white/20 dark:border-gray-800/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all">
      
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wide">
        {label}
      </p>

      <p className="text-2xl font-semibold text-gray-900 dark:text-white">
        {display}
      </p>

    </div>
  )
}

// ─── Section block ────────────────────────────────────────────────────────────

const MetricSection = ({ title, metrics }) => (
  <div className="flex flex-col gap-4">
    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 border-l-4 border-blue-500 pl-3">
      {title}
    </h2>
    <div className="flex flex-wrap gap-4">
      {Object.entries(metrics).map(([key, val]) => (
        <MetricCard key={key} label={key} value={val} />
      ))}
    </div>
  </div>
)

// ─── Main component ───────────────────────────────────────────────────────────

const QueueMetrics = () => {
  const [derivedData, setDerivedData] = useState(null)
  
  useEffect(() => {
    const data = getQueuingSystemDerivedMetrics()
    setDerivedData(data)
  }, [])
  
  if (!derivedData) {
    return (
      <div className="flex flex-col gap-16 py-10 text-center text-zinc-500">
        No simulation data yet. Please go to Configure tab and run the simulation.
      </div>
    )
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col gap-8 py-4"
    >
      {Object.entries(derivedData).map(([section, metrics]) => (
        <MetricSection key={section} title={section} metrics={metrics} />
      ))}
    </motion.div>
  )
}

export default QueueMetrics