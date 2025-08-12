import { useState, useEffect } from 'react'
import { ArrowLeft, BookOpen, Calendar, Plus, Image, Smile, Heart, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import diary from '../../public/diaryHome.png'

const DiaryPage = () => {
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('diary')
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const navigate = useNavigate()

  const defaultBackground = "/themes/theme7.jpg"

  const handleBack = () => {
    window.history.back()
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('selectedTheme')
      if (savedTheme) {
        const theme = JSON.parse(savedTheme)
        setSelectedTheme(theme)
      }
    } catch (error) {
      console.error('Error parsing saved theme:', error)
    }
    setLoading(false)
  }, [])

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto"></div>
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto absolute top-0 left-1/2 transform -translate-x-1/2 opacity-30 animate-pulse"></div>
          </div>
          <div className="space-y-2">
            <p className="text-gray-700 text-xl font-medium">Loading your diary...</p>
            <p className="text-gray-500 text-sm">Preparing memories...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 ease-out"
        style={{
          backgroundImage: `url(${selectedTheme?.url || defaultBackground})`,
          transform: `translate(${(mousePosition.x - 50) * 0.02}px, ${(mousePosition.y - 50) * 0.02}px) scale(1.05)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-purple-900/20 to-pink-900/30"></div>
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + i * 12}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i * 0.5}s`,
              }}
            >
              <Sparkles className="w-4 h-4 text-white/20" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="flex items-center justify-between p-6 animate-in fade-in slide-in-from-top duration-1000">
          <button
            onClick={handleBack}
            className="group flex items-center gap-3 px-4 py-2.5 bg-white/10 backdrop-blur-xl rounded-2xl text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/10"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-300" />
            <span className="font-medium">Back</span>
          </button>

        </header>

        <div className="text-center px-6 mb-12 animate-in fade-in slide-in-from-top duration-1200 delay-200">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/10 backdrop-blur-xl rounded-2xl">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
            <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              My Memory
            </span>
            <br />
            <span className="text-white/90">Diary</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl font-light max-w-md mx-auto leading-relaxed">
            Capture precious moments and memories that matter most to you
          </p>
        </div>

        <div className="flex-1 flex items-end justify-center px-6 pb-32 animate-in fade-in slide-in-from-bottom duration-1400 delay-400">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="relative bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 hover:scale-105">
              <img
                src={diary}
                alt="Memory Diary"
                className="max-w-xs md:max-w-sm lg:max-w-md h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-2xl border-t border-white/30 shadow-2xl animate-in slide-in-from-bottom duration-800 delay-600">
          <div className="max-w-lg mx-auto px-6 py-4">
            <div className="flex items-center justify-around">
              {bottomNavItems.map((item, index) => {
                const Icon = item.icon
                const isActive = activeTab === item.id
                const isAddButton = item.id === 'add'

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${isAddButton
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30 scale-115 hover:scale-125 hover:shadow-purple-500/50'
                        : isActive
                          ? 'text-purple-600 bg-purple-50 shadow-lg'
                          : 'text-gray-500 hover:text-purple-500 hover:bg-purple-50/50'
                      }`}
                    style={{
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {item.hasHeart ? (
                      <div className="relative">
                        <Icon className={`w-6 h-6 ${isAddButton ? 'text-white' : ''} transition-transform duration-300`} />
                        <Heart
                          className="w-3 h-3 absolute -top-1 -right-1 text-red-500 fill-red-500 animate-pulse"
                        />
                      </div>
                    ) : (
                      <Icon className={`w-6 h-6 ${isAddButton ? 'text-white' : ''} transition-transform duration-300`} />
                    )}

                    <span className={`text-xs mt-2 font-semibold ${isAddButton ? 'text-white' : ''
                      } transition-colors duration-300`}>
                      {item.label}
                    </span>

                    {isActive && !isAddButton && (
                      <div className="absolute -bottom-1 w-1.5 h-1.5 bg-purple-600 rounded-full animate-pulse shadow-sm" />
                    )}

                    {isActive && (
                      <div className="absolute inset-0 bg-purple-500/10 rounded-2xl animate-ping"></div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </nav>
      </div>

      <style>{`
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
        
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-in {
          animation: animate-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  )
}

export default DiaryPage