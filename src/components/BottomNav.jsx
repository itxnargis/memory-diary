import { useState } from "react"
import { BookOpen, Calendar, Plus, ImageIcon, Smile, Heart } from "lucide-react"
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
    { id: "images", icon: ImageIcon, label: "Images", route: "/images" },
    { id: "mood", icon: Smile, label: "Mood", route: "/mood" },
  ]

  const handleNavClick = (item) => {
    setActiveTab(item.id)
    navigate(item.route)
  }

  // Update active tab when route changes
  useState(() => {
    setActiveTab(getActiveTab())
  }, [location.pathname])

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-amber-200/50 shadow-lg z-50">
      <div className="max-w-lg mx-auto px-4 py-3">
        <div className="flex items-center justify-around">
          {bottomNavItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            const isAddButton = item.id === "add"

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  isAddButton
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md scale-110 hover:scale-115"
                    : isActive
                      ? "text-amber-600 bg-amber-50 shadow-sm"
                      : "text-gray-500 hover:text-amber-500 hover:bg-amber-50/50"
                }`}
              >
                {item.hasHeart ? (
                  <div className="relative">
                    <Icon className={`w-5 h-5 ${isAddButton ? "text-white" : ""}`} />
                    <Heart className="w-2.5 h-2.5 absolute -top-0.5 -right-0.5 text-red-500 fill-red-500 animate-pulse" />
                  </div>
                ) : (
                  <Icon className={`w-5 h-5 ${isAddButton ? "text-white" : ""}`} />
                )}
                <span className={`text-xs mt-1 font-medium ${isAddButton ? "text-white" : ""}`}>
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
  )
}

export default BottomNavigation