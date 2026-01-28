// src/components/mood/MoodHeader.jsx
import { ArrowLeft, Activity } from "lucide-react"

const MoodHeader = ({ onBack, selectedPeriod, onPeriodChange }) => {
  const periodOptions = [
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "year", label: "This Year" },
    { value: "all", label: "All Time" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-sky-200 shadow-sm">
      <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-sky-100 hover:bg-sky-200 rounded-xl text-sky-800 transition-all duration-200 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-sky-900">Mood Analytics</h1>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => onPeriodChange(e.target.value)}
            className="px-4 py-2 bg-sky-100 text-sky-800 rounded-xl border-none outline-none font-medium text-sm cursor-pointer hover:bg-sky-200 transition-colors"
          >
            {periodOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  )
}

export default MoodHeader