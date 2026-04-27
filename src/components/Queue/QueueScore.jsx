import React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

const ScoreIndicator = ({ label, value }) => {
  const isGood = value > 50;

  return (
    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/40 dark:bg-gray-800/30 border border-white/20 dark:border-gray-700/40">
      
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {label}
      </span>

      <div className="flex items-center gap-2">
        <span
          className={`font-semibold ${
            isGood ? "text-emerald-500" : "text-red-500"
          }`}
        >
          {value}%
        </span>

        {isGood ? (
          <ArrowUp size={16} className="text-emerald-500" />
        ) : (
          <ArrowDown size={16} className="text-red-500" />
        )}
      </div>
    </div>
  );
};

const QueueScore = ({ score }) => {
  const scoreMetrics = score?.scoreMetrics || {};
  const keys = Object.keys(scoreMetrics);
  const values = Object.values(scoreMetrics);

  const scoreState = score?.scoreState || "N/A";
  const scoreColor = score?.scoreColor || "#3b82f6";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >

      {/* LEFT: METRICS */}
      <div className="rounded-2xl p-5 backdrop-blur-xl bg-white/50 dark:bg-gray-900/40 border border-white/20 dark:border-gray-800/50 shadow-sm">
        
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
          Performance Metrics
        </h3>

        <div className="flex flex-col gap-3">
          {keys.map((key, index) => (
            <ScoreIndicator
              key={key}
              label={key.replace(" Score", "")}
              value={values[index]}
            />
          ))}
        </div>
      </div>

      {/* RIGHT: SCORE */}
      <div className="rounded-2xl p-6 backdrop-blur-xl bg-white/50 dark:bg-gray-900/40 border border-white/20 dark:border-gray-800/50 shadow-sm flex flex-col items-center justify-center text-center">

        <h2 className="text-sm text-gray-500 mb-3">Overall Score</h2>

        {/* SCORE CIRCLE */}
        <div
          className="w-32 h-32 rounded-full flex items-center justify-center mb-4"
          style={{
            background: `radial-gradient(circle, ${scoreColor}30 0%, transparent 70%)`,
          }}
        >
          <span
            className="text-5xl font-bold"
            style={{ color: scoreColor }}
          >
            {score?.score}
          </span>
        </div>

        <h3
          className="text-xl font-semibold"
          style={{ color: scoreColor }}
        >
          {scoreState}
        </h3>

        <p className="text-xs text-gray-500 mt-2">
          System performance evaluation
        </p>
      </div>

    </motion.div>
  );
};

export default QueueScore;