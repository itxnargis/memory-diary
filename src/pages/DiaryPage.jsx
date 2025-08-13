import { useState, useEffect } from 'react'
import { ArrowLeft, BookOpen, Calendar, Plus, Image, Smile, Heart, Sparkles, User, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import apiService from '../services/api'

const DiaryPage = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [entries, setEntries] = useState([])
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('diary')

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
        localStorage.setItem('selectedTheme', JSON.stringify(userTheme))
        return
      }
    } catch (error) {
      console.error('Failed to load theme from backend:', error)
    }

    try {
      const savedTheme = localStorage.getItem('selectedTheme')
      if (savedTheme) {
        const theme = JSON.parse(savedTheme)
        setSelectedTheme(theme)
      }
    } catch (error) {
      console.error('Error parsing saved theme:', error)
    }
  }

  const bottomNavItems = [
    { id: 'diary', icon: BookOpen, label: 'Diary' },
    { id: 'calendar', icon: Calendar, label: 'Calendar', hasHeart: true },
    { id: 'add', icon: Plus, label: 'Add' },
    { id: 'images', icon: Image, label: 'Images' },
    { id: 'mood', icon: Smile, label: 'Mood' }
  ]

  const handleNavClick = (itemId) => {
    setActiveTab(itemId)
    if (itemId === 'calendar') {
      navigate('/calendar')
    }
    else if (itemId === 'add') {
      navigate('/add-entry')
    }
    else if (itemId === 'images') {
      navigate('/images')
    }
    else if (itemId === 'mood') {
      navigate('/mood')
    }
    else {
      navigate('/diary')
    }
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
    return { day, month, weekday, year, fullDate: date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }) }
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: selectedTheme?.url
            ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url(${selectedTheme.url})`
            : 'linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto"></div>
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto absolute top-0 left-1/2 transform -translate-x-1/2 opacity-30 animate-pulse"></div>
          </div>
          <div className="space-y-2">
            <p className="text-white text-xl font-medium">Loading your diary...</p>
            <p className="text-white/80 text-sm">Preparing memories...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen"
    >
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-amber-200/50 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-4xl mx-auto">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3 py-2 bg-amber-100 hover:bg-amber-200 rounded-lg text-amber-800 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium text-sm">Back</span>
          </button>

          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-amber-700" />
            <h1 className="text-xl font-bold text-amber-900">My Diary</h1>
            {selectedTheme && (
              <span className="hidden sm:inline text-xs text-amber-600 bg-amber-100 px-2 py-1 rounded-full">
                {selectedTheme.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-amber-100 rounded-lg text-amber-800">
              <User className="w-4 h-4" />
              <span className="font-medium text-sm">{user.username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-3 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 transition-colors duration-200"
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
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-amber-200 max-w-md mx-auto">
                <div className="text-6xl mb-6">📖</div>
                <h3 className="text-amber-900 text-2xl font-bold mb-4">Start Your Journey</h3>
                <p className="text-amber-700 text-lg mb-6">
                  Your diary is empty. Start writing your first entry!
                </p>
                <button
                  onClick={() => navigate('/add-entry')}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  ✏️ Write First Entry
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {entries.map((entry, index) => {
                const { day, month, weekday, year, fullDate } = formatDate(entry.date)

                return (
                  <div
                    key={entry._id}
                    className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-amber-200 overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <div className="bg-gradient-to-r from-amber-100/80 to-orange-100/80 px-6 py-4 border-b border-amber-200">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <h2 className="text-2xl font-bold text-amber-900">
                            {weekday}, {month} {day}, {year}
                          </h2>
                          <p className="text-amber-700 text-sm">Entry #{entries.length - index}</p>
                        </div>
                        {entry.mood && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-amber-700">Mood:</span>
                            <span
                              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium text-white"
                              style={{
                                backgroundColor: entry.mood.color
                              }}
                            >
                              <span className="text-xs">●</span>
                              {entry.mood.name}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-6">
                      {entry.title && entry.title !== "Untitled Entry" && (
                        <h3 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                          {entry.title}
                        </h3>
                      )}

                      <div className="prose prose-lg max-w-none">
                        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap font-serif text-lg">
                          {entry.content.length > 400 ? (
                            <>
                              {entry.content.substring(0, 400)}
                              <span className="text-amber-600 italic cursor-pointer hover:text-amber-800">
                                ... read more
                              </span>
                            </>
                          ) : (
                            entry.content
                          )}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                        <span>Written on {fullDate}</span>
                        <div className="flex items-center gap-2">
                          <span>{entry.content.length} characters</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-amber-200/50 shadow-lg z-50">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            {bottomNavItems.map((item, index) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              const isAddButton = item.id === 'add'

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                    isAddButton
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md scale-110 hover:scale-115 hover:shadow-lg'
                      : isActive
                        ? 'text-amber-600 bg-amber-50 shadow-sm'
                        : 'text-gray-500 hover:text-amber-500 hover:bg-amber-50/50'
                  }`}
                >
                  {item.hasHeart ? (
                    <div className="relative">
                      <Icon className={`w-5 h-5 ${isAddButton ? 'text-white' : ''} transition-transform duration-300`} />
                      <Heart
                        className="w-2.5 h-2.5 absolute -top-0.5 -right-0.5 text-red-500 fill-red-500 animate-pulse"
                      />
                    </div>
                  ) : (
                    <Icon className={`w-5 h-5 ${isAddButton ? 'text-white' : ''} transition-transform duration-300`} />
                  )}

                  <span className={`text-xs mt-1 font-medium ${
                    isAddButton ? 'text-white' : ''
                  } transition-colors duration-300`}>
                    {item.label}
                  </span>

                  {isActive && !isAddButton && (
                    <div className="absolute -top-1 w-1 h-1 bg-amber-500 rounded-full animate-pulse" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      <style>{`
        body {
          background: ${selectedTheme?.url
            ? `url(${selectedTheme.url})`
            : 'linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)'} !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
          min-height: 100vh !important;
        }

        html {
          background: ${selectedTheme?.url
            ? `url(${selectedTheme.url})`
            : 'linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)'} !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .prose p {
          margin-bottom: 1em;
        }

        .prose p:last-child {
          margin-bottom: 0;
        }
      `}</style>
    </div>
  )
}

export default DiaryPage