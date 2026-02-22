import { useState, useEffect } from "react";
import {
  Sparkles,
  Bell,
  Calendar,
  Check,
  Clock,
  AlertCircle,
} from "lucide-react";
import { STYLES, STYLE_NAMES } from "./constants";

const STYLE_EMOJI = {
  regular: "😊",
  ghost: "👻",
  square: "⬜",
  penguin: "🐧",
  rabbit: "🐰",
  only_eyes: "👀",
  heart: "❤️",
};

const WEEK_START_OPTIONS = [
  { value: "sunday", label: "Sunday" },
  { value: "monday", label: "Monday" },
];

const Section = ({ icon: Icon, title, subtitle, children }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid rgba(14,165,233,0.14)",
      borderRadius: 20,
      padding: "28px 28px 24px",
      boxShadow: "0 1px 4px rgba(12,42,62,0.05)",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 6,
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          flexShrink: 0,
          background: "linear-gradient(135deg,#38bdf8,#0369a1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(3,105,161,0.22)",
        }}
      >
        <Icon size={16} color="#fff" />
      </div>
      <div>
        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: "#0c2a3e",
            letterSpacing: "-0.2px",
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 12, color: "#4a7fa0", marginTop: 1 }}>
          {subtitle}
        </div>
      </div>
    </div>
    <div
      style={{
        height: 1,
        background: "rgba(14,165,233,0.10)",
        margin: "16px 0",
      }}
    />
    {children}
  </div>
);

