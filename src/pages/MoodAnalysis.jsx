"use client"

import { useState, useEffect } from "react"
import {
  ArrowLeft,
  TrendingUp,
  Calendar,
  Heart,
  Brain,
  Sparkles,
  PieChart,
  Activity,
  Lightbulb,
  Star,
  Zap,
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"

const MoodAnalysis = () => {
  const navigate = useNavigate()
  const [selectedPeriod, setSelectedPeriod] = useState("week")
  const [analysisData, setAnalysisData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const periods = [
    { id: "week", label: "1 Week", icon: "📅", description: "Recent patterns" },
    { id: "month", label: "1 Month", icon: "🗓️", description: "Monthly overview" },
    { id: "quarter", label: "3 Months", icon: "📊", description: "Seasonal trends" },
    { id: "halfYear", label: "6 Months", icon: "📈", description: "Growth journey" },
    { id: "year", label: "1 Year", icon: "🎯", description: "Annual reflection" },
  ]

  useEffect(() => {
    fetchAnalysis()
  }, [selectedPeriod])

  const fetchAnalysis = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiService.getMoodAnalysis(selectedPeriod)
      setAnalysisData(response || {}) // fallback to empty object
    } catch (err) {
      setError("Failed to load mood analysis. Please try again.")
      console.error("Mood analysis error:", err)
    } finally {
      setLoading(false)
    }
  }

  const getMoodColor = (moodType) => {
    const colors = {
      happy: "#FFE066",
    sad: "#87CEEB",
    heart_eyes: "#FFB3E6",
    shocked: "#FFA07A",
    cry: "#B0E0E6",
    angry: "#FF6B6B",
    }
    return colors[moodType] || "#6B7280"
  }

  const getMoodEmoji = (moodType) => {
    const emojis = {
     happy: "😊",
      sad: "😢",
      heart_eyes: "😍",
      shocked: "😲",
      cry: "😭",
      angry: "😠",
    }
    return emojis[moodType] || "😐"
  }

  const getScoreColor = (score) => {
    if (score >= 8) return "#10B981"
    if (score >= 6) return "#F59E0B"
    if (score >= 4) return "#EF4444"
    return "#6B7280"
  }

  const getConsistencyMessage = (consistency) => {
    if (consistency >= 0.8) return { message: "Incredible consistency! 🌟", color: "#10B981" }
    if (consistency >= 0.6) return { message: "Great writing habit! 📝", color: "#F59E0B" }
    if (consistency >= 0.4) return { message: "Building momentum! 💪", color: "#8B5CF6" }
    return { message: "Every entry counts! ✨", color: "#6B7280" }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto p-8">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-500 border-t-transparent mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-8 h-8 text-purple-600 animate-pulse" />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xl font-bold text-gray-800">Analyzing your emotional journey...</p>
            <p className="text-sm text-gray-600">Discovering deep insights about your mood patterns</p>
            <div className="flex items-center justify-center gap-2 text-purple-600">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-medium">Powered by AI</span>
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md mx-auto p-6">
          <div className="text-6xl">😔</div>
          <h2 className="text-xl font-bold text-gray-800">Oops! Something went wrong</h2>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={fetchAnalysis}
            className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  // safe defaults
  const moodBreakdown = analysisData?.moodBreakdown || {}
  const totalEntries = analysisData?.totalEntries || 0
  const averageMoodScore = analysisData?.averageMoodScore || 0
  const insights = analysisData?.insights || {}
  const personalRecap = analysisData?.personalRecap || "No recap available."
  const emotionalInsights = analysisData?.emotionalInsights || []
  const moodTrend = analysisData?.moodTrend || []
  const bestDay = analysisData?.bestDay || null
  const worstDay = analysisData?.worstDay || null
  const mostActiveDay = analysisData?.mostActiveDay || null
  const emotionalGrowth = analysisData?.emotionalGrowth || "-"

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-purple-200/50 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
          <button
            onClick={() => navigate("/diary")}
            className="flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 rounded-xl text-purple-800 transition-all duration-200 transform hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium text-sm">Back to Diary</span>
          </button>
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-purple-700" />
            <h1 className="text-xl font-bold text-purple-900">AI Mood Analysis</h1>
            <Sparkles className="w-5 h-5 text-pink-500 animate-pulse" />
          </div>
          <div className="w-20"></div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Period Selection */}
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            Select Time Period
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {periods.map((period) => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                  selectedPeriod === period.id
                    ? "border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg"
                    : "border-gray-200 hover:border-purple-300 hover:bg-purple-50/50"
                }`}
              >
                <div className="text-2xl mb-2">{period.icon}</div>
                <div
                  className={`font-medium text-sm mb-1 ${
                    selectedPeriod === period.id ? "text-purple-700" : "text-gray-700"
                  }`}
                >
                  {period.label}
                </div>
                <div className="text-xs text-gray-500">{period.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Use safe defaults for all analysis data */}
        {analysisData && (
          <>
            {/* Personal Recap */}
            <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 rounded-2xl shadow-xl border border-purple-200 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-200/30 to-purple-200/30 rounded-full translate-y-12 -translate-x-12"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-white/70 rounded-full">
                    <Heart className="w-6 h-6 text-pink-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Your Personal AI Recap</h3>
                  <div className="flex items-center gap-1 px-3 py-1 bg-white/50 rounded-full">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span className="text-xs font-medium text-purple-700">AI Powered</span>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/50 shadow-lg">
                  <p className="text-gray-700 leading-relaxed text-lg font-medium whitespace-pre-line">
                    {personalRecap}
                  </p>
                </div>
              </div>
            </div>

            {/* Mood Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-purple-600" />
                  Mood Distribution
                </h3>
                <div className="space-y-4">
                  {Object.entries(moodBreakdown).map(([mood, obj]) => {
                    const count = obj.count || 0
                    const percentage = totalEntries > 0 ? Math.round((count / totalEntries) * 100) : 0
                    return (
                      <div key={mood} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-xl">{getMoodEmoji(mood)}</div>
                          <span className="font-medium capitalize text-gray-700">{mood}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full transition-all duration-500"
                              style={{
                                width: `${percentage}%`,
                                backgroundColor: getMoodColor(mood),
                              }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-600 w-12 text-right">
                            {count} ({percentage}%)
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default MoodAnalysis
