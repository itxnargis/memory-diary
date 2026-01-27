"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, TrendingUp, Calendar, BarChart3, PieChart, Activity, Eye, Palette, Check, Sparkles, Settings, Bell, Lock, Download, Trash2, User } from "lucide-react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"
import themes from "../data/themes"

const STYLES = ["regular", "ghost", "square", "penguin", "rabbit", "only_eyes", "heart"]
const STYLE_NAMES = {
  regular: "Regular",
  ghost: "Ghost",
  square: "Square",
  penguin: "Penguin",
  rabbit: "Rabbit",
  only_eyes: "Only Eyes",
  heart: "Heart",
}

const MoodPage = () => {
  const navigate = useNavigate()
  const [moodStats, setMoodStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedView, setSelectedView] = useState("overview")
  const [showThemeSelector, setShowThemeSelector] = useState(false)
  const [currentTheme, setCurrentTheme] = useState(null)
  const [previewTheme, setPreviewTheme] = useState(null)
  const [isApplyingTheme, setIsApplyingTheme] = useState(false)
  const [selectedMoodStyle, setSelectedMoodStyle] = useState("regular")
  const [settings, setSettings] = useState({
    notifications: true,
    dailyReminder: true,
    privateMode: false,
    shareAnalytics: false
  })

  useEffect(() => {
    loadMoodStatistics()
    loadCurrentTheme()
    loadSettings()
    loadMoodStyle()
  }, [selectedPeriod])

  const loadCurrentTheme = () => {
    const savedTheme = localStorage.getItem("selectedTheme")
    if (savedTheme) {
      const theme = JSON.parse(savedTheme)
      setCurrentTheme(theme)
      setPreviewTheme(theme)
    } else {
      setCurrentTheme(themes[0])
      setPreviewTheme(themes[0])
    }
  }

  const loadSettings = () => {
    const savedSettings = localStorage.getItem("moodSettings")
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }

  const loadMoodStyle = () => {
    const savedStyle = localStorage.getItem("selectedMoodStyle")
    if (savedStyle) {
      setSelectedMoodStyle(savedStyle)
    }
  }

  const loadMoodStatistics = async () => {
    setLoading(true)
    try {
      const response = await apiService.getMoodStatistics(selectedPeriod)
      setMoodStats(response)
    } catch (error) {
      console.error("Failed to load mood statistics:", error)
    }
    setLoading(false)
  }

  const handleBack = () => {
    navigate("/diary")
  }

  const handleApplyTheme = async (theme) => {
    setIsApplyingTheme(true)
    try {
      await apiService.saveUserTheme(theme)
      localStorage.setItem("selectedTheme", JSON.stringify(theme))
      setCurrentTheme(theme)
      setPreviewTheme(theme)
      setTimeout(() => {
        setShowThemeSelector(false)
        setIsApplyingTheme(false)
      }, 800)
    } catch (error) {
      console.error("Failed to save theme:", error)
      localStorage.setItem("selectedTheme", JSON.stringify(theme))
      setCurrentTheme(theme)
      setPreviewTheme(theme)
      setTimeout(() => {
        setShowThemeSelector(false)
        setIsApplyingTheme(false)
      }, 800)
    }
  }

  const handleMoodStyleChange = (style) => {
    setSelectedMoodStyle(style)
    localStorage.setItem("selectedMoodStyle", style)
  }

  const handleSettingChange = (key) => {
    const newSettings = { ...settings, [key]: !settings[key] }
    setSettings(newSettings)
    localStorage.setItem("moodSettings", JSON.stringify(newSettings))
  }

  const getMoodIcon = (moodId) => {
    const icons = {
      happy: "😊",
      sad: "😢",
      heart_eyes: "😍",
      shocked: "😲",
      cry: "😭",
      angry: "😠",
    }
    return icons[moodId] || "😐"
  }

  const getMoodColor = (moodId) => {
    const colors = {
      happy: "#FFE066",
      sad: "#87CEEB",
      heart_eyes: "#FFB3E6",
      shocked: "#FFA07A",
      cry: "#B0E0E6",
      angry: "#FF6B6B",
    }
    return colors[moodId] || "#E5E7EB"
  }

  const periodOptions = [
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "year", label: "This Year" },
    { value: "all", label: "All Time" },
  ]

  const viewOptions = [
    { value: "overview", label: "Overview", icon: PieChart },
    { value: "trends", label: "Trends", icon: TrendingUp },
    { value: "calendar", label: "Calendar", icon: Calendar },
    { value: "themes", label: "Themes", icon: Palette },
    { value: "settings", label: "Settings", icon: Settings },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-sky-200 border-t-sky-600 rounded-full animate-spin mx-auto"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl">
              😊
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sky-800 text-xl font-semibold">Analyzing your moods...</p>
            <p className="text-sky-600 text-sm">Discovering patterns in your emotions</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-sky-200 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
          <button
            onClick={handleBack}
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
              onChange={(e) => setSelectedPeriod(e.target.value)}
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

      {/* View Tabs */}
      <div className="px-4 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-sky-200 overflow-x-auto">
          {viewOptions.map((option) => {
            const Icon = option.icon
            return (
              <button
                key={option.value}
                onClick={() => setSelectedView(option.value)}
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

      {/* Main Content */}
      <main className="px-4 pb-12 max-w-7xl mx-auto">
        {selectedView === "overview" && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sky-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                    📊
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Total Entries</p>
                    <p className="text-3xl font-bold text-gray-900">{moodStats?.totalEntries || 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sky-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                    😊
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Most Common</p>
                    <p className="text-lg font-bold text-gray-900">{moodStats?.mostCommon?.name || "No data"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sky-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                    📈
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Mood Streak</p>
                    <p className="text-3xl font-bold text-gray-900">{moodStats?.currentStreak || 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sky-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                    🎯
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Avg Score</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {moodStats?.averageScore ? moodStats.averageScore.toFixed(1) : "0.0"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mood Distribution */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <PieChart className="w-5 h-5 text-white" />
                </div>
                Mood Distribution
              </h3>

              <div className="space-y-5">
                {moodStats?.distribution?.map((mood, index) => (
                  <div key={mood.id} className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md"
                      style={{ backgroundColor: getMoodColor(mood.id) }}
                    >
                      {getMoodIcon(mood.id)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900 text-lg">{mood.name}</span>
                        <span className="text-sm text-gray-600 font-medium">
                          {mood.count} entries ({mood.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-3 rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: `${mood.percentage}%`,
                            backgroundColor: getMoodColor(mood.id),
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Mood Pattern */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                Recent Pattern
              </h3>

              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {moodStats?.recentPattern?.map((entry, index) => (
                  <div key={index} className="flex flex-col items-center gap-2 min-w-[70px]">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shadow-md hover:scale-110 transition-transform cursor-pointer"
                      style={{ backgroundColor: getMoodColor(entry.mood.id) }}
                    >
                      {getMoodIcon(entry.mood.id)}
                    </div>
                    <span className="text-xs text-gray-600 font-medium text-center">
                      {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedView === "trends" && (
          <div className="space-y-6">
            {/* Weekly Trends */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                Weekly Trends
              </h3>

              <div className="space-y-5">
                {moodStats?.weeklyTrends?.map((week, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-24 text-sm font-semibold text-gray-700">Week {week.week}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">Average Mood</span>
                        <span className="text-sm text-gray-600 font-medium">{week.averageScore.toFixed(1)}/5.0</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div
                          className="h-4 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-700"
                          style={{ width: `${(week.averageScore / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mood Insights */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                Insights
              </h3>

              <div className="space-y-4">
                {moodStats?.insights?.map((insight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-5 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl border border-sky-200 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-md flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2 text-lg">{insight.title}</h4>
                      <p className="text-gray-700">{insight.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedView === "calendar" && (
          <div className="space-y-6">
            {/* Mood Calendar */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                Mood Calendar
              </h3>

              <div className="grid grid-cols-7 gap-3 mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="text-center text-sm font-bold text-gray-700 py-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-3">
                {moodStats?.calendar?.map((day, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-xl flex items-center justify-center text-2xl relative ${
                      day.hasEntry ? "cursor-pointer hover:scale-110 transition-all duration-300 shadow-md" : "bg-gray-100"
                    }`}
                    style={{
                      backgroundColor: day.hasEntry ? getMoodColor(day.mood?.id) : "#F3F4F6",
                    }}
                    title={day.hasEntry ? `${day.mood?.name} - ${day.date}` : day.date}
                  >
                    {day.hasEntry ? getMoodIcon(day.mood?.id) : ""}
                    <span className="absolute bottom-1 right-1 text-xs text-gray-700 bg-white rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-sm">
                      {day.day}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-6 text-sm text-gray-700">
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
        )}

        {selectedView === "themes" && (
          <div className="space-y-6">
            {/* Current Theme Display */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-sky-200">
              <div className="relative h-56">
                <img
                  src={currentTheme?.url}
                  alt={currentTheme?.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-6 left-8 right-8">
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="w-7 h-7 text-yellow-300" />
                    <h3 className="text-3xl font-bold text-white">Current Theme</h3>
                  </div>
                  <p className="text-white/95 text-xl font-semibold">{currentTheme?.name}</p>
                  <p className="text-white/80 mt-2">{currentTheme?.description}</p>
                </div>
              </div>
            </div>

            {/* Theme Gallery */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Palette className="w-5 h-5 text-white" />
                  </div>
                  Available Themes
                </h3>
                <span className="text-sm text-gray-600 font-medium px-4 py-2 bg-sky-50 rounded-xl">
                  {themes.length} themes available
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {themes.map((theme) => (
                  <div
                    key={theme.id}
                    className={`group relative rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                      currentTheme?.id === theme.id
                        ? "ring-4 ring-sky-600 shadow-xl"
                        : "hover:ring-2 hover:ring-sky-400"
                    }`}
                    onClick={() => handleApplyTheme(theme)}
                  >
                    {/* Theme Image */}
                    <div className="relative h-48">
                      <img
                        src={theme.url}
                        alt={theme.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                      {/* Current Badge */}
                      {currentTheme?.id === theme.id && (
                        <div className="absolute top-3 right-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                          <Check className="w-3 h-3" />
                          Active
                        </div>
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-sky-600/95 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          {currentTheme?.id === theme.id ? (
                            <div className="text-white">
                              <Check className="w-10 h-10 mx-auto mb-2" />
                              <p className="font-bold text-lg">Current Theme</p>
                            </div>
                          ) : (
                            <div className="text-white">
                              <Palette className="w-10 h-10 mx-auto mb-2" />
                              <p className="font-bold text-lg">Apply Theme</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Theme Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h4 className="text-white font-bold text-xl mb-1">{theme.name}</h4>
                      <p className="text-white/90 text-sm line-clamp-2">{theme.description}</p>
                    </div>

                    {/* Applying Indicator */}
                    {isApplyingTheme && previewTheme?.id === theme.id && (
                      <div className="absolute inset-0 bg-sky-600/95 flex items-center justify-center backdrop-blur-sm">
                        <div className="text-center">
                          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-3"></div>
                          <p className="text-white font-bold text-lg">Applying theme...</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Theme Tips */}
            <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-8 border border-sky-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-sky-600" />
                Theme Tips
              </h3>
              <div className="space-y-4 text-gray-700">
                <p className="flex items-start gap-3">
                  <span className="text-sky-600 mt-1 text-xl">•</span>
                  <span>Click on any theme to instantly apply it to your diary experience</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-sky-600 mt-1 text-xl">•</span>
                  <span>Your theme preference is saved automatically and will persist across sessions</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-sky-600 mt-1 text-xl">•</span>
                  <span>Themes help personalize your mood tracking journey and create a more engaging experience</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedView === "settings" && (
          <div className="space-y-6">
            {/* Account Settings */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                Account Settings
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-sky-50 rounded-xl hover:bg-sky-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Profile Information</p>
                      <p className="text-sm text-gray-600">Update your personal details</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-sky-600 text-white rounded-xl font-medium hover:bg-sky-700 transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            </div>

            {/* Mood Style Selection */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                Mood Style Preference
              </h3>

              <p className="text-gray-600 mb-6">Choose how your mood stickers appear throughout the app</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {STYLES.map((style) => (
                  <button
                    key={style}
                    onClick={() => handleMoodStyleChange(style)}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-300 ${
                      selectedMoodStyle === style
                        ? "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg scale-105 ring-4 ring-sky-200"
                        : "bg-sky-50 text-gray-700 hover:bg-sky-100 hover:shadow-md hover:scale-105"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                      selectedMoodStyle === style ? "bg-white/20" : "bg-white"
                    }`}>
                      {style === "regular" && "😊"}
                      {style === "ghost" && "👻"}
                      {style === "square" && "⬜"}
                      {style === "penguin" && "🐧"}
                      {style === "rabbit" && "🐰"}
                      {style === "only_eyes" && "👀"}
                      {style === "heart" && "❤️"}
                    </div>
                    <span className={`text-sm font-semibold ${
                      selectedMoodStyle === style ? "text-white" : "text-gray-700"
                    }`}>
                      {STYLE_NAMES[style]}
                    </span>
                    {selectedMoodStyle === style && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-sky-600" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl border border-sky-200">
                <p className="text-sm text-gray-700 flex items-start gap-2">
                  <Sparkles className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span>Your selected mood style will be applied to all mood selections throughout the diary</span>
                </p>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white" />
                </div>
                Notifications
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 bg-sky-50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <Bell className="w-6 h-6 text-sky-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Push Notifications</p>
                      <p className="text-sm text-gray-600">Receive app notifications</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSettingChange('notifications')}
                    className={`w-14 h-8 rounded-full transition-all duration-300 relative ${
                      settings.notifications ? 'bg-sky-600' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-md absolute top-1 transition-transform duration-300 ${
                      settings.notifications ? 'translate-x-7' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>

                <div className="flex items-center justify-between p-5 bg-sky-50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <Calendar className="w-6 h-6 text-sky-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Daily Reminder</p>
                      <p className="text-sm text-gray-600">Get reminded to log your mood</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSettingChange('dailyReminder')}
                    className={`w-14 h-8 rounded-full transition-all duration-300 relative ${
                      settings.dailyReminder ? 'bg-sky-600' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-md absolute top-1 transition-transform duration-300 ${
                      settings.dailyReminder ? 'translate-x-7' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                Privacy & Security
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 bg-sky-50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <Lock className="w-6 h-6 text-sky-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Private Mode</p>
                      <p className="text-sm text-gray-600">Hide sensitive information</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSettingChange('privateMode')}
                    className={`w-14 h-8 rounded-full transition-all duration-300 relative ${
                      settings.privateMode ? 'bg-sky-600' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-md absolute top-1 transition-transform duration-300 ${
                      settings.privateMode ? 'translate-x-7' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>

                <div className="flex items-center justify-between p-5 bg-sky-50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <Activity className="w-6 h-6 text-sky-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Share Analytics</p>
                      <p className="text-sm text-gray-600">Allow anonymous data sharing</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSettingChange('shareAnalytics')}
                    className={`w-14 h-8 rounded-full transition-all duration-300 relative ${
                      settings.shareAnalytics ? 'bg-sky-600' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-md absolute top-1 transition-transform duration-300 ${
                      settings.shareAnalytics ? 'translate-x-7' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Data Management */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Download className="w-5 h-5 text-white" />
                </div>
                Data Management
              </h3>

              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-5 bg-sky-50 rounded-xl hover:bg-sky-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <Download className="w-6 h-6 text-sky-600" />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Export Data</p>
                      <p className="text-sm text-gray-600">Download all your mood entries</p>
                    </div>
                  </div>
                  <span className="text-sky-600 font-medium">Download</span>
                </button>

                <button className="w-full flex items-center justify-between p-5 bg-red-50 rounded-xl hover:bg-red-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <Trash2 className="w-6 h-6 text-red-600" />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Clear All Data</p>
                      <p className="text-sm text-gray-600">Permanently delete all entries</p>
                    </div>
                  </div>
                  <span className="text-red-600 font-medium">Delete</span>
                </button>
              </div>
            </div>

            {/* App Information */}
            <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-8 border border-sky-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                <Activity className="w-6 h-6 text-sky-600" />
                App Information
              </h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span className="font-medium">Version</span>
                  <span className="text-gray-600">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Last Updated</span>
                  <span className="text-gray-600">January 27, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Privacy Policy</span>
                  <button className="text-sky-600 font-medium hover:underline">View</button>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Terms of Service</span>
                  <button className="text-sky-600 font-medium hover:underline">View</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default MoodPage