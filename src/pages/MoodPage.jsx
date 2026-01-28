// src/pages/MoodPage.jsx
"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"
import themes from "../data/themes"

// Import components
import MoodHeader from "../components/mood/MoodHeader"
import ViewTabs from "../components/mood/ViewTabs"
import LoadingState from "../components/mood/LoadingState"
import OverviewTab from "../components/mood/OverviewTab"
import TrendsTab from "../components/mood/TrendsTab"
import CalendarTab from "../components/mood/CalendarTab"
import ThemesTab from "../components/mood/ThemesTab"
import SettingsTab from "../components/mood/SettingsTab"

import { MOOD_ICONS, MOOD_COLORS } from "../components/mood/constants"

const MoodPage = () => {
  const navigate = useNavigate()
  const [moodStats, setMoodStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedView, setSelectedView] = useState("overview")
  const [currentTheme, setCurrentTheme] = useState(null)
  const [settings, setSettings] = useState({
    notifications: true,
    dailyReminder: true,
    privateMode: false,
    shareAnalytics: false
  })
  const [selectedMoodStyle, setSelectedMoodStyle] = useState("regular")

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
    } else {
      setCurrentTheme(themes[0])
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

  const handleBack = () => navigate("/diary")

  const handleApplyTheme = async (theme) => {
    try {
      await apiService.saveUserTheme(theme)
      localStorage.setItem("selectedTheme", JSON.stringify(theme))
      setCurrentTheme(theme)
    } catch (error) {
      console.error("Failed to save theme:", error)
      localStorage.setItem("selectedTheme", JSON.stringify(theme))
      setCurrentTheme(theme)
    }
  }

  const handleMoodStyleChange = (style) => {
    setSelectedMoodStyle(style)
    localStorage.setItem("selectedMoodStyle", style)
  }

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value }
    setSettings(newSettings)
    localStorage.setItem("moodSettings", JSON.stringify(newSettings))
  }

  if (loading) return <LoadingState />

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
      <MoodHeader
        onBack={handleBack}
        selectedPeriod={selectedPeriod}
        onPeriodChange={setSelectedPeriod}
      />

      <ViewTabs selectedView={selectedView} onViewChange={setSelectedView} />

      <main className="px-4 pb-12 max-w-7xl mx-auto">
        {selectedView === "overview" && (
          <OverviewTab
            moodStats={moodStats}
            moodIcons={MOOD_ICONS}
            moodColors={MOOD_COLORS}
          />
        )}

        {selectedView === "trends" && (
          <TrendsTab moodStats={moodStats} />
        )}

        {selectedView === "calendar" && (
          <CalendarTab moodStats={moodStats} moodIcons={MOOD_ICONS} moodColors={MOOD_COLORS} />
        )}

        {selectedView === "themes" && (
          <ThemesTab
            themes={themes}
            currentTheme={currentTheme}
            onApplyTheme={handleApplyTheme}
          />
        )}

        {selectedView === "settings" && (
          <SettingsTab
            settings={settings}
            onSettingChange={handleSettingChange}
            selectedMoodStyle={selectedMoodStyle}
            onMoodStyleChange={handleMoodStyleChange}
          />
        )}
      </main>
    </div>
  )
}

export default MoodPage