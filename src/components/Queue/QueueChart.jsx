import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { getQueueChartDataWrapper } from "../../assets/excelFunctions";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  const d = payload[0]?.payload;

  return (
    <div className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border border-white/20 dark:border-gray-700/40 rounded-xl px-3 py-2 text-sm shadow-lg">
      <p className="font-medium text-gray-800 dark:text-gray-100 mb-1">
        Time: {label}
      </p>
      <p className="text-gray-500 dark:text-gray-400">
        Queue:{" "}
        <span className="font-semibold text-gray-900 dark:text-white">
          {d?.count}
        </span>
      </p>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div className="flex-1 rounded-xl p-3 backdrop-blur-xl bg-white/40 dark:bg-gray-800/30 border border-white/20 dark:border-gray-700/40">
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-xl font-semibold text-gray-900 dark:text-white">
      {value}
    </p>
  </div>
);

export default function QueueChart() {
  const chartData = useMemo(() => getQueueChartDataWrapper(), []);

  if (!chartData || chartData.length === 0) {
    return (
      <div className="h-72 flex items-center justify-center text-gray-500">
        No simulation data yet. Please configure and run simulation.
      </div>
    );
  }

  const maxCount = Math.max(...chartData.map((d) => d.count), 0);
  const avgCount = chartData.length
    ? (chartData.reduce((s, d) => s + d.count, 0) / chartData.length).toFixed(1)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl p-5 backdrop-blur-xl bg-white/50 dark:bg-gray-900/40 border border-white/20 dark:border-gray-800/50 shadow-sm"
    >

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Queue Occupancy Over Time
          </h2>
          <p className="text-xs text-gray-500">
            Real-time queue simulation analysis
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
          Step Function
        </span>
      </div>

      {/* STATS */}
      <div className="flex gap-3 mb-5">
        <StatCard label="Peak" value={maxCount} />
        <StatCard label="Average" value={avgCount} />
        <StatCard label="Points" value={chartData.length} />
      </div>

      {/* CHART */}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(150,150,150,0.2)"
            />

            <XAxis
              dataKey="time"
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip content={<CustomTooltip />} />

            <Line
              type="stepAfter"
              dataKey="count"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />

          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}