const Hint = ({ icon: Icon, text }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      gap: 8,
      marginTop: 16,
      padding: "10px 14px",
      borderRadius: 10,
      background: "rgba(240,249,255,0.8)",
      border: "1px solid rgba(14,165,233,0.12)",
    }}
  >
    <Icon size={14} color="#0ea5e9" style={{ flexShrink: 0, marginTop: 1 }} />
    <span style={{ fontSize: 12, color: "#1e4a6a", lineHeight: 1.5 }}>
      {text}
    </span>
  </div>
);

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
  onStartOfWeekChange,
}) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [localReminderTime, setLocalReminderTime] = useState(
    dailyReminderTime || "21:00",
  );
  const [localReminderEnabled, setLocalReminderEnabled] = useState(
    reminderEnabled || false,
  );
  const [notificationPermission, setNotificationPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "default",
  );
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);
  useEffect(() => {
    setLocalReminderTime(dailyReminderTime || "21:00");
  }, [dailyReminderTime]);
  useEffect(() => {
    setLocalReminderEnabled(reminderEnabled || false);
  }, [reminderEnabled]);

  const handleToggle = (key) => {
    const newSettings = { ...localSettings, [key]: !localSettings[key] };
    setLocalSettings(newSettings);
    onSettingChange(key, newSettings[key]);
  };

  const handleMoodStyle = (style) => {
    onMoodStyleChange(style);
    showSuccessNotification(`Mood style changed to ${STYLE_NAMES[style]}`);
  };

  const handleStartOfWeekChange = (value) => {
    if (onStartOfWeekChange) {
      onStartOfWeekChange(value);
      showSuccessNotification(
        `Week now starts on ${value.charAt(0).toUpperCase() + value.slice(1)}`,
      );
    }
  };

  const showSuccessNotification = (message) => {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      alert("This browser does not support notifications");
      return false;
    }
    if (Notification.permission === "granted") return true;
    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      return permission === "granted";
    }
    alert(
      "Please enable notifications in your browser settings to use reminders",
    );
    return false;
  };

  const handleReminderTimeChange = async (time) => {
    setLocalReminderTime(time);
    if (onDailyReminderTimeChange) onDailyReminderTimeChange(time);
    if (localReminderEnabled) await requestNotificationPermission();
    showSuccessNotification(`Daily reminder set for ${formatTime(time)}`);
  };

  const handleReminderToggle = async () => {
    const newEnabled = !localReminderEnabled;
    if (newEnabled) {
      const hasPermission = await requestNotificationPermission();
      if (!hasPermission) return;
    }
    setLocalReminderEnabled(newEnabled);
    if (onReminderEnabledChange) onReminderEnabledChange(newEnabled);
    showSuccessNotification(
      newEnabled
        ? `Daily reminder enabled for ${formatTime(localReminderTime)}`
        : "Daily reminder disabled",
    );
  };

  const formatTime = (time24) => {
    const [hours, minutes] = time24.split(":");
    const hour = parseInt(hours, 10);
    return `${hour % 12 || 12}:${minutes} ${hour >= 12 ? "PM" : "AM"}`;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {showSuccess && (
        <div
          style={{
            position: "fixed",
            top: 16,
            right: 16,
            zIndex: 999,
            background: "linear-gradient(135deg,#0ea5e9,#0369a1)",
            color: "#fff",
            padding: "12px 18px",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            gap: 8,
            boxShadow: "0 8px 24px rgba(3,105,161,0.30)",
            fontSize: 13,
            fontWeight: 600,
            animation: "st-in .2s ease",
          }}
        >
          <style>{`@keyframes st-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}`}</style>
          <Check size={15} />
          {successMessage}
        </div>
      )}

      <Section
        icon={Sparkles}
        title="Mood Style"
        subtitle="Choose how your mood stickers appear"
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(88px,1fr))",
            gap: 8,
          }}
        >
          {STYLES.map((style) => {
            const active = selectedMoodStyle === style;
            return (
              <button
                key={style}
                onClick={() => handleMoodStyle(style)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  padding: "14px 8px",
                  borderRadius: 12,
                  cursor: "pointer",
                  border: active
                    ? "1.5px solid #0ea5e9"
                    : "1.5px solid rgba(14,165,233,0.14)",
                  background: active ? "rgba(14,165,233,0.08)" : "#fafcff",
                  position: "relative",
                  transition: "all 150ms ease",
                  transform: active ? "translateY(-1px)" : "none",
                  boxShadow: active
                    ? "0 4px 12px rgba(3,105,161,0.14)"
                    : "none",
                }}
              >
                <span style={{ fontSize: 26, lineHeight: 1 }}>
                  {STYLE_EMOJI[style]}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: active ? "#0369a1" : "#4a7fa0",
                    letterSpacing: "0.1px",
                  }}
                >
                  {STYLE_NAMES[style]}
                </span>
                {active && (
                  <div
                    style={{
                      position: "absolute",
                      top: 6,
                      right: 6,
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: "#0ea5e9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Check size={9} color="#fff" strokeWidth={3} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <Hint
          icon={Sparkles}
          text="Your selected mood style will be applied to all mood selections throughout the diary."
        />
      </Section>

      {onDailyReminderTimeChange && onReminderEnabledChange && (
        <Section
          icon={Bell}
          title="Daily Reminder"
          subtitle="Get a daily nudge to write in your diary"
        >
          {notificationPermission !== "granted" && localReminderEnabled && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                padding: "12px 14px",
                borderRadius: 10,
                marginBottom: 14,
                background: "rgba(251,191,36,0.08)",
                border: "1px solid rgba(251,191,36,0.30)",
              }}
            >
              <AlertCircle
                size={15}
                color="#d97706"
                style={{ flexShrink: 0, marginTop: 1 }}
              />
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#92400e",
                    marginBottom: 2,
                  }}
                >
                  Notifications not enabled
                </div>
                <div style={{ fontSize: 12, color: "#b45309" }}>
                  {notificationPermission === "denied"
                    ? "You've blocked notifications. Enable them in browser settings."
                    : "Please allow notifications when prompted."}
                </div>
              </div>
            </div>
          )}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <div style={{ flex: 1, position: "relative" }}>
              <Clock
                size={15}
                color="#0ea5e9"
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                }}
              />
              <input
                type="time"
                value={localReminderTime}
                onChange={(e) => handleReminderTimeChange(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 36px",
                  border: "1.5px solid rgba(14,165,233,0.20)",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#0c2a3e",
                  background: "#f8fcff",
                  outline: "none",
                  cursor: "pointer",
                }}
              />
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#0369a1",
                flexShrink: 0,
                minWidth: 72,
                textAlign: "right",
              }}
            >
              {formatTime(localReminderTime)}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 16px",
              borderRadius: 12,
              background: localReminderEnabled
                ? "rgba(14,165,233,0.06)"
                : "#f8f9fa",
              border: `1.5px solid ${localReminderEnabled ? "rgba(14,165,233,0.20)" : "rgba(0,0,0,0.06)"}`,
              transition: "all 200ms ease",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Bell
                size={16}
                color={localReminderEnabled ? "#0ea5e9" : "#9ca3af"}
              />
              <div>
                <div
                  style={{ fontSize: 13, fontWeight: 600, color: "#0c2a3e" }}
                >
                  {localReminderEnabled
                    ? "Reminder Active"
                    : "Reminder Inactive"}
                </div>
                <div style={{ fontSize: 11, color: "#4a7fa0", marginTop: 1 }}>
                  {localReminderEnabled
                    ? `Notifies you at ${formatTime(localReminderTime)} daily`
                    : "Enable to receive daily reminders"}
                </div>
              </div>
            </div>
            <button
              onClick={handleReminderToggle}
              style={{
                padding: "7px 16px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                border: "none",
                transition: "all 150ms ease",
                background: localReminderEnabled
                  ? "linear-gradient(135deg,#0ea5e9,#0369a1)"
                  : "#e5e7eb",
                color: localReminderEnabled ? "#fff" : "#6b7280",
                boxShadow: localReminderEnabled
                  ? "0 2px 8px rgba(3,105,161,0.25)"
                  : "none",
              }}
            >
              {localReminderEnabled ? "Enabled" : "Disabled"}
            </button>
          </div>

          <Hint
            icon={Bell}
            text="You'll receive a browser notification at your selected time every day. Make sure notifications are enabled."
          />
        </Section>
      )}

      {onStartOfWeekChange && (
        <Section
          icon={Calendar}
          title="Week Start"
          subtitle="Choose which day your week starts on"
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 8,
            }}
          >
            {WEEK_START_OPTIONS.map((opt) => {
              const active = startOfWeek === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleStartOfWeekChange(opt.value)}
                  style={{
                    padding: "16px 8px",
                    borderRadius: 12,
                    cursor: "pointer",
                    border: active
                      ? "1.5px solid #0ea5e9"
                      : "1.5px solid rgba(14,165,233,0.14)",
                    background: active ? "rgba(14,165,233,0.08)" : "#fafcff",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    position: "relative",
                    transition: "all 150ms ease",
                    transform: active ? "translateY(-1px)" : "none",
                    boxShadow: active
                      ? "0 4px 12px rgba(3,105,161,0.14)"
                      : "none",
                  }}
                >
                  <Calendar size={18} color={active ? "#0369a1" : "#38bdf8"} />
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: active ? "#0369a1" : "#0c2a3e",
                    }}
                  >
                    {opt.label}
                  </span>
                  {active && (
                    <div
                      style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        background: "#0ea5e9",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Check size={9} color="#fff" strokeWidth={3} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <Hint
            icon={Calendar}
            text="Affects calendar views, weekly statistics, and streak calculations throughout the app."
          />
        </Section>
      )}
    </div>
  );
};

export default SettingsTab;
