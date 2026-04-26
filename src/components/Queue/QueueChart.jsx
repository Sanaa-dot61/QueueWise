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
import { getQueueChartDataWrapper } from "../../assets/excelFunctions";  // 👈 اسم الدالة الجديد

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm shadow-none">
      <p className="font-medium text-zinc-800 dark:text-zinc-100 mb-1">
        Time: {label}
      </p>
      <p className="text-zinc-500 dark:text-zinc-400">
        In queue:{" "}
        <span className="font-semibold text-zinc-800 dark:text-zinc-100">
          {d?.count}
        </span>
      </p>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div className="flex-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg px-4 py-3">
    <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">{label}</p>
    <p className="text-2xl font-medium text-zinc-900 dark:text-zinc-50">
      {value}
    </p>
  </div>
);

export default function QueueChart() {
  const chartData = useMemo(() => getQueueChartDataWrapper(), []);  // 👈 استخدام الدالة الجديدة
  
  if (chartData.length === 0) {
    return (
      <div className="w-full h-72 flex items-center justify-center text-zinc-500">
        No simulation data yet. Please configure and run the simulation.
      </div>
    );
  }
  
  const maxCount = Math.max(...chartData.map((d) => d.count), 0);
  const avgCount = chartData.length
    ? (chartData.reduce((s, d) => s + d.count, 0) / chartData.length).toFixed(1)
    : 0;

  return (
    <div className="py-5">
      <div className="flex items-center gap-2 mb-1">
        <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-50">
          Queue Occupancy Over Time
        </h2>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          Step function
        </span>
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
        Number of customers in the queue at each clock time
      </p>

      <div className="flex gap-3 mb-5">
        <StatCard label="Peak customers" value={maxCount} />
        <StatCard label="Avg queue size" value={avgCount} />
        <StatCard label="Total points" value={chartData.length} />
      </div>

      <div className="w-full h-72 mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,120,120,0.15)" />
            <XAxis
              dataKey="time"
              label={{
                value: "Clock time",
                position: "insideBottom",
                offset: -10,
                fontSize: 12,
                fill: "#71717a",
              }}
              tick={{ fontSize: 11, fill: "#71717a" }}
              tickLine={false}
              axisLine={{ stroke: "rgba(120,120,120,0.2)" }}
            />
            <YAxis
              allowDecimals={false}
              label={{
                value: "Customers",
                angle: -90,
                position: "insideLeft",
                offset: 10,
                fontSize: 12,
                fill: "#71717a",
              }}
              tick={{ fontSize: 11, fill: "#71717a" }}
              tickLine={false}
              axisLine={false}
              domain={[0, maxCount + 1]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="stepAfter"
              dataKey="count"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5, fill: "#2563eb", strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}