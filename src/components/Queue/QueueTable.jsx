import { motion } from 'framer-motion'

export default function QueueTable({ data }) {
  return (
    <div className="border border-zinc-200 dark:border-zinc-800 rounded-md h-[60dvh] overflow-auto mt-4">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-zinc-100 dark:bg-zinc-800">
          <tr className="border-b border-zinc-200 dark:border-zinc-700">
            <th className="text-left px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">
              Event
            </th>
            <th className="text-left px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">
              Customer ID
            </th>
            <th className="text-left px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">
              Time
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr 
              key={index}
              className="border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              <td className="px-4 py-2 text-zinc-600 dark:text-zinc-400">
                {item.type}
              </td>
              <td className="px-4 py-2 text-zinc-600 dark:text-zinc-400">
                {item.customerID}
              </td>
              <td className="px-4 py-2 text-zinc-600 dark:text-zinc-400">
                {item.time}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}