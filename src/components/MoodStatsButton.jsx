"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Calendar, TrendingUp, Brain, Sparkles, Heart, BarChart3, PieChart, Clock, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"

const MoodStatsPage = () => {
  const navigate = useNavigate()
  const [selectedPeriod, setSelectedPeriod] = useState("week")
  const [moodStats, setMoodStats] = useState(null)
  const [aiRecap, setAiRecap] = useState(null)
  const [loading, setLoading] = useState(true)
  const [recapLoading, setRecapLoading] = useState(false)

  const periods = [
    { id: "week", label: "1 Week", icon: Calendar },
    { id: "month", label: "1 Month", icon: Calendar },
    { id: "3months", label: "3 Months", icon: TrendingUp },
    { id: "6months", label: "6 Months", icon: BarChart3 },
    { id: "year", label: "1 Year", icon: PieChart },
  ]

  const moodColors = {
    happy: "#FFE066",
    sad: "#87CEEB",
    heart_eyes: "#FFB3E6",
    shocked: "#FFA07A",
    cry: "#B0E0E6",
    angry: "#FF6B6B",
  }

  useEffect(() => {
    loadMoodStats()
  }, [selectedPeriod])

  const loadMoodStats = async () => {
    try {
      setLoading(true)
      const stats = await apiService.getMoodAnalysis(selectedPeriod)
      setMoodStats(stats)
    } catch (error) {
      console.error("Failed to load mood stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const generateAiRecap = async () => {
    try {
      setRecapLoading(true)
      const recap = await apiService.generateMoodRecap(selectedPeriod)
      setAiRecap(recap)
    } catch (error) {
      console.error("Failed to generate AI recap:", error)
    } finally {
      setRecapLoading(false)
    }
  }

  const getMoodEmoji = (moodId) => {
    const moodEmojis = {
      happy: "😊",
      sad: "😢",
      heart_eyes: "😍",
      shocked: "😲",
      cry: "😭",
      angry: "😠",
    }
    return moodEmojis[moodId] || "😐"
  }

  const formatPeriodText = (period) => {
    const periodTexts = {
      week: "this week",
      month: "this month",
      "3months": "the past 3 months",
      "6months": "the past 6 months",
      year: "this year",
    }
    return periodTexts[period] || period
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your mood insights...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/diary")}
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Diary</span>
            </button>

            <div className="flex items-center gap-3">
              <Brain className="w-6 h-6 text-purple-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Mood Insights
              </h1>
            </div>

            <div className="w-20"></div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Period Selection */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {periods.map((period) => {
              const Icon = period.icon
              return (
                <button
                  key={period.id}
                  onClick={() => setSelectedPeriod(period.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all transform hover:scale-105 ${
                    selectedPeriod === period.id
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {period.label}
                </button>
              )
            })}
          </div>
        </div>

        {moodStats && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mood Distribution Chart */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <PieChart className="w-6 h-6 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-800">Mood Distribution</h2>
              </div>

              <div className="space-y-4">
                {moodStats.moodBreakdown?.map((mood, index) => (
                  <div key={mood._id || index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: moodColors[mood._id] || "#e5e7eb" }}
                      ></div>
                      <span className="font-medium text-gray-700 capitalize">
                        {getMoodEmoji(mood._id)} {mood._id || "Unknown"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">{mood.count} days</span>
                      <span className="font-bold text-gray-800">
                        {Math.round((mood.count / moodStats.totalEntries) * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Visual Chart */}
              <div className="mt-6 h-4 bg-gray-200 rounded-full overflow-hidden flex">
                {moodStats.moodBreakdown?.map((mood, index) => (
                  <div
                    key={mood._id || index}
                    className="h-full transition-all duration-1000 ease-out"
                    style={{
                      backgroundColor: moodColors[mood._id] || "#e5e7eb",
                      width: `${(mood.count / moodStats.totalEntries) * 100}%`,
                    }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Key Statistics */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="w-6 h-6 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-800">Key Statistics</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-700">Good Days</span>
                  </div>
                  <div className="text-2xl font-bold text-green-800">{moodStats.goodDays || 0}</div>
                  <div className="text-xs text-green-600">
                    {moodStats.totalEntries > 0 ? Math.round((moodStats.goodDays / moodStats.totalEntries) * 100) : 0}%
                    of entries
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">Challenging Days</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-800">{moodStats.challengingDays || 0}</div>
                  <div className="text-xs text-blue-600">
                    {moodStats.totalEntries > 0
                      ? Math.round((moodStats.challengingDays / moodStats.totalEntries) * 100)
                      : 0}
                    % of entries
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 border border-purple-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium text-purple-700">Total Entries</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-800">{moodStats.totalEntries || 0}</div>
                  <div className="text-xs text-purple-600">{formatPeriodText(selectedPeriod)}</div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-4 border border-orange-100">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                    <span className="text-sm font-medium text-orange-700">Streak</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-800">{moodStats.currentStreak || 0}</div>
                  <div className="text-xs text-orange-600">consecutive days</div>
                </div>
              </div>
            </div>

            {/* AI-Powered Recap */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-xl p-6 border border-indigo-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-indigo-600" />
                    <h2 className="text-xl font-bold text-gray-800">AI-Powered Recap</h2>
                  </div>
                  <button
                    onClick={generateAiRecap}
                    disabled={recapLoading}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50"
                  >
                    {recapLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4" />
                        Generate Recap
                      </>
                    )}
                  </button>
                </div>

                {aiRecap ? (
                  <div className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="prose prose-indigo max-w-none">
                      <div className="text-gray-700 leading-relaxed whitespace-pre-line">{aiRecap.recap}</div>

                      {aiRecap.insights && aiRecap.insights.length > 0 && (
                        <div className="mt-6 pt-6 border-t border-gray-200">
                          <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Insights</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {aiRecap.insights.map((insight, index) => (
                              <div
                                key={index}
                                className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></div>
                                  <p className="text-sm text-gray-700">{insight}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl p-8 shadow-sm text-center">
                    <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">
                      Get personalized insights about your emotional journey {formatPeriodText(selectedPeriod)}
                    </p>
                    <p className="text-sm text-gray-400">
                      Our AI will analyze your diary entries and provide thoughtful reflections in a personal,
                      conversational tone.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {!moodStats && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No mood data available</h3>
            <p className="text-gray-500">Start writing in your diary to see your mood insights!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MoodStatsPage
