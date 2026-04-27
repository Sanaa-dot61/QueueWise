import { motion } from "framer-motion";

export default function QueueTable({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl overflow-hidden backdrop-blur-xl bg-white/50 dark:bg-gray-900/40 border border-white/20 dark:border-gray-800/50 shadow-sm"
    >
      {/* TABLE WRAPPER */}
      <div className="overflow-auto max-h-[60vh]">

        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="sticky top-0 z-10 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-white/20 dark:border-gray-800/50">
            <tr>
              <th className="text-left px-5 py-3 font-medium text-gray-700 dark:text-gray-300">
                Event
              </th>
              <th className="text-left px-5 py-3 font-medium text-gray-700 dark:text-gray-300">
                Customer ID
              </th>
              <th className="text-left px-5 py-3 font-medium text-gray-700 dark:text-gray-300">
                Time
              </th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {data?.map((item, index) => (
              <tr
                key={index}
                className="border-b border-white/10 dark:border-gray-800/40 hover:bg-blue-50/40 dark:hover:bg-blue-900/10 transition"
              >
                <td className="px-5 py-3 text-gray-600 dark:text-gray-300">
                  {item.type}
                </td>

                <td className="px-5 py-3 text-gray-600 dark:text-gray-300">
                  {item.customerID}
                </td>

                <td className="px-5 py-3 text-gray-600 dark:text-gray-300">
                  {item.time}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </motion.div>
  );
}