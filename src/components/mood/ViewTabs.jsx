// src/components/mood/ViewTabs.jsx
import { VIEW_OPTIONS } from "./constants"
import * as Icons from "lucide-react"

const ViewTabs = ({ selectedView, onViewChange }) => {
  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-sky-200 overflow-x-auto">
        {VIEW_OPTIONS.map((option) => {
          const Icon = Icons[option.icon]
          return (
            <button
              key={option.value}
              onClick={() => onViewChange(option.value)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 font-medium text-sm whitespace-nowrap ${
                selectedView === option.value
                  ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg transform scale-105"
                  : "text-sky-700 hover:bg-sky-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ViewTabs