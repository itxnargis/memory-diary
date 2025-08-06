import { useState, useEffect } from 'react'
import { ArrowLeft, BookOpen, Calendar, Plus, Image, Smile, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'  

const DiaryPage = () => {
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('diary')
  const navigate = useNavigate()


  const defaultBackground = "/themes/theme7.jpg" 

  const handleBack = () => {
    window.history.back() 
  }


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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading your diary...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${selectedTheme?.url || defaultBackground})`,
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="flex items-center justify-between p-4 md:p-6 animate-in fade-in slide-in-from-top duration-800">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="flex-1" />
        </header>

        <div className="text-center px-4 mb-8 animate-in fade-in slide-in-from-top duration-1000">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            My Memory Diary
          </h1>
          {selectedTheme && (
            <p className="text-white/80 text-lg backdrop-blur-sm bg-white/10 rounded-full px-4 py-2 inline-block">
              Theme: {selectedTheme.name}
            </p>
          )}
        </div>

        <div className="flex-1 px-4 md:px-6 pb-24 md:pb-28 animate-in fade-in slide-in-from-bottom duration-1200">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-2xl">
              <h2 className="text-2xl font-semibold text-white mb-4">
                Welcome to your diary
              </h2>
              <p className="text-white/80 leading-relaxed">
                This is where your memories come to life. Start writing your thoughts, 
                capture moments, and create lasting memories in your personal space.
              </p>
            </div>
          </div>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-white/20 shadow-2xl animate-in slide-in-from-bottom duration-600">
          <div className="max-w-md mx-auto px-4 py-3 md:py-4">
            <div className="flex items-center justify-around">
              {bottomNavItems.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.id
                const isAddButton = item.id === 'add'
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                      isAddButton
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-110 hover:scale-115'
                        : isActive
                        ? 'text-purple-600 bg-purple-50'
                        : 'text-gray-500 hover:text-purple-500 hover:bg-gray-50'
                    }`}
                  >
                    {item.hasHeart ? (
                      <div className="relative">
                        <Icon className={`w-6 h-6 ${isAddButton ? 'text-white' : ''}`} />
                        <Heart 
                          className="w-3 h-3 absolute -top-1 -right-1 text-red-500 fill-red-500" 
                        />
                      </div>
                    ) : (
                      <Icon className={`w-6 h-6 ${isAddButton ? 'text-white' : ''}`} />
                    )}
                    
                    <span className={`text-xs mt-1 font-medium ${
                      isAddButton ? 'text-white' : ''
                    }`}>
                      {item.label}
                    </span>
                    
                    {isActive && !isAddButton && (
                      <div className="absolute -bottom-1 w-1 h-1 bg-purple-600 rounded-full animate-pulse" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default DiaryPage