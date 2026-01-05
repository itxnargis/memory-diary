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
  ChevronDown,
  BookOpenCheck,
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
  const [showMonthDropdown, setShowMonthDropdown] = useState(false)
  const [showYearDropdown, setShowYearDropdown] = useState(false)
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
    color: "#6B7280",
  })

  // Get available years (from 2020 to current year + 5)
  const getCurrentYear = () => new Date().getFullYear()
  const getAvailableYears = () => {
    const currentYear = getCurrentYear()
    const startYear = 2020
    const endYear = currentYear + 5
    const years = []
    for (let year = startYear; year <= endYear; year++) {
      years.push(year)
    }
    return years
  }

  // Month names
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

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

  const handleMonthChange = (monthIndex) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(monthIndex)
    setCurrentDate(newDate)
    setShowMonthDropdown(false)
  }

  const handleYearChange = (year) => {
    const newDate = new Date(currentDate)
    newDate.setFullYear(year)
    setCurrentDate(newDate)
    setShowYearDropdown(false)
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
          color: "#6B7280",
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
          color: "#6B7280",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        {/* Calendar icon with subtle animation */}
        <div className="relative w-16 h-16 mx-auto">
          <div className="w-16 h-16 bg-white rounded-lg shadow-lg border border-gray-200 flex flex-col overflow-hidden">
            {/* Calendar header */}
            <div className="h-3 bg-gradient-to-r from-blue-500 to-indigo-500" />
            {/* Calendar grid - subtle pulse */}
            <div className="flex-1 p-2 grid grid-cols-3 gap-1">
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i}
                  className="bg-gray-100 rounded-sm animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Simple text */}
        <div className="space-y-2">
          <p className="text-gray-700 text-lg font-medium">Loading calendar</p>
          <div className="flex justify-center gap-1">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

  const calendarDays = getCalendarData()
  const selectedDateEntries = entries[selectedDate.toDateString()] || []

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/60">
        <div className="flex items-center justify-between p-3 px-4">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                        <BookOpenCheck className="w-5 h-5 text-sky-600" />
                        <h1 className="text-lg md:text-xl font-semibold text-sky-600 tracking-tight">Memory Diary</h1>
                      </div>

          <button
            onClick={() => setShowEntryModal(true)}
            className="p-2 bg-gray-800 hover:bg-gray-900 text-white rounded-full hover:scale-105 transition-transform shadow-md"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </header>

