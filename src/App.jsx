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
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">

      {/* Background blobs (خففنا blur لتقليل lag) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-400/20 blur-2xl rounded-full" />
        <div className="absolute top-40 -right-40 w-96 h-96 bg-indigo-400/20 blur-2xl rounded-full" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-sky-400/10 blur-2xl rounded-full" />
      </div>

      {/* Center */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">

        <div className="w-full max-w-3xl relative pt-28">

          {/* 🔩 Nail */}
          <div className="absolute left-1/2 top-0 w-4 h-4 bg-gray-700 rounded-full -translate-x-1/2 z-20"></div>

          {/* 🪢 Ropes */}
          {/* 🪢 Ropes */}
          <div className="absolute left-1/2 top-2 w-[2px] h-30 bg-gray-400 -translate-x-1/2 rotate-[-30deg] origin-top z-10"></div>
          <div className="absolute left-1/2 top-2 w-[2px] h-30 bg-gray-400 -translate-x-1/2 rotate-[30deg] origin-top z-10"></div>

          {/* Glass Card */}
          <div className="card-hang backdrop-blur-xl bg-white/50 dark:bg-gray-900/40 border border-white/20 dark:border-gray-800/50 shadow-xl rounded-2xl p-12 text-center relative">

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white whitespace-nowrap overflow-hidden text-ellipsis mb-4">
              Queueing System Simulator
            </h1>

            <p className="text-gray-500 dark:text-gray-400 mb-10">
              Simulate and analyze queue systems with real-time metrics and performance insights
            </p>

            {/* Badge */}
            <div className="flex justify-center mb-10">
              <span className="px-4 py-1 text-xs rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                Single Queue System
              </span>
            </div>

            {/* Button */}
            <button
              onClick={onStartSimulation}
              className="group cursor-pointer flex items-center justify-center gap-2 mx-auto px-8 py-4 rounded-xl bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300 hover:-translate-y-1"
            >
              Start Simulation
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ⮕
              </span>
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

// ─── Simulation Page ─────────────────────────────────────────────────────────

const SimulationPage = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState("charts")
  const [worksheetData, setWorksheetData] = useState(null)

  // ─── Tour State ─────────────────────────
  const [tourStep, setTourStep] = useState(0)
  const [showTour, setShowTour] = useState(true)

  const tabs = [
    { id: "charts", label: "Charts" },
    { id: "analytics", label: "Analytics" },
    { id: "score", label: "Score" },
    { id: "form", label: "Configure" }
  ]

  // ─── Tour Steps ─────────────────────────
  const tourSteps = [
    {
      target: "charts",
      title: "Charts",
      desc: "Here you can visualize queue performance and graphs."
    },
    {
      target: "analytics",
      title: "Analytics",
      desc: "Detailed analysis of system behavior and statistics."
    },
    {
      target: "score",
      title: "Score",
      desc: "Performance scoring based on simulation results."
    },
    {
      target: "form",
      title: "Configure",
      desc: "Start here by setting up your simulation parameters."
    }
  ]

  const EmptyState = () => (
    <div className="py-20 text-center text-gray-500">
      No data yet. Go to Configure tab.
    </div>
  )

  const handleFormSubmit = (data) => {
    setWorksheetData(data)
    setActiveTab("charts")
  }

  // ─── Helpers (Tour positioning) ─────────────────────────
  const getHighlightStyle = (id) => {
    const el = document.getElementById(id)
    if (!el) return {}

    const rect = el.getBoundingClientRect()

    return {
      top: rect.top - 6,
      left: rect.left - 6,
      width: rect.width + 12,
      height: rect.height + 12,
      position: "fixed",
      border: "2px solid #3b82f6",
      borderRadius: "12px",
      boxShadow: "0 0 0 9999px rgba(0,0,0,0.55)",
      pointerEvents: "none",
      transition: "all 0.3s ease",
      zIndex: 50
    }
  }

  const getTooltipPosition = (id) => {
    const el = document.getElementById(id)
    if (!el) return { top: 100, left: 100 }

    const rect = el.getBoundingClientRect()
    const tooltipHeight = 140
    const spaceBelow = window.innerHeight - rect.bottom

    const top =
      spaceBelow < tooltipHeight
        ? rect.top - tooltipHeight - 12
        : rect.bottom + 12

    return {
      top,
      left: Math.max(10, rect.left)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-400/20 blur-3xl rounded-full" />
        <div className="absolute top-40 -right-40 w-96 h-96 bg-indigo-400/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-sky-400/10 blur-3xl rounded-full" />
      </div>

      {/* Header */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-white/40 dark:bg-gray-900/40 border-b border-white/20 dark:border-gray-800/50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

          <button
            onClick={onBack}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl 
            bg-white/60 dark:bg-gray-800/60 backdrop-blur-md 
            border border-white/20 dark:border-gray-700/50 
            text-sm font-medium text-gray-700 dark:text-gray-200
            hover:bg-blue-600 hover:text-white 
            hover:shadow-lg hover:shadow-blue-500/30
            transition-all duration-300"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ⬅
            </span>
            Back
          </button>

          <h1 className="text-6xl md:text-3xl lg:text-4xl font-semibold 
          bg-gradient-to-r from-blue-600 to-indigo-500 
          bg-clip-text">
            Queue System Simulation
          </h1>

          <div className="w-10" />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-6 relative z-10">

        {/* Tabs */}
        <div className="flex flex-wrap gap-12 mb-6 p-2 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-gray-900/40 border border-white/20 dark:border-gray-800/50">

          {tabs.map((tab, index) => {
            const isTourTarget =
              showTour && tourSteps[tourStep]?.target === tab.id

            return (
              <button
                key={tab.id}
                id={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setTourStep(index)
                }}
                className={`
                  px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300

                  ${activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 dark:text-gray-300"
                  }

                  ${isTourTarget
                    ? "scale-110 bg-blue-700 text-white shadow-2xl z-50"
                    : ""
                  }

                  ${showTour && !isTourTarget
                    ? "brightness-75"
                    : ""
                  }
                `}
              >
                <span className="relative z-50">
                  {tab.label}
                </span>
              </button>
            )
          })}

        </div>

        {/* Content Card */}
        <div className="rounded-2xl backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-white/20 dark:border-gray-800/50 shadow-xl p-4 transition-all duration-300">

          {activeTab === "charts" && (
            worksheetData ? (
              <QueueSection worksheet={worksheetData} activeTab="charts" />
            ) : (
              <EmptyState />
            )
          )}

          {activeTab === "analytics" && (
            worksheetData ? (
              <QueueSection worksheet={worksheetData} activeTab="analytics" />
            ) : (
              <EmptyState />
            )
          )}

          {activeTab === "score" && (
            worksheetData ? (
              <QueueSection worksheet={worksheetData} activeTab="score" />
            ) : (
              <EmptyState />
            )
          )}

          {activeTab === "form" && (
            <QueueForm onDataSubmit={handleFormSubmit} />
          )}

        </div>
      </div>

      {/* TOUR OVERLAY */}
      {showTour && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm">

          {/* Spotlight */}
          <div style={getHighlightStyle(tourSteps[tourStep]?.target)} />

          {/* Tooltip */}
          <div
            className="absolute bg-white dark:bg-gray-900 p-4 rounded-xl shadow-xl w-64 z-[60]"
            style={getTooltipPosition(tourSteps[tourStep]?.target)}
          >
            <h3 className="font-semibold">
              {tourSteps[tourStep]?.title}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              {tourSteps[tourStep]?.desc}
            </p>

            <div className="flex justify-between mt-4">

              <button
                onClick={() => setShowTour(false)}
                className="text-xs text-gray-400"
              >
                Skip
              </button>

              <button
                onClick={() => {
                  if (tourStep < tourSteps.length - 1) {
                    const next = tourStep + 1
                    setTourStep(next)
                    setActiveTab(tourSteps[next].target)
                  } else {
                    setShowTour(false)
                    setActiveTab("form")
                  }
                }}
                className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs"
              >
                Next
              </button>

            </div>
          </div>

        </div>
      )}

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