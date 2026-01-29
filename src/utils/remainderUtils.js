// src/utils/reminderUtils.js

/**
 * Request notification permission from the user
 */
export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    console.warn("This browser does not support notifications")
    return false
  }

  if (Notification.permission === "granted") {
    return true
  }

  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission()
    return permission === "granted"
  }

  return false
}

/**
 * Show a notification
 */
export const showNotification = (title, options = {}) => {
  if (Notification.permission === "granted") {
    return new Notification(title, {
      icon: "/mood-icon.png",
      badge: "/badge-icon.png",
      ...options,
    })
  }
  return null
}

/**
 * Schedule reminders based on reminder settings
 */
export const scheduleReminders = (reminders) => {
  // Clear existing intervals
  if (window.moodReminderIntervals) {
    window.moodReminderIntervals.forEach(interval => clearInterval(interval))
  }
  window.moodReminderIntervals = []

  // Schedule new reminders
  reminders.forEach(reminder => {
    if (reminder.enabled && Notification.permission === "granted") {
      const checkAndNotify = () => {
        const now = new Date()
        const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
        const currentDay = days[now.getDay()]
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

        if (reminder.days.includes(currentDay) && currentTime === reminder.time) {
          showNotification("Mood Tracker Reminder", {
            body: reminder.label,
            tag: `mood-reminder-${reminder.id}`,
            requireInteraction: false,
            silent: false,
          })
        }
      }

      // Check every minute
      const interval = setInterval(checkAndNotify, 60000)
      window.moodReminderIntervals.push(interval)

      // Check immediately
      checkAndNotify()
    }
  })
}

/**
 * Get the day name from a date based on start of week preference
 */
export const getDayName = (date, startOfWeek = "monday") => {
  const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
  return days[date.getDay()]
}

/**
 * Get week start date based on preference
 */
export const getWeekStart = (date, startOfWeek = "monday") => {
  const d = new Date(date)
  const day = d.getDay()

  let diff = 0
  if (startOfWeek === "monday") {
    diff = day === 0 ? -6 : 1 - day
  } else if (startOfWeek === "sunday") {
    diff = -day
  } else if (startOfWeek === "saturday") {
    diff = day === 6 ? 0 : -(day + 1)
  }

  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Format time for display
 */
export const formatTime = (time24) => {
  const [hours, minutes] = time24.split(':')
  const hour = parseInt(hours, 10)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const hour12 = hour % 12 || 12
  return `${hour12}:${minutes} ${ampm}`
}

/**
 * Validate reminder data
 */
export const validateReminder = (reminder) => {
  if (!reminder.time) {
    return { valid: false, error: "Time is required" }
  }

  if (!reminder.days || reminder.days.length === 0) {
    return { valid: false, error: "Please select at least one day" }
  }

  if (!reminder.label || reminder.label.trim() === "") {
    return { valid: false, error: "Label is required" }
  }

  return { valid: true }
}