// Regular Style Components
export const RegularHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#FFE066" stroke="#FFA500" strokeWidth="3" />
    <circle cx="35" cy="40" r="6" fill="#333" />
    <circle cx="65" cy="40" r="6" fill="#333" />
    <path d="M 30 60 Q 50 80 70 60" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
)

export const RegularSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#FFE066" stroke="#FFA500" strokeWidth="3" />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <ellipse cx="28" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
    <ellipse cx="72" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
    <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
)

export const RegularSuperHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#FFD93D" stroke="#FFA500" strokeWidth="3" />
    <circle cx="35" cy="40" r="6" fill="#333" />
    <circle cx="65" cy="40" r="6" fill="#333" />
    <path d="M 25 55 Q 50 85 75 55" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M 20 30 L 30 35 L 25 45" stroke="#FFD93D" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M 80 30 L 70 35 L 75 45" stroke="#FFD93D" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
)

export const RegularHeartHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#FFD93D" stroke="#FFA500" strokeWidth="3" />
    <path
      d="M 35 35 C 30 30, 20 30, 20 40 C 20 45, 35 55, 35 55 C 35 55, 50 45, 50 40 C 50 30, 40 30, 35 35 Z"
      fill="#FF1493"
    />
    <path
      d="M 65 35 C 60 30, 50 30, 50 40 C 50 45, 65 55, 65 55 C 65 55, 80 45, 80 40 C 80 30, 70 30, 65 35 Z"
      fill="#FF1493"
    />
    <path d="M 30 65 Q 50 80 70 65" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
)

export const RegularMoodOff = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#D3D3D3" stroke="#A9A9A9" strokeWidth="3" />
    <circle cx="35" cy="40" r="4" fill="#333" />
    <circle cx="65" cy="40" r="4" fill="#333" />
    <line x1="35" y1="65" x2="65" y2="65" stroke="#333" strokeWidth="3" strokeLinecap="round" />
  </svg>
)

export const RegularWorried = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#F4E4BC" stroke="#DAA520" strokeWidth="3" />
    <path d="M 25 35 Q 35 30 45 35" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M 55 35 Q 65 30 75 35" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path d="M 40 70 Q 50 60 60 70" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
)

export const RegularAngry = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#FF6B6B" stroke="#DC143C" strokeWidth="3" />
    <path d="M 20 30 L 45 35" stroke="#333" strokeWidth="4" strokeLinecap="round" />
    <path d="M 80 30 L 55 35" stroke="#333" strokeWidth="4" strokeLinecap="round" />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path d="M 35 70 Q 50 60 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
)

export const RegularShocked = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#FFA07A" stroke="#FF6347" strokeWidth="3" />
    <circle cx="35" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
    <circle cx="65" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
    <circle cx="35" cy="40" r="5" fill="#333" />
    <circle cx="65" cy="40" r="5" fill="#333" />
    <ellipse cx="50" cy="70" rx="6" ry="10" fill="#333" />
  </svg>
)

// Ghost Style Components (simplified versions)
export const GhostHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#F0F8FF"
      stroke="#B0C4DE"
      strokeWidth="2"
      opacity="0.9"
    />
    <circle cx="35" cy="40" r="6" fill="#333" />
    <circle cx="65" cy="40" r="6" fill="#333" />
    <path d="M 30 60 Q 50 75 70 60" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
)

export const GhostSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#E6F3FF"
      stroke="#87CEEB"
      strokeWidth="2"
      opacity="0.9"
    />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
)

