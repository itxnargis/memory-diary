export const isToday = (date) => {
  const today = new Date()
  return date.toDateString() === today.toDateString()
}

export const isSameDay = (date1, date2) => {
  if (!date1 || !date2) return false
  return date1.toDateString() === date2.toDateString()
}

export const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate()
}

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export function getSlideColors(index) {
  const colors = [
    { bg: "#fef3c7", border: "#f59e0b", shadow: "rgba(245, 158, 11, 0.3)" }, // amber
    { bg: "#fce7f3", border: "#ec4899", shadow: "rgba(236, 72, 153, 0.3)" }, // pink
    { bg: "#dbeafe", border: "#3b82f6", shadow: "rgba(59, 130, 246, 0.3)" }, // blue
    { bg: "#d1fae5", border: "#10b981", shadow: "rgba(16, 185, 129, 0.3)" }, // green
    { bg: "#e0e7ff", border: "#6366f1", shadow: "rgba(99, 102, 241, 0.3)" }, // indigo
    { bg: "#fdf2f8", border: "#f43f5e", shadow: "rgba(244, 63, 94, 0.3)" }, // rose
    { bg: "#f0f9ff", border: "#0ea5e9", shadow: "rgba(14, 165, 233, 0.3)" }, // sky
    { bg: "#ecfdf5", border: "#22c55e", shadow: "rgba(34, 197, 94, 0.3)" }, // lime
  ]
  return colors[index % colors.length]
}
