import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

class SecureApiService {
  constructor() {
    this.baseURL = API_BASE_URL
    this.setupInterceptors()
  }

  setupInterceptors() {
    axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("accessToken")
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      },
    )

    axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            const refreshToken = localStorage.getItem("refreshToken")
            if (refreshToken) {
              const response = await this.refreshToken(refreshToken)
              localStorage.setItem("accessToken", response.accessToken)
              localStorage.setItem("refreshToken", response.refreshToken)

              originalRequest.headers.Authorization = `Bearer ${response.accessToken}`
              return axios(originalRequest)
            }
          } catch (refreshError) {
            this.logout()
            window.location.href = "/login"
          }
        }

        return Promise.reject(error)
      },
    )
  }

  getAuthHeaders() {
    const token = localStorage.getItem("accessToken")
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`

    const defaultHeaders = this.getAuthHeaders()

    if (options.body instanceof FormData) {
      delete defaultHeaders["Content-Type"]
    }

    const config = {
      method: options.method || "GET",
      headers: {
        ...defaultHeaders,
        ...(options.headers || {}),
      },
      body: options.body,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || data.message || "Something went wrong")
      }

      return data
    } catch (error) {
      console.error("API request failed:", error)
      throw error
    }
  }

  async login(email, password) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  async register(userData) {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    })
  }

  async refreshToken(refreshToken) {
    return this.request("/auth/refresh", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    })
  }

  async getProfile() {
    return this.request("/auth/me")
  }

  async logout() {
    try {
      await this.request("/auth/logout", { method: "POST" })
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      localStorage.removeItem("accessToken")
      localStorage.removeItem("refreshToken")
      localStorage.removeItem("user")
    }
  }

  async getUserTheme() {
    try {
      const response = await this.request("/auth/theme")
      return response.theme
    } catch (error) {
      console.error("Error loading user theme:", error)
      return null
    }
  }

  async saveUserTheme(theme) {
    try {
      const response = await this.request("/auth/theme", {
        method: "POST",
        body: JSON.stringify({ theme }),
      })
      return response
    } catch (error) {
      console.error("Error saving user theme:", error)
      throw error
    }
  }

  async getEntries(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request(`/entries${queryString ? `?${queryString}` : ""}`)
  }

  async getDeletedEntries(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request(`/entries/deleted${queryString ? `?${queryString}` : ""}`)
  }

  async getEntryByDate(date) {
    return this.request(`/entries/date/${date}`)
  }

  async createEntry(entryData) {
    return this.request("/entries", {
      method: "POST",
      body: JSON.stringify(entryData),
    })
  }

  async updateEntry(id, entryData) {
    return this.request(`/entries/${id}`, {
      method: "PUT",
      body: JSON.stringify(entryData),
    })
  }

  async deleteEntry(id) {
    return this.request(`/entries/${id}`, {
      method: "DELETE",
    })
  }

  async restoreEntry(id) {
    return this.request(`/entries/${id}/restore`, {
      method: "POST",
    })
  }

  async getBackupStatus() {
    return this.request("/entries/backup/status")
  }

  async uploadImage(file) {
    const formData = new FormData()
    formData.append("image", file)

    return this.request("/upload/image", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    })
  }

  async uploadAudio(file) {
    const formData = new FormData()
    formData.append("audio", file)

    return this.request("/upload/audio", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    })
  }

  async getCalendarEntries() {
    const token = localStorage.getItem("accessToken")
    const res = await axios.get(`${this.baseURL}/calendar`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    return res.data
  }

  async saveCalendarEntry(entryData) {
    try {
      const response = await axios.post(`${this.baseURL}/calendar`, entryData, {
        headers: this.getAuthHeaders(),
      })
      return response.data
    } catch (error) {
      console.error("Failed to save calendar entry:", error)
      throw error
    }
  }

  async deleteCalendarEntry(entryId) {
    try {
      const response = await axios.delete(`${this.baseURL}/calendar/${entryId}`, {
        headers: this.getAuthHeaders(),
      })
      return response.data
    } catch (error) {
      console.error("Failed to delete calendar entry:", error)
      throw error
    }
  }
}

export default new SecureApiService()