// Add more ghost components...
export const GhostSuperHappy = ({ size = 64, isSelected }) => <GhostHappy size={size} isSelected={isSelected} />
export const GhostHeartHappy = ({ size = 64, isSelected }) => <GhostHappy size={size} isSelected={isSelected} />
export const GhostMoodOff = ({ size = 64, isSelected }) => <GhostSad size={size} isSelected={isSelected} />
export const GhostWorried = ({ size = 64, isSelected }) => <GhostSad size={size} isSelected={isSelected} />
export const GhostAngry = ({ size = 64, isSelected }) => <GhostSad size={size} isSelected={isSelected} />
export const GhostShocked = ({ size = 64, isSelected }) => <GhostHappy size={size} isSelected={isSelected} />
export const GhostMixed = ({ size = 64, isSelected }) => <GhostHappy size={size} isSelected={isSelected} />

// Square Style Components
export const SquareHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="10" y="10" width="80" height="80" rx="15" fill="#FFE066" stroke="#FFA500" strokeWidth="3" />
    <circle cx="35" cy="40" r="6" fill="#333" />
    <circle cx="65" cy="40" r="6" fill="#333" />
    <path d="M 30 60 Q 50 75 70 60" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
)

export const SquareSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="10" y="10" width="80" height="80" rx="15" fill="#87CEEB" stroke="#4682B4" strokeWidth="3" />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
)

export const SquareSuperHappy = ({ size = 64, isSelected }) => <SquareHappy size={size} isSelected={isSelected} />

// Add placeholder components for other styles...
// Penguin, Rabbit, OnlyEyes, Heart styles would go here
// For now, using Regular components as fallbacks

export const PenguinHappy = ({ size = 64, isSelected }) => <RegularHappy size={size} isSelected={isSelected} />
export const PenguinSad = ({ size = 64, isSelected }) => <RegularSad size={size} isSelected={isSelected} />
export const PenguinSuperHappy = ({ size = 64, isSelected }) => (
  <RegularSuperHappy size={size} isSelected={isSelected} />
)
export const PenguinHeartHappy = ({ size = 64, isSelected }) => (
  <RegularHeartHappy size={size} isSelected={isSelected} />
)
export const PenguinMoodOff = ({ size = 64, isSelected }) => <RegularMoodOff size={size} isSelected={isSelected} />
export const PenguinWorried = ({ size = 64, isSelected }) => <RegularWorried size={size} isSelected={isSelected} />
export const PenguinAngry = ({ size = 64, isSelected }) => <RegularAngry size={size} isSelected={isSelected} />
export const PenguinShocked = ({ size = 64, isSelected }) => <RegularShocked size={size} isSelected={isSelected} />

export const RabbitHappy = ({ size = 64, isSelected }) => <RegularHappy size={size} isSelected={isSelected} />
export const RabbitSad = ({ size = 64, isSelected }) => <RegularSad size={size} isSelected={isSelected} />

export const OnlyEyesHappy = ({ size = 64, isSelected }) => <RegularHappy size={size} isSelected={isSelected} />
export const OnlyEyesSad = ({ size = 64, isSelected }) => <RegularSad size={size} isSelected={isSelected} />
export const OnlyEyesSuperHappy = ({ size = 64, isSelected }) => (
  <RegularSuperHappy size={size} isSelected={isSelected} />
)
export const OnlyEyesHeartHappy = ({ size = 64, isSelected }) => (
  <RegularHeartHappy size={size} isSelected={isSelected} />
)
export const OnlyEyesMoodOff = ({ size = 64, isSelected }) => <RegularMoodOff size={size} isSelected={isSelected} />
export const OnlyEyesWorried = ({ size = 64, isSelected }) => <RegularWorried size={size} isSelected={isSelected} />
export const OnlyEyesAngry = ({ size = 64, isSelected }) => <RegularAngry size={size} isSelected={isSelected} />
export const OnlyEyesShocked = ({ size = 64, isSelected }) => <RegularShocked size={size} isSelected={isSelected} />

export const HeartHappy = ({ size = 64, isSelected }) => <RegularHeartHappy size={size} isSelected={isSelected} />
export const HeartSad = ({ size = 64, isSelected }) => <RegularSad size={size} isSelected={isSelected} />

export const RegularMixed = ({ size = 64, isSelected }) => <RegularHappy size={size} isSelected={isSelected} />

