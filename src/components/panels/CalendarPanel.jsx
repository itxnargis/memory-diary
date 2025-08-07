import { ChevronLeft, ChevronRight } from 'lucide-react'
import { months } from '../../lib/constants' 
import { getDaysInMonth, getFirstDayOfMonth } from '../../lib/utils' 


export function CalendarPanel({ selectedDate, currentMonth, onDateSelect, onMonthNavigate }) {
  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth)
    const firstDay = getFirstDayOfMonth(currentMonth)
    const days = []
    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    return days
  }

  return (
    <div className="mt-4 bg-white rounded-xl shadow-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => onMonthNavigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="font-medium text-gray-800">{months[currentMonth.getMonth()]} {currentMonth.getFullYear()}</h3>
        <button
          onClick={() => onMonthNavigate(1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 p-2">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {generateCalendarDays().map((day, index) => {
          if (!day) return <div key={index} className="p-2" />
          const dayDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
          const isSelected = dayDate.toDateString() === selectedDate.toDateString()
          const isTodayDate = dayDate.toDateString() === new Date().toDateString()
          return (
            <button
              key={index}
              onClick={() => onDateSelect(day)}
              className={`p-2 text-sm rounded-lg transition-all hover:bg-purple-100 ${
                isSelected
                  ? 'bg-purple-600 text-white'
                  : isTodayDate
                    ? 'bg-purple-100 text-purple-600 font-medium'
                    : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
}
