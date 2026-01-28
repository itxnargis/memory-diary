export function MiniHappyFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FFE066" stroke="#FFA500" strokeWidth="6" />
      <circle cx="35" cy="40" r="6" fill="#333" />
      <circle cx="65" cy="40" r="6" fill="#333" />
      <path d="M 30 60 Q 50 80 70 60" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function MiniSadFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#87CEEB" stroke="#4682B4" strokeWidth="6" />
      <circle cx="35" cy="42" r="4" fill="#333" />
      <circle cx="65" cy="42" r="4" fill="#333" />
      <ellipse cx="28" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      <ellipse cx="72" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function MiniHeartEyesFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FFB3E6" stroke="#FF69B4" strokeWidth="6" />
      <path
        d="M 35 35 C 30 30, 20 30, 20 40 C 20 45, 35 55, 35 55 C 35 55, 50 45, 50 40 C 50 30, 40 30, 35 35 Z"
        fill="#FF1493"
      />
      <path
        d="M 65 35 C 60 30, 50 30, 50 40 C 50 45, 65 55, 65 55 C 65 55, 80 45, 80 40 C 80 30, 70 30, 65 35 Z"
        fill="#FF1493"
      />
      <path d="M 30 65 Q 50 80 70 65" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function MiniShockedFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FFA07A" stroke="#FF6347" strokeWidth="6" />
      <circle cx="35" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="3" />
      <circle cx="65" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="3" />
      <circle cx="35" cy="40" r="5" fill="#333" />
      <circle cx="65" cy="40" r="5" fill="#333" />
      <ellipse cx="50" cy="70" rx="6" ry="10" fill="#333" />
    </svg>
  )
}

export function MiniCryingFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#B0E0E6" stroke="#4682B4" strokeWidth="6" />
      <path d="M 25 40 Q 35 35 45 40" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 55 40 Q 65 35 75 40" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="25" cy="50" rx="2" ry="12" fill="#87CEEB" />
      <ellipse cx="75" cy="50" rx="2" ry="12" fill="#87CEEB" />
      <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function MiniAngryFace({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#FF6B6B" stroke="#DC143C" strokeWidth="6" />
      <path d="M 20 30 L 45 35" stroke="#333" strokeWidth="6" strokeLinecap="round" />
      <path d="M 80 30 L 55 35" stroke="#333" strokeWidth="6" strokeLinecap="round" />
      <circle cx="35" cy="42" r="4" fill="#333" />
      <circle cx="65" cy="42" r="4" fill="#333" />
      <path d="M 35 70 Q 50 60 65 70" stroke="#333" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function getMiniMoodComponent(moodId) {
  switch (moodId) {
    case "happy":
      return MiniHappyFace;
    case "sad":
      return MiniSadFace;
    case "heart_eyes":
      return MiniHeartEyesFace;
    case "shocked":
      return MiniShockedFace;
    case "cry":
      return MiniCryingFace;
    case "angry":
      return MiniAngryFace;
    default:
      return null;
  }
}