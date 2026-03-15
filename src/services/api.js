import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5001/api";

class SecureApiService {
  constructor() {
    this.baseURL = API_BASE_URL;

    this.api = axios.create({
      baseURL: this.baseURL,
      withCredentials: true,
      timeout: 10000,
    });

    this.setupInterceptors();
  }

  getAccessToken() {
    return localStorage.getItem("accessToken");
  }

  setAccessToken(token) {
    if (token) {
      localStorage.setItem("accessToken", token);
    } else {
      localStorage.removeItem("accessToken");
    }
  }

  setupInterceptors() {
    this.api.interceptors.request.use(
      (config) => {
        const token = this.getAccessToken();
        if (token) {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (
          error.code === "ECONNABORTED" &&
          (originalRequest.url.includes("/login") ||
            originalRequest.url.includes("/register"))
        ) {
          return Promise.reject({
            message: "Request timeout. Please try again.",
            code: "TIMEOUT",
          });
        }

        if (originalRequest?._retry) {
          this.setAccessToken(null);
          localStorage.removeItem("user");
          window.location.href = "/login";
          return Promise.reject(error);
        }

        if (
          error.response?.status === 401 &&
          error.response?.data?.code === "TOKEN_EXPIRED" &&
          !originalRequest?._retry
        ) {
          originalRequest._retry = true;

          try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3000);

            const { data } = await this.api.post(
              "/auth/refresh",
              {},
              {
                signal: controller.signal,
              },
            );

            clearTimeout(timeoutId);

            if (data?.accessToken) {
              this.setAccessToken(data.accessToken);
              originalRequest.headers = originalRequest.headers || {};
              originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
              return this.api(originalRequest);
            }
          } catch (refreshError) {
            console.error("Token refresh failed:", refreshError);
            this.setAccessToken(null);
            localStorage.removeItem("user");
            window.location.href = "/login";
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      },
    );
  }

  async request(method, url, { headers, params, data } = {}) {
    try {
      const response = await this.api.request({
        method,
        url,
        headers,
        params,
        data,
      });
      return response.data;
    } catch (error) {
      if (error.code === "ECONNABORTED") {
        const normalizedError = new Error("Request timeout. Please try again.");
        normalizedError.code = "TIMEOUT";
        throw normalizedError;
      }

      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      const normalizedError = new Error(message);
      normalizedError.response = error?.response;
      normalizedError.code = error?.response?.data?.code || error?.code;
      throw normalizedError;
    }
  }

  async login(email, password) {
    const data = await this.request("POST", "/auth/login", {
      data: { email, password },
    });
    this.setAccessToken(data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.user));
    return data;
  }

  async googleLogin(googleToken) {
    const data = await this.request("POST", "/auth/google", {
      data: { googleToken },
    });

    this.setAccessToken(data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.user));

    return data;
  }

  async register(userData) {
    const data = await this.request("POST", "/auth/register", {
      data: userData,
    });
    this.setAccessToken(data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.user));
    return data;
  }

  async refreshToken() {
    const data = await this.request("POST", "/auth/refresh");
    this.setAccessToken(data.accessToken);
    return data;
  }

  async forgotPassword(email) {
    return this.request("POST", "/auth/forgot-password", { data: { email } });
  }

  async resetPassword(token, password) {
    return this.request("POST", "/auth/reset-password", {
      data: { token, password },
    });
  }

  async verifyEmail(token) {
    return this.request("POST", "/auth/verify-email", { data: { token } });
  }

  async getProfile() {
    return this.request("GET", "/auth/me");
  }

  async logout() {
    try {
      await this.request("POST", "/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      this.setAccessToken(null);
      localStorage.removeItem("user");
    }
  }

  async getEntries(params = {}) {
    return this.request("GET", "/entries", { params });
  }

  async createEntry(entryData) {
    return this.request("POST", "/entries", { data: entryData });
  }

  async updateEntry(id, entryData) {
    return this.request("PUT", `/entries/${id}`, { data: entryData });
  }

  async deleteEntry(id) {
    return this.request("DELETE", `/entries/${id}`);
  }

  async uploadImage(file) {
    const formData = new FormData();
    formData.append("image", file);
    return this.request("POST", "/upload/image", {
      data: formData,
      headers: { "Content-Type": "multipart/form-data" },
    });
  }

  async getUserTheme() {
    try {
      const response = await this.request("GET", "/auth/theme");
      return response.theme;
    } catch (error) {
      console.error("Error loading user theme:", error);
      return null;
    }
  }

  async saveUserTheme(theme) {
    try {
      return await this.request("POST", "/auth/theme", { data: { theme } });
    } catch (error) {
      console.error("Error saving user theme:", error);
      throw error;
    }
  }

  async getCalendarEntries(params = {}) {
    return this.request("GET", "/calendar/entries", { params });
  }

  async saveCalendarEntry(entryData) {
    return this.request("POST", "/calendar/entries", { data: entryData });
  }

  async updateCalendarEntry(id, entryData) {
    return this.request("PUT", `/calendar/entries/${id}`, { data: entryData });
  }

  async deleteCalendarEntry(id) {
    return this.request("DELETE", `/calendar/entries/${id}`);
  }

  async getEntriesByType(type, limit = 50) {
    return this.request("GET", `/calendar/entries/type/${type}`, {
      params: { limit },
    });
  }

  async getUpcomingEntries(days = 7) {
    return this.request("GET", "/calendar/upcoming", { params: { days } });
  }

  async toggleEntryCompletion(id) {
    return this.request("PATCH", `/calendar/entries/${id}/toggle`);
  }

  // async getMoodAnalysis(period, userId) {
  //   const params = userId ? { userId } : {}
  //   return this.request("GET", `/mood-analysis/${period}`, { params })
  // }

  // async generateMoodRecap(period) {
  //   return this.request("POST", `/mood-analysis/recap/${period}`)
  // }

  // async getMoodSummary() {
  //   return this.request("GET", "/mood-analysis/summary")
  // }

  async getMoodStatistics(period = "month") {
    try {
      console.log("Fetching mood statistics for period:", period);
      const response = await this.request(
        "GET",
        `/mood/statistics?period=${period}`,
      );
      console.log("Mood statistics response:", response);
      return response;
    } catch (error) {
      console.error("API Error - getMoodStatistics:", error);
      throw error;
    }
  }

  async getServerHealth() {
    try {
      return await this.request("GET", "/health");
    } catch (error) {
      console.error("Health check error:", error);
      return { status: "ERROR", features: { aiMoodAnalysis: false } };
    }
  }
}

export default new SecureApiService();
