import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, ArrowLeft, Heart, Plus, CircleDot, BookOpen, Sparkles, X, Cake } from "lucide-react"
import apiService from "../services/api"

const Calendar = ({ onClose, selectedTheme }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [entries, setEntries] = useState({})
  const [showEntryModal, setShowEntryModal] = useState(false)
  const [newEntry, setNewEntry] = useState("")
  const [entryType, setEntryType] = useState("memory")
  const [appliedTheme, setAppliedTheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [isRecurring, setIsRecurring] = useState(false)

  useEffect(() => {
    loadTheme()
    loadEntries()
  }, [selectedTheme])

  const loadTheme = async () => {
    try {
      const userTheme = await apiService.getUserTheme()
      if (userTheme) {
        setAppliedTheme(userTheme)
        return
      }
    } catch (error) {
      console.error("Failed to load theme from backend:", error)
    }

    try {
      const savedTheme = localStorage.getItem("selectedTheme")
      if (savedTheme) {
        const theme = JSON.parse(savedTheme)
        setAppliedTheme(theme)
      } else if (selectedTheme) {
        setAppliedTheme(selectedTheme)
      } else {
        setAppliedTheme({
          id: 7,
          name: "Default Theme",
          url: "/themes/theme7.jpg",
        })
      }
    } catch (error) {
      console.error("Error loading theme:", error)
      setAppliedTheme({
        id: 7,
        name: "Default Theme",
        url: "/themes/theme7.jpg",
      })
    }
  }

  const loadEntries = async () => {
    setLoading(true)
    try {
      const response = await apiService.getCalendarEntries()
      const processedEntries = processRecurringEntries(response.entries || {})
      setEntries(processedEntries)
    } catch (error) {
      console.error("Failed to load calendar entries:", error)
    } finally {
      setLoading(false)
    }
  }

  const processRecurringEntries = (entries) => {
    const processed = { ...entries }
    const currentYear = new Date().getFullYear()

    Object.keys(entries).forEach(dateStr => {
      const date = new Date(dateStr)
      entries[dateStr].forEach(entry => {
        if (entry.isRecurring) {
          for (let year = date.getFullYear(); year <= currentYear + 10; year++) {
            if (year !== date.getFullYear()) {
              const newDate = new Date(date)
              newDate.setFullYear(year)
              const newDateStr = newDate.toDateString()

              if (!processed[newDateStr]) {
                processed[newDateStr] = []
              }

              const exists = processed[newDateStr].some(
                e => e.id === entry.id && e.isRecurring
              )

              if (!exists) {
                processed[newDateStr].push({
                  ...entry,
                  originalDate: dateStr,
                  isRecurringInstance: true
                })
              }
            }
          }
        }
      })
    })

    return processed
  }

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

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
        isSelected: current.toDateString() === selectedDate.toDateString(),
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
  }

  const handleBack = () => {
    if (onClose && typeof onClose === "function") {
      onClose()
    } else {
      window.history.back()
    }
  }

const addEntry = async () => {
  if (newEntry.trim()) {
    setSaving(true);
    try {
      const entry = {
        text: newEntry,
        type: entryType,
        date: selectedDate.toISOString(),
        isRecurring: isRecurring && (entryType === "birthday" || entryType === "anniversary"),
        isBirthday: entryType === "birthday",
        isAnniversary: entryType === "anniversary"
      };

      const savedEntry = await apiService.saveCalendarEntry(entry);

      const dateKey = selectedDate.toDateString();
      const newEntries = {
        ...entries,
        [dateKey]: [...(entries[dateKey] || []), savedEntry],
      };

      setEntries(newEntries);
      setNewEntry("");
      setShowEntryModal(false);
      setIsRecurring(false);
    } catch (error) {
      console.error("Failed to save entry:", error);
      alert("Failed to save entry. Please try again.");
    } finally {
      setSaving(false);
    }
  }
};

  const deleteEntry = async (entryId, isRecurringInstance) => {
    try {
      if (isRecurringInstance) {
        const dateKey = selectedDate.toDateString()
        setEntries(prev => ({
          ...prev,
          [dateKey]: prev[dateKey]?.filter(entry => entry.id !== entryId) || [],
        }))
      } else {
        await apiService.deleteCalendarEntry(entryId)

        const updatedEntries = { ...entries }
        Object.keys(updatedEntries).forEach(dateStr => {
          updatedEntries[dateStr] = updatedEntries[dateStr].filter(
            entry => entry.id !== entryId
          )
        })

        setEntries(updatedEntries)
      }
    } catch (error) {
      console.error("Failed to delete entry:", error)
      alert("Failed to delete entry. Please try again.")
    }
  }

  const getEntryColor = (type) => {
    switch (type) {
      case "memory":
        return "bg-white/90 text-purple-800 border-purple-300 shadow-purple-100"
      case "mood":
        return "bg-white/90 text-pink-800 border-pink-300 shadow-pink-100"
      case "event":
        return "bg-white/90 text-blue-800 border-blue-300 shadow-blue-100"
      case "birthday":
        return "bg-white/90 text-red-800 border-red-300 shadow-red-100"
      case "anniversary":
        return "bg-white/90 text-green-800 border-green-300 shadow-green-100"
      default:
        return "bg-white/90 text-gray-800 border-gray-300 shadow-gray-100"
    }
  }

  const getEntryIcon = (type) => {
    switch (type) {
      case "memory":
        return <BookOpen className="w-4 h-4" />
      case "mood":
        return <Heart className="w-4 h-4" />
      case "event":
        return <Sparkles className="w-4 h-4" />
      case "birthday":
        return <Cake className="w-4 h-4" />
      case "anniversary":
        return <Heart className="w-4 h-4 text-green-600" />
      default:
        return <CircleDot className="w-4 h-4" />
    }
  }

  const calendarDays = getCalendarData()

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
          <p className="text-white text-lg font-medium">Loading calendar...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 min-h-screen overflow-auto"
      style={{
        background: appliedTheme?.url
          ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url(${appliedTheme.url})`
          : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl text-white transition-all duration-200 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Calendar</h1>
            {appliedTheme && <p className="text-white/80 text-sm">{appliedTheme.name}</p>}
          </div>

          <button
            onClick={() => setShowEntryModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl text-white transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Entry</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          <div className="lg:col-span-2">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 sm:p-3 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
                </button>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {months[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 sm:p-3 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-4">
                {weekDays.map((day) => (
                  <div key={day} className="text-center text-xs sm:text-sm font-semibold text-gray-600 py-2 sm:py-3">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {calendarDays.map((day, index) => {
                  const dateStr = day.date.toDateString()
                  const dayEntries = entries[dateStr] || []
                  const hasEntries = dayEntries.length > 0
                  const hasBirthday = dayEntries.some(e => e.isBirthday)
                  const hasAnniversary = dayEntries.some(e => e.isAnniversary)

                  return (
                    <button
                      key={index}
                      onClick={() => handleDateClick(day.date)}
                      className={`
                        relative h-12 sm:h-14 flex flex-col items-center justify-center text-sm rounded-lg transition-all duration-200 hover:scale-105 font-medium
                        ${
                          day.isCurrentMonth
                            ? "text-gray-800 hover:bg-purple-50 hover:text-purple-700"
                            : "text-gray-300 hover:text-gray-400"
                        }
                        ${
                          day.isToday
                            ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg ring-2 ring-white"
                            : ""
                        }
                        ${
                          day.isSelected && !day.isToday
                            ? "bg-purple-100 text-purple-700 ring-2 ring-purple-300 shadow-md"
                            : ""
                        }
                      `}
                    >
                      <span className="text-sm sm:text-base font-semibold">{day.date.getDate()}</span>
                      {hasEntries && (
                        <div className="absolute bottom-1 flex gap-0.5">
                          {hasBirthday && <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-red-500 rounded-full"></div>}
                          {hasAnniversary && <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-green-500 rounded-full"></div>}
                          {dayEntries.some(e => !e.isBirthday && !e.isAnniversary) && (
                            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-purple-500 rounded-full"></div>
                          )}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-6 min-h-[500px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </h3>
                <span className="text-xs sm:text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {entries[selectedDate.toDateString()]?.length || 0} entries
                </span>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {entries[selectedDate.toDateString()]?.length > 0 ? (
                  entries[selectedDate.toDateString()].map((entry) => (
                    <div
                      key={`${entry.id}-${entry.originalDate || selectedDate.toDateString()}`}
                      className={`p-3 sm:p-4 rounded-xl border-2 ${getEntryColor(entry.type)} shadow-lg hover:shadow-xl transition-all duration-200`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getEntryIcon(entry.type)}
                          <span className="text-xs sm:text-sm font-semibold capitalize">
                            {entry.type}
                            {entry.isRecurringInstance && " (Recurring)"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {entry.timestamp && (
                            <span className="text-xs text-gray-600">{entry.timestamp}</span>
                          )}
                          <button
                            onClick={() => deleteEntry(entry.id, entry.isRecurringInstance)}
                            className="text-red-400 hover:text-red-600 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">{entry.text}</p>
                      {entry.isRecurring && !entry.isRecurringInstance && (
                        <p className="text-xs text-gray-500 mt-2">Recurring annually</p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 sm:py-12">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
                    </div>
                    <h4 className="text-base sm:text-lg font-semibold text-gray-600 mb-2">No entries yet</h4>
                    <p className="text-gray-500 text-sm mb-4">Start capturing your memories for this day</p>
                    <button
                      onClick={() => setShowEntryModal(true)}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-200 text-sm font-medium"
                    >
                      Add First Entry
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {showEntryModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-60">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h5 className="text-xl font-bold text-gray-800">Add Entry</h5>
                <button
                  onClick={() => setShowEntryModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-6">
                {[
                  { type: "memory", label: "Memory", color: "purple", icon: BookOpen },
                  { type: "mood", label: "Mood", color: "pink", icon: Heart },
                  { type: "event", label: "Event", color: "blue", icon: Sparkles },
                  { type: "birthday", label: "Birthday", color: "red", icon: Cake },
                  { type: "anniversary", label: "Anniversary", color: "green", icon: Heart },
                ].map(({ type, label, color, icon: Icon }) => (
                  <button
                    key={type}
                    onClick={() => setEntryType(type)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl text-sm font-medium transition-all ${
                      entryType === type
                        ? `bg-${color}-100 text-${color}-700 ring-2 ring-${color}-300 shadow-md scale-95`
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {label}
                  </button>
                ))}
              </div>

              {(entryType === "birthday" || entryType === "anniversary") && (
                <div className="flex items-center gap-2 mb-4">
                  <input
                    type="checkbox"
                    id="recurring"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <label htmlFor="recurring" className="text-sm text-gray-700">
                    Recurring annually
                  </label>
                </div>
              )}

              <textarea
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder={`Write your ${entryType}...`}
                className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent min-h-[120px]"
                rows={5}
                autoFocus
              />

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowEntryModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={addEntry}
                  disabled={!newEntry.trim() || saving}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    "Add Entry"
                  )}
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