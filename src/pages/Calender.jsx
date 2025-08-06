import { useState } from 'react'
import { ChevronLeft, ChevronRight, ArrowLeft, Heart, Plus, CircleDot } from 'lucide-react'

const Calendar = ({ onClose, selectedTheme }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [entries, setEntries] = useState({})
  const [showEntryModal, setShowEntryModal] = useState(false)
  const [newEntry, setNewEntry] = useState('')
  const [entryType, setEntryType] = useState('memory') 

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getCalendarData = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
    
    const days = []
    const current = new Date(startDate)
    
    for (let i = 0; i < 42; i++) {
      days.push({
        date: new Date(current),
        isCurrentMonth: current.getMonth() === month,
        isToday: current.toDateString() === new Date().toDateString(),
        isSelected: current.toDateString() === selectedDate.toDateString()
      })
      current.setDate(current.getDate() + 1)
    }
    
    return days
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(currentDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  const handleDateClick = (date) => {
  setSelectedDate(date)
  const dateKey = date.toDateString()
  if (entries[dateKey]) {
  }
  onClose() 
}


const addEntry = () => {
  if (newEntry.trim()) {
    const dateKey = selectedDate.toDateString()
    const entry = {
      id: Date.now(),
      text: newEntry,
      type: entryType,
      timestamp: new Date().toLocaleTimeString()
    }

    setEntries(prev => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), entry]
    }))

    setNewEntry('')
    setShowEntryModal(false)

    onClose()
  }
}


  const getEntryColor = (type) => {
    switch (type) {
      case 'memory': return 'bg-purple-100 text-purple-700 border-purple-200'
      case 'mood': return 'bg-pink-100 text-pink-700 border-pink-200'
      case 'event': return 'bg-blue-100 text-blue-700 border-blue-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const calendarDays = getCalendarData()

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md mx-auto max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold">Calendar</h2>
            <div className="w-9 h-9" />
          </div>
          
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="text-2xl font-bold">
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              const hasEntries = entries[day.date.toDateString()]
              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(day.date)}
                  className={`
                    relative aspect-square flex items-center justify-center text-sm rounded-xl transition-all duration-200 hover:scale-105
                    ${day.isCurrentMonth 
                      ? 'text-gray-900 hover:bg-purple-50' 
                      : 'text-gray-300'
                    }
                    ${day.isToday 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : ''
                    }
                    ${day.isSelected && !day.isToday
                      ? 'bg-purple-100 text-purple-600 ring-2 ring-purple-300'
                      : ''
                    }
                  `}
                >
                  <span className="relative z-10">{day.date.getDate()}</span>
                  {hasEntries && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                      <CircleDot className="w-2 h-2 text-pink-500" />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="px-4 pb-4 max-h-48 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-800">
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h4>
            <button
              onClick={() => setShowEntryModal(true)}
              className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {entries[selectedDate.toDateString()] ? (
            <div className="space-y-2">
              {entries[selectedDate.toDateString()].map(entry => (
                <div
                  key={entry.id}
                  className={`p-3 rounded-xl border-2 ${getEntryColor(entry.type)}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium capitalize">{entry.type}</span>
                    <span className="text-xs opacity-70">{entry.timestamp}</span>
                  </div>
                  <p className="text-sm">{entry.text}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Heart className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No memories for this day yet</p>
              <p className="text-gray-400 text-xs mt-1">Tap + to add your first entry</p>
            </div>
          )}
        </div>

        {showEntryModal && (
          <div className="absolute inset-0 bg-black/50 flex items-end justify-center">
            <div className="bg-white rounded-t-3xl w-full p-6 animate-in slide-in-from-bottom duration-300">
              <h5 className="font-semibold text-lg mb-4">Add New Entry</h5>
              
              <div className="flex gap-2 mb-4">
                {[
                  { type: 'memory', label: 'Memory', color: 'purple' },
                  { type: 'mood', label: 'Mood', color: 'pink' },
                  { type: 'event', label: 'Event', color: 'blue' }
                ].map(({ type, label, color }) => (
                  <button
                    key={type}
                    onClick={() => setEntryType(type)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      entryType === type
                        ? `bg-${color}-100 text-${color}-700 border-2 border-${color}-300`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <textarea
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder={`Write your ${entryType}...`}
                className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
                rows={4}
                autoFocus
              />

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setShowEntryModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={addEntry}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
                >
                  Add Entry
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Calendar