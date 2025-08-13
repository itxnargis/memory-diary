import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api"

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL
  }

  getAuthHeaders() {
    const token = localStorage.getItem("token")
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: this.getAuthHeaders(),
      ...options,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong")
      }

      return data
    } catch (error) {
      console.error("API request failed:", error)
      throw error
    }
  }

async getUserTheme() {
  try {
    const response = await this.request("/auth/theme");
    return response.theme;
  } catch (error) {
    console.error("Error loading user theme:", error);
    return null;
  }
}

async saveUserTheme(theme) {
  try {
    const response = await this.request("/auth/theme", {
      method: "POST",
      body: JSON.stringify({ theme }),
    });
    return response;
  } catch (error) {
    console.error("Error saving user theme:", error);
    throw error;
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

  async getProfile() {
    return this.request("/auth/me")
  }

  async getEntries(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request(`/entries${queryString ? `?${queryString}` : ""}`)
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

  // Upload endpoints
  async uploadImage(file) {
    const formData = new FormData()
    formData.append("image", file)

    return this.request("/upload/image", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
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
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: formData,
    })
  }
  // Calendar endpoints
  async getCalendarEntries() {
    const token = localStorage.getItem("token");
    const res = await axios.get(`${this.baseURL}/calendar`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  }

async saveCalendarEntry(entryData) {
  try {
    const response = await axios.post(`${this.baseURL}/calendar`, entryData, {
      headers: this.getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Failed to save calendar entry:", error);
    throw error;
  }
}

async deleteCalendarEntry(entryId) {
  try {
    const response = await axios.delete(`${this.baseURL}/calendar/${entryId}`, {
      headers: this.getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Failed to delete calendar entry:", error);
    throw error;
  }
}
}

export default new ApiService()
