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
  const [dailyReminderTime, setDailyReminderTime] = useState("21:00") // 9 PM default
  const [reminderEnabled, setReminderEnabled] = useState(false)
  const [startOfWeek, setStartOfWeek] = useState("monday")

  useEffect(() => {
    loadMoodStatistics()
    loadCurrentTheme()
    loadSettings()
    loadMoodStyle()
    loadReminderSettings()
    loadStartOfWeek()
  }, [selectedPeriod])

  useEffect(() => {
    // Schedule the daily reminder when settings change
    if (reminderEnabled && dailyReminderTime) {
      scheduleDailyReminder()
    } else {
      clearDailyReminder()
    }

    // Cleanup on unmount
    return () => clearDailyReminder()
  }, [reminderEnabled, dailyReminderTime])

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

  const loadReminderSettings = () => {
    const savedTime = localStorage.getItem("dailyReminderTime")
    const savedEnabled = localStorage.getItem("reminderEnabled")

    if (savedTime) {
      setDailyReminderTime(savedTime)
    }

    if (savedEnabled !== null) {
      setReminderEnabled(savedEnabled === "true")
    }
  }

  const loadStartOfWeek = () => {
    const savedStartOfWeek = localStorage.getItem("startOfWeek")
    if (savedStartOfWeek) {
      setStartOfWeek(savedStartOfWeek)
    }
  }

  const scheduleDailyReminder = () => {
    // Clear any existing reminder
    clearDailyReminder()

    // Check notification permission
    if ("Notification" in window && Notification.permission === "granted") {
      // Function to check if it's time for reminder
      const checkReminder = () => {
        const now = new Date()
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

        if (currentTime === dailyReminderTime) {
          // Show notification
          new Notification("Time to Write Your Diary! 📝", {
            body: "Take a moment to reflect on your day and record your mood.",
            icon: "/diary-icon.png",
            badge: "/badge-icon.png",
            tag: "daily-diary-reminder",
            requireInteraction: false,
            silent: false,
          })
        }
      }

      // Check every minute
      window.dailyReminderInterval = setInterval(checkReminder, 60000)

      // Also check immediately in case we're already at reminder time
      checkReminder()
    }
  }

  const clearDailyReminder = () => {
    if (window.dailyReminderInterval) {
      clearInterval(window.dailyReminderInterval)
      window.dailyReminderInterval = null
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

  const handleDailyReminderTimeChange = (time) => {
    setDailyReminderTime(time)
    localStorage.setItem("dailyReminderTime", time)
  }

  const handleReminderEnabledChange = (enabled) => {
    setReminderEnabled(enabled)
    localStorage.setItem("reminderEnabled", String(enabled))
  }

  const handleStartOfWeekChange = (newStartOfWeek) => {
    setStartOfWeek(newStartOfWeek)
    localStorage.setItem("startOfWeek", newStartOfWeek)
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
          <CalendarTab
            moodStats={moodStats}
            moodIcons={MOOD_ICONS}
            moodColors={MOOD_COLORS}
            startOfWeek={startOfWeek}
          />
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
            dailyReminderTime={dailyReminderTime}
            onDailyReminderTimeChange={handleDailyReminderTimeChange}
            reminderEnabled={reminderEnabled}
            onReminderEnabledChange={handleReminderEnabledChange}
            startOfWeek={startOfWeek}
            onStartOfWeekChange={handleStartOfWeekChange}
          />
        )}
      </main>
    </div>
  )
}

export default MoodPage