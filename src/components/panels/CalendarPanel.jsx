import { ChevronLeft, ChevronRight } from "lucide-react"
import { months } from "../../lib/constants"
import { isToday, isSameDay } from "../../lib/utils"

function MiniHappyFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FFE066" stroke="#FFA500" strokeWidth="6" />
      <circle cx="35" cy="40" r="6" fill="#333" />
      <circle cx="65" cy="40" r="6" fill="#333" />
      <path d="M 30 60 Q 50 80 70 60" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function MiniSadFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#87CEEB" stroke="#4682B4" strokeWidth="6" />
      <circle cx="35" cy="42" r="4" fill="#333" />
      <circle cx="65" cy="42" r="4" fill="#333" />
      <ellipse cx="28" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      <ellipse cx="72" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function MiniHeartEyesFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FFB3E6" stroke="#FF69B4" strokeWidth="6" />
      <path
        d="M 35 35 C 30 30, 20 30, 20 40 C 20 45, 35 55, 35 55 C 35 55, 50 45, 50 40 C 50 30, 40 30, 35 35 Z"
        fill="#FF1493"
      />
      <path
        d="M 65 35 C 60 30, 50 30, 50 40 C 50 45, 65 55, 65 55 C 65 55, 80 45, 80 40 C 80 30, 70 30, 65 35 Z"
        fill="#FF1493"
      />
      <path d="M 30 65 Q 50 80 70 65" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function MiniShockedFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FFA07A" stroke="#FF6347" strokeWidth="6" />
      <circle cx="35" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="3" />
      <circle cx="65" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="3" />
      <circle cx="35" cy="40" r="5" fill="#333" />
      <circle cx="65" cy="40" r="5" fill="#333" />
      <ellipse cx="50" cy="70" rx="6" ry="10" fill="#333" />
    </svg>
  )
}

function MiniCryingFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#B0E0E6" stroke="#4682B4" strokeWidth="6" />
      <path d="M 25 40 Q 35 35 45 40" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 55 40 Q 65 35 75 40" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="25" cy="50" rx="2" ry="12" fill="#87CEEB" />
      <ellipse cx="75" cy="50" rx="2" ry="12" fill="#87CEEB" />
      <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function MiniAngryFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FF6B6B" stroke="#DC143C" strokeWidth="6" />
      <path d="M 20 30 L 45 35" stroke="#333" strokeWidth="6" strokeLinecap="round" />
      <path d="M 80 30 L 55 35" stroke="#333" strokeWidth="6" strokeLinecap="round" />
      <circle cx="35" cy="42" r="4" fill="#333" />
      <circle cx="65" cy="42" r="4" fill="#333" />
      <path d="M 35 70 Q 50 60 65 70" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function getMiniMoodComponent(moodId) {
  switch (moodId) {
    case "happy":
      return MiniHappyFace
    case "sad":
      return MiniSadFace
    case "heart_eyes":
      return MiniHeartEyesFace
    case "shocked":
      return MiniShockedFace
    case "cry":
      return MiniCryingFace
    case "angry":
      return MiniAngryFace
    default:
      return null
  }
}

export function CalendarPanel({
  selectedDate,
  currentMonth,
  onDateSelect,
  onMonthNavigate,
  selectedTextColor,
  dailyMoods = {},
}) {
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const firstDayWeekday = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const days = []

  for (let i = 0; i < firstDayWeekday; i++) {
    days.push(null)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }

  const getDayMood = (day) => {
    if (!day) return null
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return dailyMoods[dateKey] || null
  }

  return (
    <div className="rounded-lg max-w-sm mx-auto">
      <div className="flex items-center justify-between mb-3 px-2">
        <button onClick={() => onMonthNavigate(-1)} className="p-1.5 hover:bg-gray-100 rounded-md transition-all">
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
        <h3 className={`text-base font-semibold ${selectedTextColor}`}>
          {months[month]} {year}
        </h3>
        <button onClick={() => onMonthNavigate(1)} className="p-1.5 hover:bg-gray-100 rounded-md transition-all">
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
          <div key={index} className="text-center text-xs font-medium text-gray-500 py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day, index) => {
          const dayMood = getDayMood(day)
          const currentDate = day ? new Date(year, month, day) : null
          const isSelected = currentDate && isSameDay(currentDate, selectedDate)
          const isTodayDate = currentDate && isToday(currentDate)

          return (
            <button
              key={index}
              onClick={() => onDateSelect(day)}
              disabled={!day}
              className={`
                relative w-8 h-8 rounded-md text-xs font-medium transition-all
                ${!day ? "invisible" : ""}
                ${isSelected
                  ? "bg-purple-600 text-white shadow-sm scale-105"
                  : isTodayDate
                    ? "bg-purple-100 text-purple-700 border border-purple-300"
                    : "hover:bg-gray-100 text-gray-700"
                }
              `}
            >
              {day && (
                <>
                  <div
                    className={`${dayMood ? "text-xs absolute top-0 right-0 bg-white rounded-full w-3 h-3 flex items-center justify-center text-gray-700 shadow-sm border z-10" : ""}`}
                  >
                    {dayMood ? day : day}
                  </div>

                  {dayMood && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center">
                        {(() => {
                          const MoodComponent = getMiniMoodComponent(dayMood.id)
                          return MoodComponent ? <MoodComponent size={20} /> : null
                        })()}
                      </div>
                    </div>
                  )}

                  {isTodayDate && !isSelected && !dayMood && (
                    <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full"></div>
                  )}
                </>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-3 pt-2 border-t border-gray-200">
        <div className="flex items-center justify-center gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-purple-600 rounded"></div>
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-purple-100 border border-purple-300 rounded"></div>
            <span>Today</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full border flex items-center justify-center">
              <MiniHappyFace size={12} />
            </div>
            <span>Mood</span>
          </div>
        </div>
      </div>
    </div>
  )
}
