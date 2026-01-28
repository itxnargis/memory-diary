// src/components/mood/SettingsTab.jsx
import { useState, useEffect } from "react"
import {
  User,
  Sparkles,
  Bell,
  Calendar,
  Lock,
  Activity,
  Download,
  Trash2,
  Check,
} from "lucide-react"
import { STYLES, STYLE_NAMES } from "./constants"

const SettingsTab = ({ settings, onSettingChange, selectedMoodStyle, onMoodStyleChange }) => {
  const [localSettings, setLocalSettings] = useState(settings)

  useEffect(() => {
    setLocalSettings(settings)
  }, [settings])

  const handleToggle = (key) => {
    const newSettings = { ...localSettings, [key]: !localSettings[key] }
    setLocalSettings(newSettings)
    onSettingChange(key, newSettings[key])
  }

  const handleMoodStyle = (style) => {
    onMoodStyleChange(style)
  }

  return (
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

      {/* Notification Settings */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Bell className="w-5 h-5 text-white" />
          </div>
          Notifications
        </h3>

        <div className="space-y-4">
          <ToggleSetting
            icon={Bell}
            title="Push Notifications"
            description="Receive app notifications"
            value={localSettings.notifications}
            onChange={() => handleToggle("notifications")}
          />
          <ToggleSetting
            icon={Calendar}
            title="Daily Reminder"
            description="Get reminded to log your mood"
            value={localSettings.dailyReminder}
            onChange={() => handleToggle("dailyReminder")}
          />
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
          <ToggleSetting
            icon={Lock}
            title="Private Mode"
            description="Hide sensitive information"
            value={localSettings.privateMode}
            onChange={() => handleToggle("privateMode")}
          />
          <ToggleSetting
            icon={Activity}
            title="Share Analytics"
            description="Allow anonymous data sharing"
            value={localSettings.shareAnalytics}
            onChange={() => handleToggle("shareAnalytics")}
          />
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
          <ActionButton
            icon={Download}
            title="Export Data"
            description="Download all your mood entries"
            actionText="Download"
            onClick={() => console.log("Export data")}
            variant="primary"
          />
          <ActionButton
            icon={Trash2}
            title="Clear All Data"
            description="Permanently delete all entries"
            actionText="Delete"
            onClick={() => console.log("Clear data")}
            variant="danger"
          />
        </div>
      </div>

      {/* App Information */}
      <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-8 border border-sky-200">
        <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
          <Activity className="w-6 h-6 text-sky-600" />
          App Information
        </h3>
        <div className="space-y-3 text-gray-700">
          <InfoRow label="Version" value="1.0.0" />
          <InfoRow label="Last Updated" value="January 27, 2026" />
          <InfoRow label="Privacy Policy" value="View" isLink />
          <InfoRow label="Terms of Service" value="View" isLink />
        </div>
      </div>
    </div>
  )
}

// Sub-components for SettingsTab
const ToggleSetting = ({ icon: Icon, title, description, value, onChange }) => (
  <div className="flex items-center justify-between p-5 bg-sky-50 rounded-xl">
    <div className="flex items-center gap-4">
      <Icon className="w-6 h-6 text-sky-600" />
      <div>
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
    <button
      onClick={onChange}
      className={`w-14 h-8 rounded-full transition-all duration-300 relative ${
        value ? "bg-sky-600" : "bg-gray-300"
      }`}
    >
      <div
        className={`w-6 h-6 bg-white rounded-full shadow-md absolute top-1 transition-transform duration-300 ${
          value ? "translate-x-7" : "translate-x-1"
        }`}
      ></div>
    </button>
  </div>
)

const ActionButton = ({ icon: Icon, title, description, actionText, onClick, variant = "primary" }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between p-5 rounded-xl transition-colors ${
      variant === "danger"
        ? "bg-red-50 hover:bg-red-100"
        : "bg-sky-50 hover:bg-sky-100"
    }`}
  >
    <div className="flex items-center gap-4">
      <Icon className={`w-6 h-6 ${variant === "danger" ? "text-red-600" : "text-sky-600"}`} />
      <div className="text-left">
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
    <span className={`font-medium ${variant === "danger" ? "text-red-600" : "text-sky-600"}`}>
      {actionText}
    </span>
  </button>
)

const InfoRow = ({ label, value, isLink = false }) => (
  <div className="flex justify-between">
    <span className="font-medium">{label}</span>
    {isLink ? (
      <button className="text-sky-600 font-medium hover:underline">{value}</button>
    ) : (
      <span className="text-gray-600">{value}</span>
    )}
  </div>
)

export default SettingsTab