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
