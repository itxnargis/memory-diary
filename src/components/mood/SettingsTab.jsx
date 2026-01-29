// src/components/mood/SettingsTab.jsx
import { useState, useEffect } from "react"
import {
  Sparkles,
  Bell,
  Calendar,
  Check,
  Clock,
  AlertCircle,
} from "lucide-react"
import { STYLES, STYLE_NAMES } from "./constants"

const SettingsTab = ({
  settings,
  onSettingChange,
  selectedMoodStyle,
  onMoodStyleChange,
  dailyReminderTime,
  onDailyReminderTimeChange,
  reminderEnabled,
  onReminderEnabledChange,
  startOfWeek = "monday",
  onStartOfWeekChange
}) => {
  const [localSettings, setLocalSettings] = useState(settings)
  const [localReminderTime, setLocalReminderTime] = useState(dailyReminderTime || "21:00")
  const [localReminderEnabled, setLocalReminderEnabled] = useState(reminderEnabled || false)
  const [notificationPermission, setNotificationPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "default"
  )
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const WEEK_START_OPTIONS = [
    { value: "sunday", label: "Sunday" },
    { value: "monday", label: "Monday" },
    { value: "saturday", label: "Saturday" },
  ]

  useEffect(() => {
    setLocalSettings(settings)
  }, [settings])

  useEffect(() => {
    setLocalReminderTime(dailyReminderTime || "21:00")
  }, [dailyReminderTime])

  useEffect(() => {
    setLocalReminderEnabled(reminderEnabled || false)
  }, [reminderEnabled])

  const handleToggle = (key) => {
    const newSettings = { ...localSettings, [key]: !localSettings[key] }
    setLocalSettings(newSettings)
    onSettingChange(key, newSettings[key])
  }

  const handleMoodStyle = (style) => {
    onMoodStyleChange(style)
    showSuccessNotification(`Mood style changed to ${STYLE_NAMES[style]}`)
  }

  const handleStartOfWeekChange = (value) => {
    if (onStartOfWeekChange) {
      onStartOfWeekChange(value)
      showSuccessNotification(`Week now starts on ${value.charAt(0).toUpperCase() + value.slice(1)}`)
    }
  }

  const showSuccessNotification = (message) => {
    setSuccessMessage(message)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      alert("This browser does not support notifications")
      return false
    }

    if (Notification.permission === "granted") {
      return true
    }

    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission()
      setNotificationPermission(permission)
      return permission === "granted"
    }

    alert("Please enable notifications in your browser settings to use reminders")
    return false
  }

  const handleReminderTimeChange = async (time) => {
    setLocalReminderTime(time)
    if (onDailyReminderTimeChange) {
      onDailyReminderTimeChange(time)
    }

    // If reminder is enabled, request permission if needed
    if (localReminderEnabled) {
      await requestNotificationPermission()
    }

    showSuccessNotification(`Daily reminder set for ${formatTime(time)}`)
  }

  const handleReminderToggle = async () => {
    const newEnabled = !localReminderEnabled

    // If enabling, request permission first
    if (newEnabled) {
      const hasPermission = await requestNotificationPermission()
      if (!hasPermission) {
        return
      }
    }

    setLocalReminderEnabled(newEnabled)
    if (onReminderEnabledChange) {
      onReminderEnabledChange(newEnabled)
    }

    showSuccessNotification(
      newEnabled
        ? `Daily reminder enabled for ${formatTime(localReminderTime)}`
        : "Daily reminder disabled"
    )
  }

  const formatTime = (time24) => {
    const [hours, minutes] = time24.split(':')
    const hour = parseInt(hours, 10)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const hour12 = hour % 12 || 12
    return `${hour12}:${minutes} ${ampm}`
  }

  return (
    <div className="space-y-6">
      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
            <Check className="w-6 h-6" />
            <span className="font-semibold">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Mood Style Preference Section */}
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
              onClick={() => handleMoodStyle(style)}
              className={`flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-300 relative ${
                selectedMoodStyle === style
                  ? "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg scale-105 ring-4 ring-sky-200"
                  : "bg-sky-50 text-gray-700 hover:bg-sky-100 hover:shadow-md hover:scale-105"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                  selectedMoodStyle === style ? "bg-white/20" : "bg-white"
                }`}
              >
                {style === "regular" && "😊"}
                {style === "ghost" && "👻"}
                {style === "square" && "⬜"}
                {style === "penguin" && "🐧"}
                {style === "rabbit" && "🐰"}
                {style === "only_eyes" && "👀"}
                {style === "heart" && "❤️"}
              </div>
              <span
                className={`text-sm font-semibold ${
                  selectedMoodStyle === style ? "text-white" : "text-gray-700"
                }`}
              >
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
            <span>
              Your selected mood style will be applied to all mood selections throughout the diary
            </span>
          </p>
        </div>
      </div>

      {/* Daily Reminder Section */}
      {onDailyReminderTimeChange && onReminderEnabledChange && (
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-white" />
            </div>
            Daily Diary Reminder
          </h3>

          <p className="text-gray-600 mb-6">Get a daily reminder to write in your diary</p>

          {/* Notification Permission Warning */}
          {notificationPermission !== "granted" && localReminderEnabled && (
            <div className="mb-6 p-4 bg-amber-50 border-2 border-amber-200 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-900 mb-1">
                  Notifications Not Enabled
                </p>
                <p className="text-sm text-amber-700">
                  {notificationPermission === "denied"
                    ? "You have blocked notifications. Please enable them in your browser settings."
                    : "Please allow notifications when prompted."}
                </p>
              </div>
            </div>
          )}

          {/* Reminder Card */}
          <div className={`p-6 rounded-xl border-2 transition-all duration-300 ${
            localReminderEnabled
              ? "bg-gradient-to-r from-sky-50 to-blue-50 border-sky-300"
              : "bg-gray-50 border-gray-200"
          }`}>

            {/* Time Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Reminder Time
              </label>
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-sky-600" />
                  <input
                    type="time"
                    value={localReminderTime}
                    onChange={(e) => handleReminderTimeChange(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-sky-200 focus:border-sky-500 focus:outline-none transition-all duration-300 text-lg font-semibold"
                  />
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {formatTime(localReminderTime)}
                </div>
              </div>
            </div>

            {/* Enable/Disable Toggle */}
            <div className="flex items-center justify-between p-4 bg-white rounded-xl border-2 border-sky-200">
              <div className="flex items-center gap-3">
                <Bell className={`w-6 h-6 ${localReminderEnabled ? 'text-sky-600' : 'text-gray-400'}`} />
                <div>
                  <p className="font-semibold text-gray-900">
                    {localReminderEnabled ? "Reminder Active" : "Reminder Inactive"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {localReminderEnabled
                      ? `You'll get a notification at ${formatTime(localReminderTime)} every day`
                      : "Enable to receive daily reminders"}
                  </p>
                </div>
              </div>
              <button
                onClick={handleReminderToggle}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                  localReminderEnabled
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:shadow-lg"
                    : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                }`}
              >
                {localReminderEnabled ? "Enabled" : "Disabled"}
              </button>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-6 p-4 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl border border-sky-200">
            <p className="text-sm text-gray-700 flex items-start gap-2">
              <Bell className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
              <span>
                You'll receive a browser notification every day at your selected time to remind you to write in your diary. Make sure notifications are enabled in your browser settings.
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Start of Week Section */}
      {onStartOfWeekChange && (
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            Week Start Preference
          </h3>

          <p className="text-gray-600 mb-6">Choose which day your week starts on</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {WEEK_START_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleStartOfWeekChange(option.value)}
                className={`p-6 rounded-xl transition-all duration-300 relative ${
                  startOfWeek === option.value
                    ? "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg scale-105 ring-4 ring-sky-200"
                    : "bg-sky-50 text-gray-700 hover:bg-sky-100 hover:shadow-md hover:scale-105"
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <Calendar className={`w-8 h-8 ${startOfWeek === option.value ? "text-white" : "text-sky-600"}`} />
                  <span className={`text-lg font-bold ${startOfWeek === option.value ? "text-white" : "text-gray-900"}`}>
                    {option.label}
                  </span>
                </div>
                {startOfWeek === option.value && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-sky-600" />
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl border border-sky-200">
            <p className="text-sm text-gray-700 flex items-start gap-2">
              <Calendar className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
              <span>
                This setting affects calendar views, weekly statistics, and streak calculations throughout the app
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default SettingsTab