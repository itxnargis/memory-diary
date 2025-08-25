"use client"

import { useState, useEffect } from "react"
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  Heart,
  Sun,
  Sparkles,
  Gift,
  PenTool,
  Clock,
  CalendarIcon,
  BookOpen,
  Star,
  CircleDot,
  MapPin,
  Edit3,
  Trash2,
} from "lucide-react"
import apiService from "../services/api"
import BottomNavigation from "../components/BottomNav"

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

const CalendarComponent = ({ onClose, selectedTheme }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [entries, setEntries] = useState({})
  const [showEntryModal, setShowEntryModal] = useState(false)
  const [newEntry, setNewEntry] = useState("")
  const [entryType, setEntryType] = useState("memory")
  const [appliedTheme, setAppliedTheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editingEntry, setEditingEntry] = useState(null)
  const [expandedEntry, setExpandedEntry] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [diaryEntry, setDiaryEntry] = useState({
    title: "",
    content: "",
    mood: null,
    tags: [],
  })
  const [entryDetails, setEntryDetails] = useState({
    personName: "",
    location: "",
    targetDate: "",
    priority: "medium",
    reminder: false,
    reminderTime: "",
    tags: [],
    color: "#8B5CF6",
  })

  useEffect(() => {
    loadTheme()
    loadAllEntries()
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

  const loadAllEntries = async () => {
    setLoading(true)
    try {
      // Load calendar entries
      const calendarResponse = await apiService.getCalendarEntries()
      const calendarEntries = calendarResponse.entries || {}

      // Load diary entries
      const diaryResponse = await apiService.getEntries()
      const diaryEntries = diaryResponse.entries || []

      // Combine both types of entries by date
      const combinedEntries = { ...calendarEntries }

      diaryEntries.forEach((entry) => {
        const dateKey = new Date(entry.date).toDateString()
        if (!combinedEntries[dateKey]) {
          combinedEntries[dateKey] = []
        }
        // Add diary entries with a type identifier
        combinedEntries[dateKey].push({
          ...entry,
          type: "diary",
          text: entry.content,
          timestamp: new Date(entry.date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        })
      })

      setEntries(combinedEntries)
    } catch (error) {
      console.error("Failed to load entries:", error)
    } finally {
      setLoading(false)
    }
  }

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

  const addDiaryEntry = async () => {
    if (diaryEntry.content.trim()) {
      setSaving(true)
      try {
        const entry = {
          title: diaryEntry.title || "Untitled Entry",
          content: diaryEntry.content,
          mood: diaryEntry.mood,
          tags: diaryEntry.tags,
          date: selectedDate.toISOString(),
        }

        const response = await apiService.createEntry(entry)
        const savedEntry = response.entry

        const dateKey = selectedDate.toDateString()
        const diaryEntryForCalendar = {
          ...savedEntry,
          type: "diary",
          text: savedEntry.content,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        }

        setEntries((prev) => ({
          ...prev,
          [dateKey]: [...(prev[dateKey] || []), diaryEntryForCalendar],
        }))

        setDiaryEntry({
          title: "",
          content: "",
          mood: null,
          tags: [],
        })
        setShowDiaryModal(false)
      } catch (error) {
        console.error("Failed to save diary entry:", error)
        alert("Failed to save diary entry. Please try again.")
      } finally {
        setSaving(false)
      }
    }
  }

  const addEntry = async () => {
    if (newEntry.trim()) {
      setSaving(true)
      try {
        const entry = {
          type: entryType,
          content: newEntry,
          date: selectedDate.toISOString(),
          ...entryDetails,
        }

        const response = await apiService.createEntry(entry)
        const savedEntry = response.entry

        const dateKey = selectedDate.toDateString()
        setEntries((prev) => ({
          ...prev,
          [dateKey]: [...(prev[dateKey] || []), savedEntry],
        }))

        setNewEntry("")
        setEntryDetails({
          personName: "",
          location: "",
          targetDate: "",
          priority: "medium",
          reminder: false,
          reminderTime: "",
          tags: [],
          color: "#8B5CF6",
        })
        setShowEntryModal(false)
      } catch (error) {
        console.error("Failed to save entry:", error)
        alert("Failed to save entry. Please try again.")
      } finally {
        setSaving(false)
      }
    }
  }

  const updateEntry = async () => {
    if (newEntry.trim()) {
      setSaving(true)
      try {
        const updatedEntry = {
          id: editingEntry.id,
          type: entryType,
          content: newEntry,
          date: selectedDate.toISOString(),
          ...entryDetails,
        }

        const response = await apiService.updateEntry(updatedEntry)
        const savedEntry = response.entry

        const dateKey = selectedDate.toDateString()
        setEntries((prev) => ({
          ...prev,
          [dateKey]: prev[dateKey].map((entry) => (entry.id === editingEntry.id ? savedEntry : entry)),
        }))

        setNewEntry("")
        setEntryDetails({
          personName: "",
          location: "",
          targetDate: "",
          priority: "medium",
          reminder: false,
          reminderTime: "",
          tags: [],
          color: "#8B5CF6",
        })
        setEditingEntry(null)
        setShowEntryModal(false)
      } catch (error) {
        console.error("Failed to update entry:", error)
        alert("Failed to update entry. Please try again.")
      } finally {
        setSaving(false)
      }
    }
  }

  const handleEditEntry = (entry, e) => {
    e.stopPropagation()
    setEditingEntry(entry)
    setNewEntry(entry.content || entry.text || "")
    setEntryType(entry.type || "memory")
    setShowEntryModal(true)
  }

  const handleDeleteEntry = (entry, e) => {
    e.stopPropagation()
    setDeleteConfirm(entry)
  }

  const confirmDelete = async () => {
    if (!deleteConfirm) return

    try {
      await apiService.deleteEntry(deleteConfirm._id || deleteConfirm.id)
      const dateKey = selectedDate.toDateString()
      setEntries((prev) => ({
        ...prev,
        [dateKey]: prev[dateKey]?.filter((entry) => (entry._id || entry.id) !== (deleteConfirm._id || deleteConfirm.id)) || [],
      }))
      setDeleteConfirm(null)
    } catch (error) {
      console.error("Failed to delete entry:", error)
      alert("Failed to delete entry. Please try again.")
    }
  }

  const cancelDelete = () => {
    setDeleteConfirm(null)
  }

  const handleEntryClick = (entry) => {
    setExpandedEntry(expandedEntry === (entry._id || entry.id) ? null : (entry._id || entry.id))
  }

  const getEntryIcon = (type) => {
    switch (type) {
      case "memory":
        return <Heart className="w-4 h-4" />
      case "event":
        return <Sparkles className="w-4 h-4" />
      case "birthday":
        return <Gift className="w-4 h-4" />
      case "note":
        return <PenTool className="w-4 h-4" />
      case "countdown":
        return <Clock className="w-4 h-4" />
      case "diary":
        return <BookOpen className="w-4 h-4" />
      default:
        return <Heart className="w-4 h-4" />
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return {
      day: date.getDate(),
      month: date.toLocaleDateString("en-US", { month: "long" }),
      year: date.getFullYear(),
      weekday: date.toLocaleDateString("en-US", { weekday: "long" }),
      fullDate: date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="text-center space-y-6 bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-amber-200">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-amber-200 border-t-amber-500 mx-auto"></div>
            <CalendarIcon className="w-6 h-6 text-amber-500 absolute top-5 left-1/2 transform -translate-x-1/2" />
          </div>
          <div className="space-y-2">
            <p className="text-amber-900 text-xl font-medium font-serif">Opening your calendar...</p>
            <p className="text-amber-700 text-sm">Preparing your memories</p>
          </div>
        </div>
      </div>
    )
  }

  const calendarDays = getCalendarData()
  const selectedDateEntries = entries[selectedDate.toDateString()] || []

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header - Diary Style */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-amber-200/50 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 bg-amber-100 hover:bg-amber-200 rounded-lg text-amber-800 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-amber-700" />
            <h1 className="text-2xl font-bold text-amber-900 font-serif">📅 My Diary Calendar</h1>
          </div>

          <button
            onClick={() => setShowEntryModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Entry</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar Section - Left */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-amber-200 overflow-hidden">
              {/* Calendar Header */}
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-4 border-b border-amber-200">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="p-2 hover:bg-amber-200/50 rounded-xl transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-amber-700" />
                  </button>

                  <h2 className="text-xl font-bold text-amber-900 font-serif">
                    {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </h2>

                  <button
                    onClick={() => navigateMonth(1)}
                    className="p-2 hover:bg-amber-200/50 rounded-xl transition-colors"
                  >
                    <ChevronRight className="w-5 h-5 text-amber-700" />
                  </button>
                </div>
              </div>

              {/* Days of Week */}
              <div className="grid grid-cols-7 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="p-3 text-center text-sm font-bold text-amber-800 font-serif">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7">
                {calendarDays.map((day, index) => {
                  const hasEntries = entries[day.date.toDateString()]?.length > 0
                  const dayEntries = entries[day.date.toDateString()] || []
                  const moodEntry = dayEntries.find((entry) => entry.mood && entry.mood.id)

                  return (
                    <button
                      key={index}
                      onClick={() => handleDateClick(day.date)}
                      className={`
                        relative p-4 h-16 flex flex-col items-center justify-center transition-all duration-200 border-r border-b border-amber-100 group hover:shadow-md
                        ${
                          day.isCurrentMonth
                            ? "text-amber-900 bg-white hover:bg-amber-50"
                            : "text-amber-300 bg-amber-25"
                        }
                        ${
                          day.isToday
                            ? "bg-gradient-to-br from-amber-400 to-orange-400 text-white font-bold shadow-md"
                            : ""
                        }
                        ${
                          day.isSelected && !day.isToday
                            ? "bg-gradient-to-br from-amber-200 to-orange-200 text-amber-900 font-bold ring-2 ring-amber-400 shadow-md"
                            : ""
                        }
                      `}
                    >
                      <span className="font-semibold text-base font-serif">{day.date.getDate()}</span>

                      {/* Mood indicator */}
                      {moodEntry && moodEntry.mood && (
                        <div className="absolute top-1 right-1">
                          {(() => {
                            const MoodComponent = getMiniMoodComponent(moodEntry.mood.id)
                            return MoodComponent ? <MoodComponent size={14} /> : null
                          })()}
                        </div>
                      )}

                      {/* Entry indicators */}
                      {hasEntries && (
                        <div className="absolute bottom-1 flex gap-0.5">
                          {dayEntries.slice(0, 3).map((entry, idx) => (
                            <div
                              key={idx}
                              className="w-1.5 h-1.5 rounded-full bg-amber-500"
                              title={entry.type}
                            ></div>
                          ))}
                          {dayEntries.length > 3 && (
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-700"></div>
                          )}
                        </div>
                      )}

                      {/* Today indicator */}
                      {day.isToday && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full border-2 border-white"></div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Selected Date Entries - Right */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-amber-200 overflow-hidden h-fit">
              {/* Selected Date Header */}
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-4 border-b border-amber-200">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-900 font-serif mb-1">
                    {selectedDate.getDate()}
                  </div>
                  <h3 className="text-lg font-semibold text-amber-800 font-serif">
                    {selectedDate.toLocaleDateString("en-US", { weekday: "long" })}
                  </h3>
                  <p className="text-amber-600 text-sm">
                    {selectedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </p>
                  <div className="mt-2 text-xs text-amber-700 bg-amber-50 px-2 py-1 rounded-full inline-block">
                    {selectedDateEntries.length} {selectedDateEntries.length === 1 ? 'entry' : 'entries'}
                  </div>
                </div>
              </div>

              {/* Entries List */}
              <div className="p-4 max-h-96 overflow-y-auto diary-scrollbar">
                {selectedDateEntries.length > 0 ? (
                  <div className="space-y-3">
                    {selectedDateEntries.map((entry, index) => {
                      const isExpanded = expandedEntry === (entry._id || entry.id)
                      
                      return (
                        <div
                          key={entry._id || entry.id || index}
                          className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-amber-100 hover:shadow-md transition-all duration-200 cursor-pointer group"
                          onClick={() => handleEntryClick(entry)}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                                {getEntryIcon(entry.type)}
                              </div>
                              <span className="text-xs font-semibold capitalize text-amber-700 bg-amber-50 px-2 py-1 rounded-full">
                                {entry.type}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              {entry.timestamp && (
                                <span className="text-xs text-amber-600">{entry.timestamp}</span>
                              )}
                              <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                                <button
                                  onClick={(e) => handleEditEntry(entry, e)}
                                  className="p-1 text-amber-600 hover:text-amber-800 hover:bg-amber-100 rounded transition-colors"
                                  title="Edit entry"
                                >
                                  <Edit3 className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={(e) => handleDeleteEntry(entry, e)}
                                  className="p-1 text-red-600 hover:text-red-800 hover:bg-red-100 rounded transition-colors"
                                  title="Delete entry"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {entry.title && entry.title !== "Untitled Entry" && (
                            <h4 className="text-sm font-semibold text-amber-900 mb-2 font-serif">{entry.title}</h4>
                          )}

                          <div className="text-sm text-amber-800 leading-relaxed">
                            {isExpanded ? (
                              <p className="whitespace-pre-wrap font-serif">{entry.text || entry.content}</p>
                            ) : (
                              <p className="font-serif">
                                {(entry.text || entry.content || "").length > 120
                                  ? `${(entry.text || entry.content || "").substring(0, 120)}...`
                                  : (entry.text || entry.content || "")}
                              </p>
                            )}
                          </div>

                          {(entry.personName || entry.location) && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {entry.personName && (
                                <span className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-full text-xs">
                                  <Gift className="w-3 h-3" />
                                  {entry.personName}
                                </span>
                              )}
                              {entry.location && (
                                <span className="flex items-center gap-1 bg-orange-50 text-orange-700 px-2 py-1 rounded-full text-xs">
                                  <MapPin className="w-3 h-3" />
                                  {entry.location}
                                </span>
                              )}
                            </div>
                          )}

                          {entry.mood && (
                            <div className="mt-2">
                              <span
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white"
                                style={{ backgroundColor: entry.mood.color }}
                              >
                                {entry.mood.name}
                              </span>
                            </div>
                          )}

                          {entry.type === "diary" && (
                            <div className="mt-2 pt-2 border-t border-amber-100">
                              <span className="text-xs text-amber-700 bg-amber-50 px-2 py-1 rounded-full font-medium">
                                💝 Personal Diary
                              </span>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="w-8 h-8 text-amber-600" />
                    </div>
                    <h4 className="text-lg font-bold text-amber-900 mb-2 font-serif">No memories yet</h4>
                    <p className="text-amber-700 text-sm mb-4 leading-relaxed font-serif">
                      This page is waiting for your story ✨
                    </p>
                    <button
                      onClick={() => setShowEntryModal(true)}
                      className="w-full px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-medium flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Write Something Beautiful
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

     {showEntryModal && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-60">
    <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h5 className="text-xl font-bold text-gray-800">{editingEntry ? "Edit Entry" : "Add Entry"}</h5>
        <button
          onClick={() => {
            setShowEntryModal(false)
            setEditingEntry(null)
            setNewEntry("")
            setEntryDetails({
              personName: "",
              location: "",
              targetDate: "",
              priority: "medium",
              reminder: false,
              reminderTime: "",
              tags: [],
              color: "#8B5CF6",
            })
          }}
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
          { type: "birthday", label: "Birthday", color: "green", icon: CircleDot },
          { type: "note", label: "Note", color: "yellow", icon: Plus },
          { type: "countdown", label: "Countdown", color: "red", icon: ChevronRight },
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

      <textarea
        value={newEntry}
        onChange={(e) => setNewEntry(e.target.value)}
        placeholder={`Write your ${entryType}...`}
        className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent min-h-[120px] mb-4"
        rows={5}
        autoFocus
      />

      {(entryType === "birthday" || entryType === "event") && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {entryType === "birthday" ? "Person's Name" : "Location"}
          </label>
          <input
            type="text"
            value={entryType === "birthday" ? entryDetails.personName : entryDetails.location}
            onChange={(e) =>
              setEntryDetails((prev) => ({
                ...prev,
                [entryType === "birthday" ? "personName" : "location"]: e.target.value,
              }))
            }
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
            placeholder={entryType === "birthday" ? "Enter person's name" : "Enter location"}
          />
        </div>
      )}

      {entryType === "countdown" && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Target Date</label>
          <input
            type="date"
            value={entryDetails.targetDate}
            onChange={(e) =>
              setEntryDetails((prev) => ({
                ...prev,
                targetDate: e.target.value,
              }))
            }
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
          <select
            value={entryDetails.priority}
            onChange={(e) =>
              setEntryDetails((prev) => ({
                ...prev,
                priority: e.target.value,
              }))
            }
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
          <input
            type="color"
            value={entryDetails.color}
            onChange={(e) =>
              setEntryDetails((prev) => ({
                ...prev,
                color: e.target.value,
              }))
            }
            className="w-full h-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={entryDetails.reminder}
            onChange={(e) =>
              setEntryDetails((prev) => ({
                ...prev,
                reminder: e.target.checked,
              }))
            }
            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
          />
          <span className="text-sm font-medium text-gray-700">Set Reminder</span>
        </label>
      </div>

      {entryDetails.reminder && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Time</label>
          <input
            type="datetime-local"
            value={entryDetails.reminderTime}
            onChange={(e) =>
              setEntryDetails((prev) => ({
                ...prev,
                reminderTime: e.target.value,
              }))
            }
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
          />
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <button
          onClick={() => {
            setShowEntryModal(false)
            setEditingEntry(null)
            setNewEntry("")
            setEntryDetails({
              personName: "",
              location: "",
              targetDate: "",
              priority: "medium",
              reminder: false,
              reminderTime: "",
              tags: [],
              color: "#8B5CF6",
            })
          }}
          className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          onClick={editingEntry ? updateEntry : addEntry}
          disabled={!newEntry.trim() || saving}
          className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {saving ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              {editingEntry ? "Updating..." : "Saving..."}
            </>
          ) : editingEntry ? (
            "Update Entry"
          ) : (
            "Add Entry"
          )}
        </button>
      </div>
    </div>
  </div>
)}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-60 p-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 max-w-md w-full shadow-2xl border border-amber-200">
            <div className="text-center">
              <div className="text-6xl mb-4">🗑️</div>
              <h3 className="text-xl font-bold text-amber-900 mb-2 font-serif">Delete Memory?</h3>
              <p className="text-amber-700 mb-6 font-serif">
                Are you sure you want to delete this precious memory? This action cannot be undone.
              </p>

              {deleteConfirm.title && deleteConfirm.title !== "Untitled Entry" && (
                <div className="bg-amber-50 rounded-lg p-3 mb-6 border border-amber-200">
                  <p className="font-medium text-amber-900 font-serif">"{deleteConfirm.title}"</p>
                  <p className="text-sm text-amber-600 mt-1 font-serif">
                    {formatDate(deleteConfirm.date || selectedDate.toISOString()).fullDate}
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 px-4 py-3 text-amber-700 hover:text-amber-900 hover:bg-amber-50 rounded-lg transition-colors font-medium font-serif border border-amber-200"
                >
                  Keep Memory
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium font-serif"
                >
                  Delete Forever
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />

      {/* Diary-Style Custom CSS */}
      <style jsx>{`
        /* Body background to match diary theme */
        body {
          background: ${
            appliedTheme?.url 
              ? `linear-gradient(rgba(254, 243, 199, 0.3), rgba(254, 215, 170, 0.3)), url(${appliedTheme.url})` 
              : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
          min-height: 100vh !important;
        }
        
        html {
          background: ${
            appliedTheme?.url 
              ? `linear-gradient(rgba(254, 243, 199, 0.3), rgba(254, 215, 170, 0.3)), url(${appliedTheme.url})` 
              : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
        }

        /* Custom scrollbar for diary feel */
        .diary-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .diary-scrollbar::-webkit-scrollbar-track {
          background: linear-gradient(to bottom, #fef3c7, #fed7aa);
          border-radius: 10px;
        }
        .diary-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #f59e0b, #ea580c);
          border-radius: 10px;
        }
        .diary-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #d97706, #dc2626);
        }
        
        /* Elegant animations */
        @keyframes gentle-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        
        .animate-gentle-float {
          animation: gentle-float 4s ease-in-out infinite;
        }
        
        /* Paper texture effect */
        .paper-texture {
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            radial-gradient(circle at 60% 80%, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
        }
        
        /* Enhanced hover effects for diary entries */
        .group:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
        }
        
        /* Typography improvements */
        .font-serif {
          font-family: 'Georgia', 'Times New Roman', serif;
        }
        
        /* Warm glow effects */
        .warm-glow {
          box-shadow: 0 0 20px rgba(251, 191, 36, 0.3);
        }
        
        /* Subtle animations for calendar dates */
        @keyframes pulse-amber {
          0%, 100% { 
            box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.4);
          }
          50% { 
            box-shadow: 0 0 0 8px rgba(251, 191, 36, 0);
          }
        }
        
        .animate-pulse-amber {
          animation: pulse-amber 2s infinite;
        }
        
        /* Enhanced focus states */
        .focus-warm:focus {
          outline: none;
          ring: 2px solid #f59e0b;
          ring-offset: 2px;
        }
      `}</style>
    </div>
  )
}

export default CalendarComponent