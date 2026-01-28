// src/components/mood/ThemesTab.jsx
import { useState } from "react"
import { Sparkles, Palette, Check } from "lucide-react"

const ThemesTab = ({ themes, currentTheme, onApplyTheme }) => {
  const [isApplying, setIsApplying] = useState(false)
  const [previewTheme, setPreviewTheme] = useState(null)

  const handleThemeClick = async (theme) => {
    setIsApplying(true)
    setPreviewTheme(theme)
    await onApplyTheme(theme)
    setTimeout(() => {
      setIsApplying(false)
      setPreviewTheme(null)
    }, 800)
  }

  return (
    <div className="space-y-6">
      {/* Current Theme Display */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-sky-200">
        <div className="relative h-56">
          <img
            src={currentTheme?.url}
            alt={currentTheme?.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          <div className="absolute bottom-6 left-8 right-8">
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="w-7 h-7 text-yellow-300" />
              <h3 className="text-3xl font-bold text-white">Current Theme</h3>
            </div>
            <p className="text-white/95 text-xl font-semibold">{currentTheme?.name}</p>
            <p className="text-white/80 mt-2">{currentTheme?.description}</p>
          </div>
        </div>
      </div>

      {/* Theme Gallery */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            Available Themes
          </h3>
          <span className="text-sm text-gray-600 font-medium px-4 py-2 bg-sky-50 rounded-xl">
            {themes.length} themes available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((theme) => (
            <ThemeCard
              key={theme.id}
              theme={theme}
              isCurrent={currentTheme?.id === theme.id}
              isApplying={isApplying && previewTheme?.id === theme.id}
              onClick={() => handleThemeClick(theme)}
            />
          ))}
        </div>
      </div>

      {/* Theme Tips */}
      <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-8 border border-sky-200">
        <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-sky-600" />
          Theme Tips
        </h3>
        <div className="space-y-4 text-gray-700">
          <p className="flex items-start gap-3">
            <span className="text-sky-600 mt-1 text-xl">•</span>
            <span>Click on any theme to instantly apply it to your diary experience</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="text-sky-600 mt-1 text-xl">•</span>
            <span>Your theme preference is saved automatically and will persist across sessions</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="text-sky-600 mt-1 text-xl">•</span>
            <span>Themes help personalize your mood tracking journey</span>
          </p>
        </div>
      </div>
    </div>
  )
}

const ThemeCard = ({ theme, isCurrent, isApplying, onClick }) => (
  <div
    className={`group relative rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
      isCurrent ? "ring-4 ring-sky-600 shadow-xl" : "hover:ring-2 hover:ring-sky-400"
    }`}
    onClick={onClick}
  >
    <div className="relative h-48">
      <img src={theme.url} alt={theme.name} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

      {isCurrent && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
          <Check className="w-3 h-3" />
          Active
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-sky-600/95 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          {isCurrent ? (
            <div className="text-white">
              <Check className="w-10 h-10 mx-auto mb-2" />
              <p className="font-bold text-lg">Current Theme</p>
            </div>
          ) : (
            <div className="text-white">
              <Palette className="w-10 h-10 mx-auto mb-2" />
              <p className="font-bold text-lg">Apply Theme</p>
            </div>
          )}
        </div>
      </div>
    </div>

    <div className="absolute bottom-0 left-0 right-0 p-5">
      <h4 className="text-white font-bold text-xl mb-1">{theme.name}</h4>
      <p className="text-white/90 text-sm line-clamp-2">{theme.description}</p>
    </div>

    {isApplying && (
      <div className="absolute inset-0 bg-sky-600/95 flex items-center justify-center backdrop-blur-sm">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-white font-bold text-lg">Applying theme...</p>
        </div>
      </div>
    )}
  </div>
)

export default ThemesTab