// Export the mood components mapping
export const MOOD_COMPONENTS = {
  regular: {
    happy: RegularHappy,
    sad: RegularSad,
    super_happy: RegularSuperHappy,
    heart_happy: RegularHeartHappy,
    mood_off: RegularMoodOff,
    worried: RegularWorried,
    angry: RegularAngry,
    shocked: RegularShocked,
    mixed: RegularMixed,
  },
  ghost: {
    happy: GhostHappy,
    sad: GhostSad,
    super_happy: GhostSuperHappy,
    heart_happy: GhostHeartHappy,
    mood_off: GhostMoodOff,
    worried: GhostWorried,
    angry: GhostAngry,
    shocked: GhostShocked,
    mixed: GhostMixed,
  },
  square: {
    happy: SquareHappy,
    sad: SquareSad,
    super_happy: SquareSuperHappy,
    heart_happy: RegularHeartHappy,
    mood_off: RegularMoodOff,
    worried: RegularWorried,
    angry: RegularAngry,
    shocked: RegularShocked,
    mixed: RegularMixed,
  },
  penguin: {
    happy: PenguinHappy,
    sad: PenguinSad,
    super_happy: PenguinSuperHappy,
    heart_happy: PenguinHeartHappy,
    mood_off: PenguinMoodOff,
    worried: PenguinWorried,
    angry: PenguinAngry,
    shocked: PenguinShocked,
    mixed: RegularMixed,
  },
  rabbit: {
    happy: RabbitHappy,
    sad: RabbitSad,
    super_happy: RabbitHappy,
    heart_happy: RabbitHappy,
    mood_off: RabbitSad,
    worried: RabbitSad,
    angry: RabbitSad,
    shocked: RabbitHappy,
    mixed: RegularMixed,
  },
  only_eyes: {
    happy: OnlyEyesHappy,
    sad: OnlyEyesSad,
    super_happy: OnlyEyesSuperHappy,
    heart_happy: OnlyEyesHeartHappy,
    mood_off: OnlyEyesMoodOff,
    worried: OnlyEyesWorried,
    angry: OnlyEyesAngry,
    shocked: OnlyEyesShocked,
    mixed: RegularMixed,
  },
  heart: {
    happy: HeartHappy,
    sad: HeartSad,
    super_happy: HeartHappy,
    heart_happy: HeartHappy,
    mood_off: HeartSad,
    worried: HeartSad,
    angry: HeartSad,
    shocked: HeartHappy,
    mixed: RegularMixed,
  },
}

export const MOOD_COLORS = {
  happy: { color: "#FFE066", bgColor: "#FFF9C4" },
  sad: { color: "#FFE066", bgColor: "#FFF9C4" },
  super_happy: { color: "#FFD93D", bgColor: "#FFF8DC" },
  heart_happy: { color: "#FFB3E6", bgColor: "#FFE4E6" },
  mood_off: { color: "#D3D3D3", bgColor: "#F5F5F5" },
  worried: { color: "#F4E4BC", bgColor: "#FFF8E7" },
  angry: { color: "#FF6B6B", bgColor: "#FFE4E4" },
  shocked: { color: "#FFA07A", bgColor: "#FFF4E6" },
  mixed: { color: "#DDA0DD", bgColor: "#F8F0FF" },
}

export const EMOTION_NAMES = {
  happy: "Happy",
  sad: "Sad",
  super_happy: "Super Happy",
  heart_happy: "Heart-Happy",
  mood_off: "Mood Off",
  worried: "Worried",
  angry: "Angry",
  shocked: "Shocked",
  mixed: "Mixed Mood",
}

export const STYLE_NAMES = {
  regular: "Regular",
  ghost: "Ghost",
  square: "Square",
  penguin: "Penguin",
  rabbit: "Rabbit",
  only_eyes: "Only Eyes",
  heart: "Heart",
}
