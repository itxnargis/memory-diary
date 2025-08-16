"use client"
import { Heart, Sparkles } from "lucide-react"

function HappyFace({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-lg">
      <circle cx="50" cy="50" r="45" fill="#FFE066" stroke="#FFA500" strokeWidth="3" />
      <circle cx="30" cy="55" r="8" fill="#FFB3BA" opacity="0.7" />
      <circle cx="70" cy="55" r="8" fill="#FFB3BA" opacity="0.7" />
      <circle cx="35" cy="40" r="6" fill="#333" />
      <circle cx="65" cy="40" r="6" fill="#333" />
      <circle cx="37" cy="38" r="2" fill="#FFF" />
      <circle cx="67" cy="38" r="2" fill="#FFF" />
      <path d="M 30 60 Q 50 80 70 60" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#FFD700" className="animate-pulse" />
          <circle cx="80" cy="25" r="1.5" fill="#FFD700" className="animate-pulse" />
          <circle cx="85" cy="75" r="2" fill="#FFD700" className="animate-pulse" />
        </>
      )}
    </svg>
  )
}

function SadFace({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-lg">
      <circle cx="50" cy="50" r="45" fill="#87CEEB" stroke="#4682B4" strokeWidth="3" />
      <path d="M 25 30 L 40 35" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <path d="M 75 30 L 60 35" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="35" cy="42" rx="4" ry="6" fill="#FFF" />
      <ellipse cx="65" cy="42" rx="4" ry="6" fill="#FFF" />
      <circle cx="35" cy="44" r="3" fill="#333" />
      <circle cx="65" cy="44" r="3" fill="#333" />
      <ellipse cx="28" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      <ellipse cx="72" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="1.5" fill="#87CEEB" className="animate-bounce" />
          <circle cx="85" cy="20" r="1" fill="#87CEEB" className="animate-bounce" />
          <circle cx="90" cy="80" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function HeartEyesFace({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-lg">
      <circle cx="50" cy="50" r="45" fill="#FFB3E6" stroke="#FF69B4" strokeWidth="3" />
      <circle cx="25" cy="55" r="10" fill="#FF69B4" opacity="0.4" />
      <circle cx="75" cy="55" r="10" fill="#FF69B4" opacity="0.4" />
      <path
        d="M 35 35 C 30 30, 20 30, 20 40 C 20 45, 35 55, 35 55 C 35 55, 50 45, 50 40 C 50 30, 40 30, 35 35 Z"
        fill="#FF1493"
      />
      <path
        d="M 65 35 C 60 30, 50 30, 50 40 C 50 45, 65 55, 65 55 C 65 55, 80 45, 80 40 C 80 30, 70 30, 65 35 Z"
        fill="#FF1493"
      />
      <path d="M 30 65 Q 50 80 70 65" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <path
            d="M 15 15 C 12 12, 8 12, 8 16 C 8 18, 15 25, 15 25 C 15 25, 22 18, 22 16 C 22 12, 18 12, 15 15 Z"
            fill="#FF69B4"
            className="animate-pulse"
          />
          <path
            d="M 85 20 C 83 18, 80 18, 80 21 C 80 22, 85 27, 85 27 C 85 27, 90 22, 90 21 C 90 18, 87 18, 85 20 Z"
            fill="#FF69B4"
            className="animate-pulse"
          />
        </>
      )}
    </svg>
  )
}

function ShockedFace({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-lg">
      <circle cx="50" cy="50" r="45" fill="#FFA07A" stroke="#FF6347" strokeWidth="3" />
      <path d="M 20 25 L 40 20" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <path d="M 80 25 L 60 20" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <circle cx="35" cy="40" r="10" fill="#FFF" stroke="#333" strokeWidth="2" />
      <circle cx="65" cy="40" r="10" fill="#FFF" stroke="#333" strokeWidth="2" />
      <circle cx="35" cy="40" r="6" fill="#333" />
      <circle cx="65" cy="40" r="6" fill="#333" />
      <circle cx="37" cy="37" r="2" fill="#FFF" />
      <circle cx="67" cy="37" r="2" fill="#FFF" />
      <ellipse cx="50" cy="70" rx="8" ry="12" fill="#333" />
      <ellipse cx="50" cy="68" rx="6" ry="8" fill="#FF6347" />
      {isSelected && (
        <>
          <path d="M 10 30 L 20 25 L 15 35" stroke="#FFD700" strokeWidth="2" fill="none" className="animate-ping" />
          <path d="M 90 35 L 80 30 L 85 40" stroke="#FFD700" strokeWidth="2" fill="none" className="animate-ping" />
          <path d="M 85 15 L 75 10 L 80 20" stroke="#FFD700" strokeWidth="2" fill="none" className="animate-ping" />
        </>
      )}
    </svg>
  )
}

