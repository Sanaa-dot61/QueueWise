import React from 'react'
import { ArrowDown, ArrowUp, BadgeCheck, BadgeAlert, Badge } from 'lucide-react'
import { motion } from 'framer-motion'

const ScoreIndicator = ({ label, value }) => {
  const isGood = value > 50
  return (
    <div className="flex items-center justify-between gap-6 py-1">
      <span className="text-sm text-zinc-600 dark:text-zinc-300">{label}:</span>
      <div className="flex items-center gap-2">
        <span className={isGood ? "text-green-400" : "text-red-400"}>{value}%</span>
        {isGood ? <ArrowUp size={18} className="text-green-400" /> : <ArrowDown size={18} className="text-red-400" />}
      </div>
    </div>
  )
}

const QueueScore = ({ score }) => {
  const scoreMetrics = score.scoreMetrics || {}
  const scoreMetricsKeys = Object.keys(scoreMetrics)
  const scoreMetricsValues = Object.values(scoreMetrics)
  
  let scoreState = score.scoreState || "N/A"
  let scoreColor = score.scoreColor || "#fff"

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-col lg:flex-row gap-10">
      <div className="flex flex-col gap-3 flex-1 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl p-4">
        <h3 className="text-sm font-semibold uppercase mb-2 border-b pb-2">Performance Metrics</h3>
        {scoreMetricsKeys.map((key, index) => (
          <ScoreIndicator key={key} label={key.replace(" Score", "")} value={scoreMetricsValues[index]} />
        ))}
      </div>
      <div className="flex flex-col gap-3 items-center flex-1 border rounded-2xl p-8">
        <h1 className="text-4xl font-medium">Score</h1>
        <div className="w-28 h-28 rounded-full flex items-center justify-center" style={{ background: `radial-gradient(circle, ${scoreColor}30 0%, transparent 70%)` }}>
          <p className="text-6xl font-bold" style={{ color: scoreColor }}>{score.score}</p>
        </div>
        <h2 className="text-2xl font-medium" style={{ color: scoreColor }}>{scoreState}</h2>
      </div>
    </motion.div>
  )
}

export default QueueScore