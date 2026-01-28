// src/components/mood/constants.js
export const STYLES = ["regular", "ghost", "square", "penguin", "rabbit", "only_eyes", "heart"]

export const STYLE_NAMES = {
  regular: "Regular",
  ghost: "Ghost",
  square: "Square",
  penguin: "Penguin",
  rabbit: "Rabbit",
  only_eyes: "Only Eyes",
  heart: "Heart",
}

export const PERIOD_OPTIONS = [
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "year", label: "This Year" },
  { value: "all", label: "All Time" },
]

export const VIEW_OPTIONS = [
  { value: "overview", label: "Overview", icon: "PieChart" },
  { value: "trends", label: "Trends", icon: "TrendingUp" },
  { value: "calendar", label: "Calendar", icon: "Calendar" },
  { value: "themes", label: "Themes", icon: "Palette" },
  { value: "settings", label: "Settings", icon: "Settings" },
]

export const MOOD_ICONS = {
  happy: "😊",
  sad: "😢",
  heart_eyes: "😍",
  shocked: "😲",
  cry: "😭",
  angry: "😠",
}

export const MOOD_COLORS = {
  happy: "#FFE066",
  sad: "#87CEEB",
  heart_eyes: "#FFB3E6",
  shocked: "#FFA07A",
  cry: "#B0E0E6",
  angry: "#FF6B6B",
}