function CryingFace({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-lg">
      <circle cx="50" cy="50" r="45" fill="#B0E0E6" stroke="#4682B4" strokeWidth="3" />
      <path d="M 25 28 L 40 33" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <path d="M 75 28 L 60 33" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <path d="M 25 40 Q 35 35 45 40" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 55 40 Q 65 35 75 40" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="25" cy="50" rx="3" ry="15" fill="#87CEEB" />
      <ellipse cx="75" cy="50" rx="3" ry="15" fill="#87CEEB" />
      <ellipse cx="20" cy="65" rx="2" ry="10" fill="#87CEEB" opacity="0.7" />
      <ellipse cx="80" cy="65" rx="2" ry="10" fill="#87CEEB" opacity="0.7" />
      <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="15" cy="70" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="85" cy="75" r="1.5" fill="#87CEEB" className="animate-bounce" />
          <circle cx="10" cy="85" r="1" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function AngryFace({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-lg">
      <circle cx="50" cy="50" r="45" fill="#FF6B6B" stroke="#DC143C" strokeWidth="3" />
      <path d="M 20 30 L 45 35" stroke="#333" strokeWidth="4" strokeLinecap="round" />
      <path d="M 80 30 L 55 35" stroke="#333" strokeWidth="4" strokeLinecap="round" />
      <circle cx="35" cy="42" r="5" fill="#333" />
      <circle cx="65" cy="42" r="5" fill="#333" />
      <circle cx="37" cy="40" r="1.5" fill="#FFF" />
      <circle cx="67" cy="40" r="1.5" fill="#FFF" />
      <path d="M 35 70 Q 50 60 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="25" cy="20" r="2" fill="#FF4500" />
      <circle cx="75" cy="25" r="2" fill="#FF4500" />
      <circle cx="85" cy="15" r="1.5" fill="#FF4500" />
      {isSelected && (
        <>
          <path d="M 15 10 Q 20 5 25 10 Q 20 15 15 10" fill="#FF4500" className="animate-pulse" />
          <path d="M 80 8 Q 85 3 90 8 Q 85 13 80 8" fill="#FF4500" className="animate-pulse" />
          <path d="M 90 85 Q 95 80 100 85 Q 95 90 90 85" fill="#FF4500" className="animate-pulse" />
        </>
      )}
    </svg>
  )
}

const customMoodStickers = [
  {
    id: "happy",
    name: "Happy",
    component: HappyFace,
    color: "#FFE066",
    bgColor: "#FFF9C4",
    size: "large",
  },
  {
    id: "sad",
    name: "Sad",
    component: SadFace,
    color: "#87CEEB",
    bgColor: "#E0F6FF",
    size: "medium",
  },
  {
    id: "heart_eyes",
    name: "Heart Eyes",
    component: HeartEyesFace,
    color: "#FFB3E6",
    bgColor: "#FFE4E6",
    size: "large",
  },
  {
    id: "shocked",
    name: "Shocked",
    component: ShockedFace,
    color: "#FFA07A",
    bgColor: "#FFF4E6",
    size: "extra-large",
  },
  {
    id: "cry",
    name: "Crying",
    component: CryingFace,
    color: "#B0E0E6",
    bgColor: "#E6F3FF",
    size: "medium",
  },
  {
    id: "angry",
    name: "Angry",
    component: AngryFace,
    color: "#FF6B6B",
    bgColor: "#FFE4E4",
    size: "large",
  },
]

function CustomMoodSticker({ mood, isSelected, onClick }) {
  const getSizeClasses = (size) => {
    switch (size) {
      case "small":
        return "w-12 h-12"
      case "medium":
        return "w-16 h-16"
      case "large":
        return "w-20 h-20"
      case "extra-large":
        return "w-24 h-24"
      default:
        return "w-16 h-16"
    }
  }

  const getSizeValue = (size) => {
    switch (size) {
      case "small":
        return 48
      case "medium":
        return 64
      case "large":
        return 80
      case "extra-large":
        return 96
      default:
        return 64
    }
  }

  const FaceComponent = mood.component

  return (
    <button
      onClick={() => onClick(mood)}
      className={`
        relative rounded-3xl border-4 transition-all duration-300 transform hover:scale-110 hover:animate-bounce
        ${getSizeClasses(mood.size)}
        ${
          isSelected
            ? "ring-4 ring-offset-4 shadow-2xl scale-110 border-white"
            : "border-gray-200 hover:border-white hover:shadow-xl"
        }
        p-2 flex items-center justify-center
      `}
      style={{
        backgroundColor: isSelected ? mood.color : mood.bgColor,
        borderColor: isSelected ? mood.color : "#e5e7eb",
        ringColor: isSelected ? mood.color : "transparent",
      }}
    >
      <div className="absolute inset-0 rounded-3xl opacity-10">
        <div className="absolute top-2 left-2 w-2 h-2 bg-white rounded-full"></div>
        <div className="absolute bottom-2 right-2 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-2 right-3 w-1.5 h-1.5 bg-white rounded-full"></div>
      </div>

      <div className="relative z-10">
        <FaceComponent size={getSizeValue(mood.size)} isSelected={isSelected} />
      </div>

      {isSelected && (
        <div className="absolute -top-2 -right-2 animate-spin">
          <Sparkles className="w-6 h-6 text-yellow-400 drop-shadow-lg" />
        </div>
      )}
    </button>
  )
}

export function MoodPanel({ selectedMood, onSelectMood }) {
  return (
    <div className="bg-white border-t border-gray-200 shadow-2xl max-h-80 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Heart className="w-6 h-6 text-pink-500 animate-pulse" />
          <p className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            How are you feeling?
          </p>
          <Sparkles className="w-5 h-5 text-yellow-500 animate-bounce" />
        </div>

        <div className="grid grid-cols-3 gap-6 place-items-center mb-6">
          {customMoodStickers.map((mood) => (
            <div key={mood.id} className="flex flex-col items-center gap-2">
              <CustomMoodSticker mood={mood} isSelected={selectedMood?.id === mood.id} onClick={onSelectMood} />
              <span className="text-sm font-bold text-center" style={{ color: mood.color }}>
                {mood.name}
              </span>
            </div>
          ))}
        </div>

        <div className="p-4 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 rounded-2xl border-2 border-purple-200 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="text-2xl animate-spin">✨</div>
            <p className="text-sm font-bold text-purple-800 flex-1">
              Pick a colorful mood face to add to your diary and calendar!
            </p>
            <div className="text-2xl animate-bounce">🎨</div>
          </div>
        </div>
      </div>
    </div>
  )
}
