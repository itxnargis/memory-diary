"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, BookOpen, User, LogOut, Edit3, Trash2 } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"
import BottomNavigation from "../components/BottomNav"

const DiaryPage = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [entries, setEntries] = useState([])
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [expandedEntry, setExpandedEntry] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const defaultBackground = "/themes/theme7.jpg"

  useEffect(() => {
    loadEntries()
    loadTheme()
  }, [])

  const loadEntries = async () => {
    setLoading(true)
    try {
      const response = await apiService.getEntries()
      setEntries(response.entries || [])
    } catch (error) {
      console.error("Failed to load entries:", error)
    }
    setLoading(false)
  }

  const loadTheme = async () => {
    try {
      const userTheme = await apiService.getUserTheme()
      if (userTheme) {
        setSelectedTheme(userTheme)
        localStorage.setItem("selectedTheme", JSON.stringify(userTheme))
        return
      }
    } catch (error) {
      console.error("Failed to load theme from backend:", error)
    }

    try {
      const savedTheme = localStorage.getItem("selectedTheme")
      if (savedTheme) {
        const theme = JSON.parse(savedTheme)
        setSelectedTheme(theme)
      }
    } catch (error) {
      console.error("Error parsing saved theme:", error)
    }
  }

  const handleEntryClick = (entry) => {
    setExpandedEntry(expandedEntry === entry._id ? null : entry._id)
  }

  const handleEditEntry = (entry, e) => {
    e.stopPropagation()
    navigate(`/add-entry?edit=${entry._id}`)
  }

  const handleDeleteEntry = (entry, e) => {
    e.stopPropagation()
    setDeleteConfirm(entry)
  }

  const handleMoodClick = (e) => {
    e.stopPropagation()
    navigate("/mood")
  }

  const confirmDelete = async () => {
    if (!deleteConfirm) return

    try {
      await apiService.deleteEntry(deleteConfirm._id)
      setEntries(entries.filter((entry) => entry._id !== deleteConfirm._id))
      setDeleteConfirm(null)
      alert("Entry deleted successfully!")
    } catch (error) {
      console.error("Failed to delete entry:", error)
      alert("Failed to delete entry. Please try again.")
    }
  }

  const cancelDelete = () => {
    setDeleteConfirm(null)
  }

  const getEntryBackgroundStyle = (entry) => {
    if (!entry.styling?.background) return {}
    const background = entry.styling.background

    if (background.startsWith("/") || background.startsWith("http")) {
      return {
        backgroundImage: `linear-gradient(rgba(255,255,255,0.2), rgba(255,255,255,0.2)), url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }
    }

    if (background.startsWith("bg-")) {
      return {}
    }

    return {}
  }

  const getEntryBackgroundClass = (entry) => {
    if (!entry.styling?.background) return "bg-white/90"
    const background = entry.styling.background

    if (background.startsWith("bg-")) {
      return background + "/90"
    }

    if (background.startsWith("/") || background.startsWith("http")) {
      return "bg-transparent"
    }

    return "bg-white/90"
  }

  const handleBack = () => {
    window.history.back()
  }

  const handleLogout = () => {
    logout()
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const day = date.getDate()
    const month = date.toLocaleDateString("en-US", { month: "long" })
    const year = date.getFullYear()
    const weekday = date.toLocaleDateString("en-US", { weekday: "long" })

    return {
      day,
      month,
      weekday,
      year,
      fullDate: date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    }
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: selectedTheme?.url
            ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url(${selectedTheme.url})`
            : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-amber-200 border-t-amber-500 mx-auto"></div>
            <BookOpen className="w-6 h-6 text-amber-400 absolute top-5 left-1/2 transform -translate-x-1/2" />
          </div>
          <div className="space-y-2">
            <p className="text-white text-xl font-medium">Opening your diary...</p>
            <p className="text-white/80 text-sm">Getting your memories ready</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Simple Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-amber-200/50 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-4xl mx-auto">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3 py-2 bg-amber-100 hover:bg-amber-200 rounded-lg text-amber-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium text-sm">Back</span>
          </button>

          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-amber-700" />
            <h1 className="text-xl font-bold text-amber-900">My Diary</h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-amber-100 rounded-lg text-amber-800">
              <User className="w-4 h-4" />
              <span className="font-medium text-sm">{user.username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-3 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="font-medium text-sm hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="pb-24 px-4 max-w-4xl mx-auto">
        <div className="py-6">
          {entries.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-amber-200 max-w-md mx-auto">
                <div className="text-6xl mb-6">📝</div>
                <h3 className="text-amber-900 text-2xl font-bold mb-4">Your Story Awaits</h3>
                <p className="text-amber-700 text-lg mb-6 leading-relaxed">
                  Every beautiful story begins with a single page. Start writing your first memory today.
                </p>
                <button
                  onClick={() => navigate("/add-entry")}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  ✏️ Write First Entry
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {entries.map((entry, index) => {
                const { day, month, weekday, year, fullDate } = formatDate(entry.date)
                const isExpanded = expandedEntry === entry._id
                const entryBackgroundStyle = getEntryBackgroundStyle(entry)
                const entryBackgroundClass = getEntryBackgroundClass(entry)

                return (
                  <div
                    key={entry._id}
                    className={`${entryBackgroundClass} backdrop-blur-sm rounded-2xl shadow-lg border border-amber-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group`}
                    style={entryBackgroundStyle}
                    onClick={() => handleEntryClick(entry)}
                  >
                    {/* Clean Date Header */}
                    <div className="bg-gradient-to-r from-amber-50/90 to-orange-50/90 px-6 py-4 border-b border-amber-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-2xl font-bold text-amber-900 font-serif">
                             {month} {day}
                          </h2>
                          <p className="text-amber-600 text-sm">{year}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          {entry.mood && (
                            <button
                              onClick={handleMoodClick}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium text-white hover:scale-105 transition-transform cursor-pointer shadow-sm"
                              style={{
                                backgroundColor: entry.mood.color,
                              }}
                              title="View mood statistics"
                            >
                              {entry.mood.name}
                            </button>
                          )}
                          <button
                            onClick={(e) => handleEditEntry(entry, e)}
                            className="p-2 text-amber-600 text-amber-800 bg-amber-100 rounded-lg transition-colors"
                            title="Edit entry"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDeleteEntry(entry, e)}
                            className="p-2 text-red-600 text-red-800 bg-red-100 rounded-lg transition-colors"
                            title="Delete entry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-6">
                      {entry.title && entry.title !== "Untitled Entry" && (
                        <h3
                          className={`text-xl font-semibold mb-4 pb-2 border-b border-amber-200 ${
                            entry.styling?.font || "font-serif"
                          } ${entry.styling?.textColor || "text-gray-900"}`}
                        >
                          {entry.title}
                        </h3>
                      )}

                      <div className="prose prose-lg max-w-none">
                        <p
                          className={`leading-relaxed whitespace-pre-wrap ${
                            entry.styling?.font || "font-serif"
                          } ${entry.styling?.textColor || "text-gray-800"} ${entry.styling?.textSize || "text-lg"}`}
                        >
                          {isExpanded ? (
                            entry.content
                          ) : entry.content.length > 400 ? (
                            <>
                              {entry.content.substring(0, 400)}
                              <span className="text-amber-600 italic font-medium ml-2">... read more</span>
                            </>
                          ) : (
                            entry.content
                          )}
                        </p>
                      </div>

                      {/* Media Section - Only when expanded */}
                      {isExpanded && entry.media && entry.media.length > 0 && (
                        <div className="mt-6 space-y-4">
                          <h4 className="text-lg font-semibold text-gray-700">Attachments</h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {entry.media.map((media, mediaIndex) => (
                              <div key={mediaIndex} className="relative">
                                {media.type === "audio" ? (
                                  <div className="bg-gray-100 rounded-lg p-4 text-center">
                                    <audio controls className="w-full">
                                      <source src={media.url} type="audio/webm" />
                                      <source src={media.url} type="audio/mp4" />
                                      Your browser does not support the audio element.
                                    </audio>
                                  </div>
                                ) : (
                                  <img
                                    src={media.url || "/placeholder.svg"}
                                    alt={`Media ${mediaIndex + 1}`}
                                    className="w-full h-32 object-cover rounded-lg shadow-sm"
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>

      {/* Delete Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center">
              <div className="text-6xl mb-4">🗑️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Entry?</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this diary entry? This action cannot be undone.
              </p>

              {deleteConfirm.title && (
                <div className="bg-gray-50 rounded-lg p-3 mb-6">
                  <p className="font-medium text-gray-800">"{deleteConfirm.title}"</p>
                  <p className="text-sm text-gray-500 mt-1">{formatDate(deleteConfirm.date).fullDate}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation Component */}
      <BottomNavigation />

      {/* Clean Styling */}
      <style>{`
        body {
          background: ${
            selectedTheme?.url ? `url(${selectedTheme.url})` : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
          min-height: 100vh !important;
        }
        html {
          background: ${
            selectedTheme?.url ? `url(${selectedTheme.url})` : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
        }
        
        /* Smooth prose styling */
        .prose p {
          margin-bottom: 1em;
          text-align: justify;
        }
        .prose p:last-child {
          margin-bottom: 0;
        }
        
        /* Hover effects */
        .group:hover {
          transform: translateY(-2px);
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #fef3c7;
        }
        ::-webkit-scrollbar-thumb {
          background: #f59e0b;
          border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #d97706;
        }
      `}</style>
    </div>
  )
}

export default DiaryPage