"use client"

import { useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "./context/AuthContext"
import Login from "./components/Login"
import Register from "./components/Register"
import DiaryPage from "./pages/DiaryPage"
import AddEntryPage from "./pages/AddEntryPage"
import MemoryDiary from "./pages/MemoryDiary"
import ThemeSelector from "./pages/ThemeSelector"
import Calendar from "./pages/Calender"

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto"></div>
          </div>
          <p className="text-gray-700 text-xl font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  return isAuthenticated() ? children : <Navigate to="/login" replace />
}

// Auth Wrapper Component
const AuthWrapper = () => {
  const [showRegister, setShowRegister] = useState(false)
  const { login, isAuthenticated } = useAuth()

  if (isAuthenticated()) {
    return <Navigate to="/diary" replace />
  }

  const handleLogin = (user, token) => {
    login(user, token)
  }

  const handleRegister = (user, token) => {
    login(user, token)
  }

  return showRegister ? (
    <Register onRegister={handleRegister} onSwitchToLogin={() => setShowRegister(false)} />
  ) : (
    <Login onLogin={handleLogin} onSwitchToRegister={() => setShowRegister(true)} />
  )
}

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Routes>
          <Route path="/login" element={<AuthWrapper />} />
          <Route path="/register" element={<AuthWrapper />} />
          <Route path="/" element={<MemoryDiary />} />
            <Route path="/theme-selector" element={<ThemeSelector />} />
            <Route path="/calendar" element={<Calendar />} />
          <Route
            path="/diary"
            element={
              <ProtectedRoute>
                <DiaryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-entry"
            element={
              <ProtectedRoute>
                <AddEntryPage />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/diary" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App