<div className="px-4 py-4 flex flex-col lg:flex-row gap-6 lg:gap-10 lg:justify-center max-w-7xl mx-auto">
       <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden">
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowMonthDropdown(!showMonthDropdown)
                      setShowYearDropdown(false)
                    }}
                    className="flex items-center gap-1 px-3 py-2 text-lg font-medium text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {monthNames[currentDate.getMonth()]}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {showMonthDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                      {monthNames.map((month, index) => (
                        <button
                          key={month}
                          onClick={() => handleMonthChange(index)}
                          className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors text-sm ${
                            index === currentDate.getMonth() 
                              ? 'bg-gray-100 text-gray-900 font-medium' 
                              : 'text-gray-700'
                          }`}
                        >
                          {month}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Year Selector */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowYearDropdown(!showYearDropdown)
                      setShowMonthDropdown(false)
                    }}
                    className="flex items-center gap-1 px-3 py-2 text-lg font-medium text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {currentDate.getFullYear()}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {showYearDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-white z-50 max-h-60 overflow-y-auto">
                      {getAvailableYears().reverse().map((year) => (
                        <button
                          key={year}
                          onClick={() => handleYearChange(year)}
                          className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors text-sm ${
                            year === currentDate.getFullYear() 
                              ? 'bg-gray-100 text-gray-900 font-medium' 
                              : 'text-gray-700'
                          }`}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Days of Week */}
          <div className="grid grid-cols-7">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
              <div key={index} className="p-2 text-center text-xs font-medium text-gray-600">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 place-items-center">
            {calendarDays.map((day, index) => {
              const hasEntries = entries[day.date.toDateString()]?.length > 0
              const dayEntries = entries[day.date.toDateString()] || []
              const moodEntry = dayEntries.find((entry) => entry.mood && entry.mood.id)

              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(day.date)}
                  className={`
                    relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 text-sm font-medium
                    ${
                      day.isCurrentMonth
                        ? "text-gray-800 hover:bg-pink-100"
                        : "text-gray-300"
                    }
                    ${
                      day.isToday
                        ? "bg-gray-800 text-white shadow-md scale-110"
                        : ""
                    }
                    ${
                      day.isSelected && !day.isToday
                        ? "bg-pink-100 text-gray-800 ring-2 ring-sky-600 scale-105"
                        : ""
                    }
                    ${hasEntries && !day.isSelected && !day.isToday ? "bg-gray-100" : ""}
                  `}
                >
                  <span>{day.date.getDate()}</span>

                  {/* Mood indicator */}
                  {moodEntry && moodEntry.mood && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center border-2 border-white">
                      {(() => {
                        const MoodComponent = getMiniMoodComponent(moodEntry.mood.id)
                        return MoodComponent ? <MoodComponent size={16} /> : null
                      })()}
                    </div>
                  )}

                  {/* Entry indicator dot */}
                  {hasEntries && !moodEntry && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-gray-600 rounded-full border-2 border-white"></div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Date Entries */}
<div className="w-full lg:w-1/2 rounded-2xl shadow-md border border-gray-200 overflow-hidden">
  {/* Date and Entry in a single row */}
  <div className="flex flex-col">
    {/* Entries List - Now on the right */}
    <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
  {selectedDateEntries.length > 0 ? (
    <div className="flex flex-row">
      {/* Date Sidebar */}
      <div className="w-20 sm:w-24 md:w-28 flex flex-col items-center justify-center border-r border-gray-200 p-3">
        <div className="text-4xl font-bold text-gray-800 leading-none">
          {selectedDate.getDate()}
        </div>
        <div className="text-sm text-gray-600 mt-1">
          {selectedDate.toLocaleDateString("en-US", { weekday: "short" })}
        </div>
        <div className="text-[11px] text-gray-500">
          {selectedDate.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
          })}
        </div>
        <div className="mt-2 text-[10px] font-large text-gray-700 px-2 py-0.5 rounded-full">
          {selectedDateEntries.length}{" "}
          {selectedDateEntries.length === 1 ? "note" : "notes"}
        </div>
      </div>

      {/* Entries Section */}
      <div className="flex-1 p-4 space-y-4 max-h-96 overflow-y-auto">
        {selectedDateEntries.map((entry, index) => {
          const isExpanded = expandedEntry === (entry._id || entry.id);

          return (
            <div
              key={entry._id || entry.id || index}
              className="p-4 rounded-xl transition cursor-pointer group"
              onClick={() => handleEntryClick(entry)}
            >
              {/* Title & Actions */}
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-lg font-semibold text-gray-800">
                  {entry.title && entry.title !== "Untitled Entry"
                    ? entry.title
                    : "Untitled"}
                </h4>
                <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                  <button
                    onClick={(e) => handleEditEntry(entry, e)}
                    className="p-1 text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleDeleteEntry(entry, e)}
                    className="p-1 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-full"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <p className="text-md font-normal text-gray-700 leading-relaxed">
                {isExpanded
                  ? entry.text || entry.content
                  : (entry.text || entry.content || "").length > 100
                  ? `${(entry.text || entry.content).substring(0, 100)}...`
                  : entry.text || entry.content}
              </p>

              {/* Extras (Mood, Location, Person) */}
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {entry.mood?.name && (() => {
                  const MoodComponent = getMiniMoodComponent(entry.mood.id);
                  return MoodComponent ? (
                    <span className="flex items-center gap-1 px-2 py-1 rounded-full border border-gray-200 shadow-sm bg-white">
                      <MoodComponent size={16} />
                      {entry.mood.name}
                    </span>
                  ) : null;
                })()}
                {entry.personName && (
                  <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                    <Gift className="w-3 h-3" />
                    {entry.personName}
                  </span>
                )}
                {entry.location && (
                  <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                    <MapPin className="w-3 h-3" />
                    {entry.location}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  ) : (
    // Empty state
    <div className="text-center py-12">
      <h4 className="text-lg font-medium text-gray-800">No memories yet</h4>
      <p className="text-gray-600 text-sm">This day is waiting for your story ✨</p>
    </div>
  )}
</div>

  </div>
</div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showMonthDropdown || showYearDropdown) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowMonthDropdown(false)
            setShowYearDropdown(false)
          }}
        />
      )}

      {showEntryModal && (
  <div className="fixed inset-0 bg-amber-50/80 backdrop-blur-sm flex items-center justify-center p-4 z-60 font-serif">
    <div className="bg-[#faf6eb] rounded-xl w-full max-w-3xl p-6 shadow-xl max-h-[90vh] overflow-y-auto border-2 border-sky-300">
      {/* Diary-style header with date and controls */}
      <div className="flex items-start justify-between mb-6 border-b-2 border-sky-300 pb-4">
        <div className="flex-1">
          <h5 className="text-2xl font-semibold text-amber-900 mb-2">
            {editingEntry ? "Edit Memory" : "New Memory"}
          </h5>
          <div className="flex items-center gap-4">
            <div className="bg-slate-100 px-4 py-2 rounded-lg border border-sky-300">
              <p className="text-lg font-medium text-amber-800">
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <p className="text-sm text-amber-600">
                {selectedDate.toLocaleDateString("en-US", {
                  year: "numeric",
                })}
              </p>
            </div>
            
            {/* Entry Type Selection */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-amber-800">Type:</span>
              <select
                value={entryType}
                onChange={(e) => setEntryType(e.target.value)}
                className="bg-amber-50 border border-sky-300 rounded-lg px-3 py-1 text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="memory">Memory</option>
                <option value="mood">Mood</option>
                <option value="event">Event</option>
                <option value="birthday">Birthday</option>
                <option value="note">Note</option>
                <option value="countdown">Countdown</option>
              </select>
            </div>
          </div>
        </div>
        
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
              color: "#D97706",
            })
          }}
          className="p-2 hover:bg-amber-100 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-amber-700" />
        </button>
      </div>

      {/* Diary content area */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left column - entry content */}
        <div className="flex-1">
          <div className="mb-6">
            <textarea
              value={newEntry}
              onChange={(e) => setNewEntry(e.target.value)}
              placeholder={`Dear Diary, today I want to remember...`}
              className="w-full p-4 bg-amber-50 border border-sky-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-sky-400 min-h-[200px] text-amber-900 placeholder-sky-500 leading-relaxed"
              rows={8}
              autoFocus
            />
          </div>

          {/* Additional context fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {(entryType === "birthday" || entryType === "event") && (
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-2">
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
                  className="w-full p-3 bg-amber-50 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300 text-amber-900"
                  placeholder={entryType === "birthday" ? "Enter person's name" : "Enter location"}
                />
              </div>
            )}

            {entryType === "countdown" && (
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-2">Target Date</label>
                <input
                  type="date"
                  value={entryDetails.targetDate}
                  onChange={(e) =>
                    setEntryDetails((prev) => ({
                      ...prev,
                      targetDate: e.target.value,
                    }))
                  }
                  className="w-full p-3 bg-amber-50 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300 text-amber-900"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right column - metadata */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-4">
          <div>
            <label className="block text-sm font-medium text-amber-800 mb-2">Priority</label>
            <select
              value={entryDetails.priority}
              onChange={(e) =>
                setEntryDetails((prev) => ({
                  ...prev,
                  priority: e.target.value,
                }))
              }
              className="w-full p-3 bg-amber-50 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300 text-amber-900"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-800 mb-2">Mood Color</label>
            <input
              type="color"
              value={entryDetails.color}
              onChange={(e) =>
                setEntryDetails((prev) => ({
                  ...prev,
                  color: e.target.value,
                }))
              }
              className="w-full h-12 border border-sky-300 rounded-lg cursor-pointer"
            />
          </div>

          <div className="pt-2">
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
                className="rounded border-amber-300 text-amber-600 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-amber-800">Set Reminder</span>
            </label>
          </div>

          {entryDetails.reminder && (
            <div>
              <label className="block text-sm font-medium text-amber-800 mb-2">Reminder Time</label>
              <input
                type="datetime-local"
                value={entryDetails.reminderTime}
                onChange={(e) =>
                  setEntryDetails((prev) => ({
                    ...prev,
                    reminderTime: e.target.value,
                  }))
                }
                className="w-full p-3 bg-amber-50 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300 text-amber-900"
              />
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mt-8 pt-4 border-t-2 border-sky-300">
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
              color: "#D97706",
            })
          }}
          className="flex-1 py-3 px-4 border border-sky-400 rounded-xl text-amber-700 hover:bg-amber-50 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          onClick={editingEntry ? updateEntry : addEntry}
          disabled={!newEntry.trim() || saving}
          className="flex-1 py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl hover:shadow-md transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {saving ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              {editingEntry ? "Updating..." : "Saving..."}
            </>
          ) : editingEntry ? (
            "Update Memory"
          ) : (
            "Save to Diary"
          )}
        </button>
      </div>
    </div>
  </div>
)}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-60 p-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 max-w-sm w-full shadow-xl border border-gray-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">Delete Memory?</h3>
              <p className="text-gray-600 mb-6">
                This precious memory will be gone forever. Are you sure?
              </p>

              {deleteConfirm.title && deleteConfirm.title !== "Untitled Entry" && (
                <div className="bg-gray-50 rounded-xl p-3 mb-6 border border-gray-200">
                  <p className="font-medium text-gray-800">"{deleteConfirm.title}"</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {formatDate(deleteConfirm.date || selectedDate.toISOString()).fullDate}
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors font-medium border border-gray-300"
                >
                  Keep
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />

      {/* Custom Styles */}
      <style>{`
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
      

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 2px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 2px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }

        /* Enhanced focus states */
        button:focus-visible {
          outline: 2px solid #ec4899;
          outline-offset: 2px;
        }

        input:focus, textarea:focus, select:focus {
          box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.1);
        }

        /* Loading animation */
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

export default CalendarComponent