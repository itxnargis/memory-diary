"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, TrendingUp, Calendar, BarChart3, PieChart, Activity, Eye, Palette, Check, Sparkles } from "lucide-react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"
import themes from "../data/themes"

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

  useEffect(() => {
    loadMoodStatistics()
    loadCurrentTheme()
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
    { value: "settings", label: "Settings", icon: Palette },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto"></div>
            <div className="animate-pulse absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl">
              😊
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-purple-800 text-xl font-medium">Analyzing your moods...</p>
            <p className="text-purple-600 text-sm">Discovering patterns in your emotions</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-purple-200/50 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3 py-2 bg-purple-100 hover:bg-purple-200 rounded-lg text-purple-800 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium text-sm">Back</span>
          </button>

          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6 text-purple-700" />
            <h1 className="text-xl font-bold text-purple-900">Mood Analytics</h1>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 bg-purple-100 text-purple-800 rounded-lg border-none outline-none font-medium text-sm"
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
      <div className="px-4 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-xl p-2 shadow-sm overflow-x-auto">
          {viewOptions.map((option) => {
            const Icon = option.icon
            return (
              <button
                key={option.value}
                onClick={() => setSelectedView(option.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm whitespace-nowrap ${
                  selectedView === option.value
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md"
                    : "text-purple-700 hover:bg-purple-100"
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
      <main className="px-4 pb-8 max-w-6xl mx-auto">
        {selectedView === "overview" && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center text-white text-xl">
                    📊
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Entries</p>
                    <p className="text-2xl font-bold text-gray-900">{moodStats?.totalEntries || 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-xl">
                    😊
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Most Common</p>
                    <p className="text-lg font-bold text-gray-900">{moodStats?.mostCommon?.name || "No data"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-xl">
                    📈
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Mood Streak</p>
                    <p className="text-2xl font-bold text-gray-900">{moodStats?.currentStreak || 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xl">
                    🎯
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Avg Score</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {moodStats?.averageScore ? moodStats.averageScore.toFixed(1) : "0.0"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mood Distribution */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-purple-600" />
                Mood Distribution
              </h3>

              <div className="space-y-4">
                {moodStats?.distribution?.map((mood, index) => (
                  <div key={mood.id} className="flex items-center gap-4">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-lg"
                      style={{ backgroundColor: getMoodColor(mood.id) }}
                    >
                      {getMoodIcon(mood.id)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900">{mood.name}</span>
                        <span className="text-sm text-gray-600">
                          {mood.count} entries ({mood.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full transition-all duration-500"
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
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                Recent Pattern
              </h3>

              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {moodStats?.recentPattern?.map((entry, index) => (
                  <div key={index} className="flex flex-col items-center gap-2 min-w-[60px]">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm"
                      style={{ backgroundColor: getMoodColor(entry.mood.id) }}
                    >
                      {getMoodIcon(entry.mood.id)}
                    </div>
                    <span className="text-xs text-gray-600 text-center">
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
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                Weekly Trends
              </h3>

              <div className="space-y-4">
                {moodStats?.weeklyTrends?.map((week, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-20 text-sm text-gray-600">Week {week.week}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900">Average Mood</span>
                        <span className="text-sm text-gray-600">{week.averageScore.toFixed(1)}/5.0</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500"
                          style={{ width: `${(week.averageScore / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mood Insights */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-600" />
                Insights
              </h3>

              <div className="space-y-4">
                {moodStats?.insights?.map((insight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{insight.title}</h4>
                      <p className="text-gray-700 text-sm">{insight.description}</p>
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
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                Mood Calendar
              </h3>

              <div className="grid grid-cols-7 gap-2 mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {moodStats?.calendar?.map((day, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-lg flex items-center justify-center text-lg relative ${
                      day.hasEntry ? "cursor-pointer hover:scale-110 transition-transform" : "bg-gray-100"
                    }`}
                    style={{
                      backgroundColor: day.hasEntry ? getMoodColor(day.mood?.id) : "#F3F4F6",
                    }}
                    title={day.hasEntry ? `${day.mood?.name} - ${day.date}` : day.date}
                  >
                    {day.hasEntry ? getMoodIcon(day.mood?.id) : ""}
                    <span className="absolute bottom-0 right-0 text-xs text-gray-600 bg-white rounded-full w-4 h-4 flex items-center justify-center">
                      {day.day}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
                <span>Legend:</span>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-100 rounded"></div>
                  <span>No entry</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded"></div>
                  <span>Has mood entry</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedView === "settings" && (
          <div className="space-y-6">
            {/* Current Theme Display */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-purple-200">
              <div className="relative h-48">
                <img
                  src={currentTheme?.url}
                  alt={currentTheme?.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-6 h-6 text-yellow-300" />
                    <h3 className="text-2xl font-bold text-white">Current Theme</h3>
                  </div>
                  <p className="text-white/90 text-lg font-medium">{currentTheme?.name}</p>
                  <p className="text-white/70 text-sm mt-1">{currentTheme?.description}</p>
                </div>
              </div>
            </div>

            {/* Theme Gallery */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-600" />
                  Available Themes
                </h3>
                <span className="text-sm text-gray-600">{themes.length} themes available</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {themes.map((theme) => (
                  <div
                    key={theme.id}
                    className={`group relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                      currentTheme?.id === theme.id
                        ? "ring-4 ring-purple-500 shadow-lg"
                        : "hover:ring-2 hover:ring-purple-300"
                    }`}
                    onClick={() => handleApplyTheme(theme)}
                  >
                    {/* Theme Image */}
                    <div className="relative h-40">
                      <img
                        src={theme.url}
                        alt={theme.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                      {/* Current Badge */}
                      {currentTheme?.id === theme.id && (
                        <div className="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                          <Check className="w-3 h-3" />
                          Active
                        </div>
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-600/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          {currentTheme?.id === theme.id ? (
                            <div className="text-white">
                              <Check className="w-8 h-8 mx-auto mb-2" />
                              <p className="font-semibold">Current Theme</p>
                            </div>
                          ) : (
                            <div className="text-white">
                              <Palette className="w-8 h-8 mx-auto mb-2" />
                              <p className="font-semibold">Apply Theme</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Theme Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 className="text-white font-bold text-lg mb-1">{theme.name}</h4>
                      <p className="text-white/80 text-sm line-clamp-2">{theme.description}</p>
                    </div>

                    {/* Applying Indicator */}
                    {isApplyingTheme && previewTheme?.id === theme.id && (
                      <div className="absolute inset-0 bg-purple-600/90 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-3"></div>
                          <p className="text-white font-semibold">Applying theme...</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Theme Tips */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Theme Tips
              </h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Click on any theme to instantly apply it to your diary experience</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Your theme preference is saved automatically and will persist across sessions</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Themes help personalize your mood tracking journey and create a more engaging experience</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default MoodPage