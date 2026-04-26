import { useState } from "react"
import QueueSection from "./components/Queue/QueueSection"
import QueueForm from "./components/Queue/QueueForm"
import QueueMetrics from "./components/Queue/QueueMetrics"
import QueueScore from "./components/Queue/QueueScore"
import QueueChart from "./components/Queue/QueueChart"
import QueueTable from "./components/Queue/QueueTable"

// ─── Home Page ───────────────────────────────────────────────────────────────

const HomePage = ({ onStartSimulation }) => {
  return (
    <div className="min-h-screen max-w-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-3">
            Queueing System Simulator
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Simulate and analyze queueing systems with real-time metrics
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <button
            onClick={onStartSimulation}
            className="w-full group bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-left border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-blue-500"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors">
                <svg className="w-7 h-7 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-1">
                  Single Queue System
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Single server queue with arrival and service time distributions
                </p>
              </div>
              <div className="ml-auto text-blue-600 dark:text-blue-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Simulation Page ─────────────────────────────────────────────────────────

const SimulationPage = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState("charts")
  const [worksheetData, setWorksheetData] = useState(null)

  // نستقبل الداتا من الفورم
  const handleFormSubmit = (data) => {
    setWorksheetData(data)
    setActiveTab("charts")  // بعد ما المستخدم يضغط Export، يروح للـ Charts
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back</span>
            </button>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
              Queue System Simulation
            </h1>
            <div className="w-20" />
          </div>
        </div>
      </div>

      {/* Tabs Navigation - كل التابات ظاهرة */}
      <div className="container mx-auto px-4 pt-6">
        <div className="flex flex-wrap gap-1 border-b border-zinc-200 dark:border-zinc-800 mb-6">
          {[
            { id: "charts", label: "📊 Charts" },
            { id: "analytics", label: "📈 Analytics" },
            { id: "score", label: "🎯 Score" },
            { id: "form", label: "⚙️ Configure" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "text-blue-600 border-b-2 border-blue-600 dark:text-blue-400"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Charts Tab */}
        {activeTab === "charts" && (
          worksheetData ? (
            <QueueSection worksheet={worksheetData} activeTab="charts" />
          ) : (
            <div className="text-center py-20 text-zinc-500 dark:text-zinc-400">
              <p className="text-lg">No data yet. Please go to <span className="text-blue-500">Configure</span> tab and export your data first.</p>
            </div>
          )
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          worksheetData ? (
            <QueueSection worksheet={worksheetData} activeTab="analytics" />
          ) : (
            <div className="text-center py-20 text-zinc-500 dark:text-zinc-400">
              <p className="text-lg">No data yet. Please go to <span className="text-blue-500">Configure</span> tab and export your data first.</p>
            </div>
          )
        )}

        {/* Score Tab */}
        {activeTab === "score" && (
          worksheetData ? (
            <QueueSection worksheet={worksheetData} activeTab="score" />
          ) : (
            <div className="text-center py-20 text-zinc-500 dark:text-zinc-400">
              <p className="text-lg">No data yet. Please go to <span className="text-blue-500">Configure</span> tab and export your data first.</p>
            </div>
          )
        )}

        {/* Form Tab */}
        {activeTab === "form" && (
          <QueueForm 
            onDataSubmit={handleFormSubmit}
            initialServices={[]}
            initialInterarrivals={[]}
            initialNumberOfCustomers={0}
          />
        )}
      </div>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

function App() {
  const [showSimulation, setShowSimulation] = useState(false)

  const handleStartSimulation = () => {
    setShowSimulation(true)
  }

  const handleBack = () => {
    setShowSimulation(false)
  }

  return (
    <>
      {!showSimulation ? (
        <HomePage onStartSimulation={handleStartSimulation} />
      ) : (
        <SimulationPage onBack={handleBack} />
      )}
    </>
  )
}

export default App