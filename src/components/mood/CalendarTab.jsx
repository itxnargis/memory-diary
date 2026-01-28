// src/components/mood/CalendarTab.jsx
import { Calendar } from "lucide-react"

const CalendarTab = ({ moodStats, moodIcons, moodColors }) => {
  const getMoodIcon = (moodId) => moodIcons[moodId] || "😐"
  const getMoodColor = (moodId) => moodColors[moodId] || "#E5E7EB"

  return (
    <div className="space-y-6">
      {/* Mood Calendar */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          Mood Calendar
        </h3>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-3 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center text-sm font-bold text-gray-700 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-3">
          {moodStats?.calendar?.map((day, index) => (
            <CalendarDay
              key={index}
              day={day}
              getMoodIcon={getMoodIcon}
              getMoodColor={getMoodColor}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-gray-700">
          <span className="font-semibold">Legend:</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-100 rounded-lg border border-gray-300"></div>
            <span>No entry</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-r from-sky-400 to-blue-600 rounded-lg shadow-sm"></div>
            <span>Has mood entry</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Sub-components for CalendarTab
const CalendarDay = ({ day, getMoodIcon, getMoodColor }) => {
  const moodColor = day.hasEntry ? getMoodColor(day.mood?.id) : "#F3F4F6"
  const moodIcon = day.hasEntry ? getMoodIcon(day.mood?.id) : ""

  return (
    <div
      className={`aspect-square rounded-xl flex items-center justify-center text-2xl relative ${
        day.hasEntry ? "cursor-pointer hover:scale-110 transition-all duration-300 shadow-md" : "bg-gray-100"
      }`}
      style={{
        backgroundColor: moodColor,
      }}
      title={day.hasEntry ? `${day.mood?.name} - ${day.date}` : day.date}
    >
      {moodIcon}
      <span className="absolute bottom-1 right-1 text-xs text-gray-700 bg-white rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-sm">
        {day.day}
      </span>
    </div>
  )
}

export default CalendarTab