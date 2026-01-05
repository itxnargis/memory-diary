import { useState, useEffect } from "react"
import { BookOpen, Calendar, Plus, Image, Smile, Heart } from "lucide-react"
import { useNavigate, useLocation } from "react-router-dom"

const BottomNavigation = () => {

  const navigate = useNavigate()
  const location = useLocation()

  // Determine active tab based on current route
  const getActiveTab = () => {
    const path = location.pathname
    if (path === "/diary" || path === "/") return "diary"
    if (path === "/calendar") return "calendar"
    if (path === "/add-entry" || path.startsWith("/add-entry")) return "add"
    if (path === "/images") return "images"
    if (path === "/mood") return "mood"
    return "diary" // default
  }

  const [activeTab, setActiveTab] = useState(getActiveTab())

 const bottomNavItems = [
    { id: "diary", icon: BookOpen, label: "Diary", route: "/diary" },
    { id: "calendar", icon: Calendar, label: "Calendar", route: "/calendar", hasHeart: true },
    { id: "add", icon: Plus, label: "Add", route: "/add-entry" },
    { id: "images", icon: Image, label: "Images", route: "/images" },
    { id: "mood", icon: Smile, label: "Mood", route: "/mood" },
  ]

  const handleNavClick = (item) => {
    setActiveTab(item.id)
     navigate(item.route)
  }

   useState(() => {
    setActiveTab(getActiveTab())
  }, [location.pathname])

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-amber-200/50 shadow-lg z-50">
      <div className="w-full">
        <div className="max-w-md mx-auto flex items-center justify-between">
          {bottomNavItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            const isAddButton = item.id === "add"

            if (isAddButton) {
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className="relative -mt-8 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/30 hover:scale-105 active:scale-95"
                >
                  <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </button>
              )
            }

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className="relative flex flex-col items-center justify-center flex-1 py-2 group"
              >
                <div className={`relative mb-1.5 transition-all duration-300 ${isActive ? 'transform -translate-y-0.5' : ''}`}>
                  {item.hasHeart ? (
                    <div className="relative">
                      <Icon 
                        className={`w-[22px] h-[22px] transition-colors duration-300 ${
                          isActive ? "text-sky-600" : "text-stone-400 group-hover:text-stone-600"
                        }`}
                        strokeWidth={isActive ? 2.25 : 2}
                      />
                    </div>
                  ) : (
                    <Icon 
                      className={`w-[22px] h-[22px] transition-colors duration-300 ${
                        isActive ? "text-sky-600" : "text-stone-400 group-hover:text-stone-600"
                        }`}
                      strokeWidth={isActive ? 2.25 : 2}
                    />
                  )}
                </div>

                <span 
                  className={`text-[11px] font-medium transition-colors duration-300 ${
                    isActive ? "text-sky-600" : "text-stone-500 group-hover:text-stone-700"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default BottomNavigation