import { ChevronLeft, ChevronRight } from "lucide-react";
import { isToday, isSameDay } from "../../lib/utils";
import { getMoodComponent } from "../../utils/moodHelpers";
import { months } from "../../lib/constants";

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
    const mood = dailyMoods[dateKey] || null
    return mood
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

      <div className="grid grid-cols-7 gap-1 place-items-center">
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
                relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 text-sm font-medium
                ${!day ? "invisible" : ""}
                ${isSelected
                  ? "bg-pink-100 text-gray-800 ring-2 ring-purple-600 scale-105 shadow-md"
                  : isTodayDate
                    ? "bg-sky-800 text-white shadow-md scale-110"
                    : dayMood
                      ? "bg-gray-100 text-gray-800 hover:bg-pink-50"
                      : "text-gray-800 hover:bg-pink-100"
                }
              `}
            >
              {day && (
                <>
                  <span className="relative z-10">{day}</span>

                  {dayMood && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center border-2 border-white z-20">
                      {(() => {
                        return getMoodComponent(dayMood, 16, false)
                      })()}
                    </div>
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
            <div className="w-2 h-2 bg-sky-800 rounded"></div>
            <span>Today</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full border flex items-center justify-center">
              {getMoodComponent("happy", 12, false)}
            </div>
            <span>Mood</span>
          </div>
        </div>
      </div>
    </div>
  )
}