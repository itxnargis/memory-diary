// Enhanced API service with theme persistence and calendar functionality
const apiService = {
  async getEntries() {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock diary entries
    return {
      entries: [
        {
          _id: "1",
          title: "A Beautiful Morning",
          content:
            "Today started with the most gorgeous sunrise I've seen in months. The sky was painted in shades of pink and orange, and I couldn't help but feel grateful for this moment of peace. I made myself a cup of coffee and sat by the window, just watching the world wake up. There's something magical about these quiet morning hours when everything feels possible.",
          date: "2024-01-15T10:30:00Z",
          mood: {
            name: "Peaceful",
            color: "#10b981",
          },
        },
        {
          _id: "2",
          title: "Challenging Day at Work",
          content:
            "Work was particularly stressful today. The project deadline is approaching fast and there are still so many things to figure out. I felt overwhelmed for most of the afternoon, but I managed to push through and make some progress. Sometimes I wonder if I'm cut out for this, but then I remember how far I've come. Tomorrow is a new day, and I'll tackle it with fresh energy.",
          date: "2024-01-14T18:45:00Z",
          mood: {
            name: "Stressed",
            color: "#f59e0b",
          },
        },
        {
          _id: "3",
          title: "Weekend Adventures",
          content:
            "Spent the day hiking with friends at the local trail. The weather was perfect - not too hot, not too cold, with a gentle breeze that made the whole experience delightful. We discovered a hidden waterfall that none of us knew existed! We sat there for an hour, just talking and laughing. These are the moments that remind me what life is really about - connection, nature, and simple joys.",
          date: "2024-01-13T16:20:00Z",
          mood: {
            name: "Joyful",
            color: "#8b5cf6",
          },
        },
      ],
    }
  },

  async getUserTheme() {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Try to get from localStorage as mock backend
    try {
      const savedTheme = localStorage.getItem("userTheme")
      if (savedTheme) {
        return JSON.parse(savedTheme)
      }
    } catch (error) {
      console.error("Error loading user theme:", error)
    }

    return null
  },

  async saveUserTheme(theme) {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Save to localStorage as mock backend
    try {
      localStorage.setItem("userTheme", JSON.stringify(theme))
      return { success: true, theme }
    } catch (error) {
      console.error("Error saving user theme:", error)
      throw new Error("Failed to save theme")
    }
  },

  async getCalendarEntries() {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Get from localStorage as mock backend
    try {
      const savedEntries = localStorage.getItem("calendarEntries")
      if (savedEntries) {
        return { entries: JSON.parse(savedEntries) }
      }
    } catch (error) {
      console.error("Error loading calendar entries:", error)
    }

    return { entries: {} }
  },

  async saveCalendarEntry(entry) {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    try {
      // Get existing entries
      const existingEntries = localStorage.getItem("calendarEntries")
      const entries = existingEntries ? JSON.parse(existingEntries) : {}

      // Add new entry with unique ID
      const entryWithId = { ...entry, id: Date.now() }
      const dateKey = new Date(entry.date).toDateString()

      if (!entries[dateKey]) {
        entries[dateKey] = []
      }
      entries[dateKey].push(entryWithId)

      // Save back to localStorage
      localStorage.setItem("calendarEntries", JSON.stringify(entries))

      return entryWithId
    } catch (error) {
      console.error("Error saving calendar entry:", error)
      throw new Error("Failed to save calendar entry")
    }
  },

  async deleteCalendarEntry(entryId) {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    try {
      const existingEntries = localStorage.getItem("calendarEntries")
      if (!existingEntries) return { success: true }

      const entries = JSON.parse(existingEntries)

      // Find and remove entry
      for (const dateKey in entries) {
        entries[dateKey] = entries[dateKey].filter((entry) => entry.id !== entryId)
        if (entries[dateKey].length === 0) {
          delete entries[dateKey]
        }
      }

      localStorage.setItem("calendarEntries", JSON.stringify(entries))
      return { success: true }
    } catch (error) {
      console.error("Error deleting calendar entry:", error)
      throw new Error("Failed to delete calendar entry")
    }
  },

  async uploadImage(file) {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Create a mock URL for the uploaded image
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        resolve({
          url: e.target.result,
          filename: file.name,
          size: file.size,
        })
      }
      reader.onerror = () => reject(new Error("Failed to upload image"))
      reader.readAsDataURL(file)
    })
  },

  async createEntry(entryData) {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    try {
      // Get existing entries
      const existingEntries = localStorage.getItem("diaryEntries")
      const entries = existingEntries ? JSON.parse(existingEntries) : []

      // Add new entry with unique ID
      const newEntry = {
        ...entryData,
        _id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      entries.unshift(newEntry) // Add to beginning

      // Save back to localStorage
      localStorage.setItem("diaryEntries", JSON.stringify(entries))

      return newEntry
    } catch (error) {
      console.error("Error creating entry:", error)
      throw new Error("Failed to create entry")
    }
  },
}

export default apiService
