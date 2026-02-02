export const RegularHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#FFE066"
      stroke="#FFA500"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="6" fill="#333" />
    <circle cx="65" cy="40" r="6" fill="#333" />
    <path
      d="M 30 60 Q 50 80 70 60"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RegularSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#FFE066"
      stroke="#FFA500"
      strokeWidth="3"
    />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <ellipse cx="28" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
    <ellipse cx="72" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
    <path
      d="M 35 70 Q 50 55 65 70"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RegularSuperHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#FFD93D"
      stroke="#FFA500"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="6" fill="#333" />
    <circle cx="65" cy="40" r="6" fill="#333" />
    <path
      d="M 25 55 Q 50 85 75 55"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 20 30 L 30 35 L 25 45"
      stroke="#FFD93D"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 80 30 L 70 35 L 75 45"
      stroke="#FFD93D"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RegularHeartHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#FFD93D"
      stroke="#FFA500"
      strokeWidth="3"
    />
    <path
      d="M 35 35 C 30 30, 20 30, 20 40 C 20 45, 35 55, 35 55 C 35 55, 50 45, 50 40 C 50 30, 40 30, 35 35 Z"
      fill="#FF1493"
    />
    <path
      d="M 65 35 C 60 30, 50 30, 50 40 C 50 45, 65 55, 65 55 C 65 55, 80 45, 80 40 C 80 30, 70 30, 65 35 Z"
      fill="#FF1493"
    />
    <path
      d="M 30 65 Q 50 80 70 65"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RegularMoodOff = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#D3D3D3"
      stroke="#A9A9A9"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="4" fill="#333" />
    <circle cx="65" cy="40" r="4" fill="#333" />
    <line
      x1="35"
      y1="65"
      x2="65"
      y2="65"
      stroke="#333"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const RegularWorried = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#F4E4BC"
      stroke="#DAA520"
      strokeWidth="3"
    />
    <path
      d="M 25 35 Q 35 30 45 35"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 55 35 Q 65 30 75 35"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path
      d="M 40 70 Q 50 60 60 70"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RegularAngry = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#FF6B6B"
      stroke="#DC143C"
      strokeWidth="3"
    />
    <path
      d="M 20 30 L 45 35"
      stroke="#333"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M 80 30 L 55 35"
      stroke="#333"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path
      d="M 35 70 Q 50 60 65 70"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RegularShocked = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#FFA07A"
      stroke="#FF6347"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
    <circle cx="65" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
    <circle cx="35" cy="40" r="5" fill="#333" />
    <circle cx="65" cy="40" r="5" fill="#333" />
    <ellipse cx="50" cy="70" rx="6" ry="10" fill="#333" />
  </svg>
);

export const RegularMixed = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="#DDA0DD"
      stroke="#9370DB"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="4" fill="#333" />
    <circle cx="65" cy="40" r="4" fill="#333" />
    <path
      d="M 30 55 Q 40 65 50 55 Q 60 65 70 55"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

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
    <path
      d="M 30 60 Q 50 75 70 60"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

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
    <path
      d="M 35 70 Q 50 55 65 70"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const GhostSuperHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#FFFACD"
      stroke="#B0C4DE"
      strokeWidth="2"
      opacity="0.9"
    />
    <path
      d="M 25 35 Q 35 25 45 35"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 55 35 Q 65 25 75 35"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 25 60 Q 50 75 75 60"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const GhostHeartHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#F8F8FF"
      stroke="#E6E6FA"
      strokeWidth="2"
      opacity="0.9"
    />
    <path
      d="M 30 35 C 25 30, 18 30, 18 38 C 18 42, 30 50, 30 50 C 30 50, 42 42, 42 38 C 42 30, 35 30, 30 35 Z"
      fill="#FF69B4"
    />
    <path
      d="M 70 35 C 65 30, 58 30, 58 38 C 58 42, 70 50, 70 50 C 70 50, 82 42, 82 38 C 82 30, 75 30, 70 35 Z"
      fill="#FF69B4"
    />
    <path
      d="M 32 60 Q 50 70 68 60"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const GhostMoodOff = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#F5F5F5"
      stroke="#E6E6FA"
      strokeWidth="2"
      opacity="0.9"
    />
    <path
      d="M 28 35 L 42 42"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M 72 35 L 58 42"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="35" cy="45" r="2" fill="#2A2A2A" />
    <circle cx="65" cy="45" r="2" fill="#2A2A2A" />
    <line
      x1="35"
      y1="58"
      x2="65"
      y2="58"
      stroke="#2A2A2A"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const GhostWorried = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#FFF8DC"
      stroke="#E6E6FA"
      strokeWidth="2"
      opacity="0.9"
    />
    <path
      d="M 25 30 Q 35 25 45 30"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 55 30 Q 65 25 75 30"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="35" cy="40" r="4" fill="#2A2A2A" />
    <circle cx="65" cy="40" r="4" fill="#2A2A2A" />
    <path
      d="M 40 58 Q 50 53 60 58"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const GhostAngry = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#FFE4E4"
      stroke="#E6E6FA"
      strokeWidth="2"
      opacity="0.9"
    />
    <path
      d="M 20 28 L 42 38"
      stroke="#2A2A2A"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M 80 28 L 58 38"
      stroke="#2A2A2A"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <circle cx="35" cy="42" r="4" fill="#2A2A2A" />
    <circle cx="65" cy="42" r="4" fill="#2A2A2A" />
    <path
      d="M 38 62 Q 50 52 62 62"
      stroke="#2A2A2A"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const GhostShocked = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#FFF5EE"
      stroke="#E6E6FA"
      strokeWidth="2"
      opacity="0.9"
    />
    <circle
      cx="30"
      cy="35"
      r="8"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle
      cx="70"
      cy="35"
      r="8"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="35" r="5" fill="#2A2A2A" />
    <circle cx="70" cy="35" r="5" fill="#2A2A2A" />
    <ellipse cx="50" cy="60" rx="5" ry="8" fill="#2A2A2A" />
  </svg>
);

export const GhostMixed = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 10 C 25 10, 10 25, 10 50 L 10 80 C 10 85, 15 90, 20 85 L 30 75 L 40 85 C 45 90, 55 90, 60 85 L 70 75 L 80 85 C 85 90, 90 85, 90 80 L 90 50 C 90 25, 75 10, 50 10 Z"
      fill="#F8F0FF"
      stroke="#E6E6FA"
      strokeWidth="2"
      opacity="0.9"
    />
    <circle cx="35" cy="40" r="4" fill="#333" />
    <circle cx="65" cy="40" r="4" fill="#333" />
    <path
      d="M 30 55 Q 40 65 50 55 Q 60 65 70 55"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#FFE066"
      stroke="#FFA500"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="6" fill="#333" />
    <circle cx="65" cy="40" r="6" fill="#333" />
    <path
      d="M 30 60 Q 50 75 70 60"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#87CEEB"
      stroke="#4682B4"
      strokeWidth="3"
    />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path
      d="M 35 70 Q 50 55 65 70"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareSuperHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#FFD93D"
      stroke="#FFA500"
      strokeWidth="3"
    />
    <path
      d="M 25 32 Q 35 22 45 32"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 55 32 Q 65 22 75 32"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 28 62 Q 50 75 72 62"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareHeartHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#FFD93D"
      stroke="#FFA500"
      strokeWidth="3"
    />
    <path
      d="M 35 35 C 30 30, 20 30, 20 40 C 20 45, 35 55, 35 55 C 35 55, 50 45, 50 40 C 50 30, 40 30, 35 35 Z"
      fill="#FF1493"
    />
    <path
      d="M 65 35 C 60 30, 50 30, 50 40 C 50 45, 65 55, 65 55 C 65 55, 80 45, 80 40 C 80 30, 70 30, 65 35 Z"
      fill="#FF1493"
    />
    <path
      d="M 30 65 Q 50 75 70 65"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareMoodOff = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#D3D3D3"
      stroke="#A9A9A9"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="4" fill="#333" />
    <circle cx="65" cy="40" r="4" fill="#333" />
    <line
      x1="35"
      y1="65"
      x2="65"
      y2="65"
      stroke="#333"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareWorried = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#F4E4BC"
      stroke="#DAA520"
      strokeWidth="3"
    />
    <path
      d="M 25 35 Q 35 30 45 35"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 55 35 Q 65 30 75 35"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path
      d="M 40 70 Q 50 60 60 70"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareAngry = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#FF6B6B"
      stroke="#DC143C"
      strokeWidth="3"
    />
    <path
      d="M 20 30 L 45 35"
      stroke="#333"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M 80 30 L 55 35"
      stroke="#333"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <circle cx="35" cy="42" r="4" fill="#333" />
    <circle cx="65" cy="42" r="4" fill="#333" />
    <path
      d="M 35 70 Q 50 60 65 70"
      stroke="#333"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const SquareShocked = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#FFA07A"
      stroke="#FF6347"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
    <circle cx="65" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
    <circle cx="35" cy="40" r="5" fill="#333" />
    <circle cx="65" cy="40" r="5" fill="#333" />
    <ellipse cx="50" cy="70" rx="6" ry="10" fill="#333" />
  </svg>
);

export const SquareMixed = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect
      x="10"
      y="10"
      width="80"
      height="80"
      rx="15"
      fill="#DDA0DD"
      stroke="#9370DB"
      strokeWidth="3"
    />
    <circle cx="35" cy="40" r="4" fill="#333" />
    <circle cx="65" cy="40" r="4" fill="#333" />
    <path
      d="M 30 55 Q 40 65 50 55 Q 60 65 70 55"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const PenguinHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <circle cx="42" cy="30" r="3" fill="#2A2A2A" />
    <circle cx="58" cy="30" r="3" fill="#2A2A2A" />
    <circle cx="43" cy="28" r="1" fill="#FFF" />
    <circle cx="59" cy="28" r="1" fill="#FFF" />
    <path
      d="M 42 40 Q 50 45 58 40"
      stroke="#FFA500"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <path
      d="M 38 25 L 46 30"
      stroke="#2A2A2A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M 62 25 L 54 30"
      stroke="#2A2A2A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="42" cy="32" r="2.5" fill="#2A2A2A" />
    <circle cx="58" cy="32" r="2.5" fill="#2A2A2A" />
    <path
      d="M 45 42 Q 50 37 55 42"
      stroke="#FFA500"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinSuperHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <path
      d="M 35 25 Q 42 15 49 25"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 51 25 Q 58 15 65 25"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 38 42 Q 50 50 62 42"
      stroke="#FFA500"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinHeartHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <path
      d="M 42 25 C 38 21, 32 21, 32 27 C 32 30, 42 35, 42 35 C 42 35, 52 30, 52 27 C 52 21, 46 21, 42 25 Z"
      fill="#E91E63"
    />
    <path
      d="M 58 25 C 54 21, 48 21, 48 27 C 48 30, 58 35, 58 35 C 58 35, 68 30, 68 27 C 68 21, 62 21, 58 25 Z"
      fill="#E91E63"
    />
    <path
      d="M 42 42 Q 50 47 58 42"
      stroke="#FFA500"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinMoodOff = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <path
      d="M 38 25 L 46 30"
      stroke="#2A2A2A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M 62 25 L 54 30"
      stroke="#2A2A2A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="42" cy="32" r="2" fill="#2A2A2A" />
    <circle cx="58" cy="32" r="2" fill="#2A2A2A" />
    <line
      x1="42"
      y1="42"
      x2="58"
      y2="42"
      stroke="#FFA500"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinWorried = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <path
      d="M 35 22 Q 42 18 49 22"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 51 22 Q 58 18 65 22"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="42" cy="30" r="3" fill="#2A2A2A" />
    <circle cx="58" cy="30" r="3" fill="#2A2A2A" />
    <circle cx="43" cy="28" r="1" fill="#FFF" />
    <circle cx="59" cy="28" r="1" fill="#FFF" />
    <path
      d="M 45 42 Q 50 38 55 42"
      stroke="#FFA500"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinAngry = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <path
      d="M 30 20 L 46 30"
      stroke="#2A2A2A"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M 70 20 L 54 30"
      stroke="#2A2A2A"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="42" cy="32" r="3" fill="#DC143C" />
    <circle cx="58" cy="32" r="3" fill="#DC143C" />
    <circle cx="43" cy="30" r="1" fill="#FFF" />
    <circle cx="59" cy="30" r="1" fill="#FFF" />
    <path
      d="M 45 44 Q 50 39 55 44"
      stroke="#FFA500"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinShocked = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <circle
      cx="38"
      cy="28"
      r="6"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle
      cx="62"
      cy="28"
      r="6"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="38" cy="28" r="4" fill="#2A2A2A" />
    <circle cx="62" cy="28" r="4" fill="#2A2A2A" />
    <circle cx="39" cy="26" r="1.5" fill="#FFF" />
    <circle cx="63" cy="26" r="1.5" fill="#FFF" />
    <ellipse cx="50" cy="44" rx="3" ry="6" fill="#FFA500" />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const PenguinMixed = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
    <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
    <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
    <circle cx="42" cy="30" r="3" fill="#2A2A2A" />
    <circle cx="58" cy="30" r="3" fill="#2A2A2A" />
    <path
      d="M 42 45 Q 48 50 50 45 Q 52 50 58 45"
      stroke="#FFA500"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
    <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
  </svg>
);

export const RabbitHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse
      cx="35"
      cy="20"
      rx="8"
      ry="25"
      fill="#F5F5DC"
      stroke="#DDD8B8"
      strokeWidth="2"
    />
    <ellipse
      cx="65"
      cy="20"
      rx="8"
      ry="25"
      fill="#F5F5DC"
      stroke="#DDD8B8"
      strokeWidth="2"
    />
    <ellipse
      cx="35"
      cy="22"
      rx="4"
      ry="20"
      fill="#FFB3E6"
      stroke="#E91E63"
      strokeWidth="1"
    />
    <ellipse
      cx="65"
      cy="22"
      rx="4"
      ry="20"
      fill="#FFB3E6"
      stroke="#E91E63"
      strokeWidth="1"
    />
    <circle
      cx="50"
      cy="55"
      r="30"
      fill="#F5F5DC"
      stroke="#DDD8B8"
      strokeWidth="2.5"
      strokeDasharray="1,1"
    />
    <circle cx="42" cy="48" r="3" fill="#2A2A2A" />
    <circle cx="58" cy="48" r="3" fill="#2A2A2A" />
    <circle cx="43" cy="46" r="1" fill="#FFF" />
    <circle cx="59" cy="46" r="1" fill="#FFF" />
    <ellipse
      cx="50"
      cy="58"
      rx="3"
      ry="2"
      fill="#FFB3E6"
      stroke="#E91E63"
      strokeWidth="1"
    />
    <path
      d="M 42 65 Q 50 72 58 65"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RabbitSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse
      cx="35"
      cy="20"
      rx="8"
      ry="25"
      fill="#F5F5DC"
      stroke="#DDD8B8"
      strokeWidth="2"
      transform="rotate(-10 35 20)"
    />
    <ellipse
      cx="65"
      cy="20"
      rx="8"
      ry="25"
      fill="#F5F5DC"
      stroke="#DDD8B8"
      strokeWidth="2"
      transform="rotate(10 65 20)"
    />
    <ellipse
      cx="35"
      cy="22"
      rx="4"
      ry="20"
      fill="#FFB3E6"
      stroke="#E91E63"
      strokeWidth="1"
      transform="rotate(-10 35 22)"
    />
    <ellipse
      cx="65"
      cy="22"
      rx="4"
      ry="20"
      fill="#FFB3E6"
      stroke="#E91E63"
      strokeWidth="1"
      transform="rotate(10 65 22)"
    />
    <circle
      cx="50"
      cy="55"
      r="30"
      fill="#F5F5DC"
      stroke="#DDD8B8"
      strokeWidth="2.5"
      strokeDasharray="1,1"
    />
    <path
      d="M 38 45 L 46 48"
      stroke="#2A2A2A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M 62 45 L 54 48"
      stroke="#2A2A2A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="42" cy="50" r="2.5" fill="#2A2A2A" />
    <circle cx="58" cy="50" r="2.5" fill="#2A2A2A" />
    <ellipse
      cx="50"
      cy="58"
      rx="3"
      ry="2"
      fill="#FFB3E6"
      stroke="#E91E63"
      strokeWidth="1"
    />
    <path
      d="M 45 68 Q 50 63 55 68"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const RabbitSuperHappy = ({ size = 64, isSelected }) => (
  <RabbitHappy size={size} isSelected={isSelected} />
);
export const RabbitHeartHappy = ({ size = 64, isSelected }) => (
  <RabbitHappy size={size} isSelected={isSelected} />
);
export const RabbitMoodOff = ({ size = 64, isSelected }) => (
  <RabbitSad size={size} isSelected={isSelected} />
);
export const RabbitWorried = ({ size = 64, isSelected }) => (
  <RabbitSad size={size} isSelected={isSelected} />
);
export const RabbitAngry = ({ size = 64, isSelected }) => (
  <RabbitSad size={size} isSelected={isSelected} />
);
export const RabbitShocked = ({ size = 64, isSelected }) => (
  <RabbitHappy size={size} isSelected={isSelected} />
);
export const RabbitMixed = ({ size = 64, isSelected }) => (
  <RabbitHappy size={size} isSelected={isSelected} />
);

export const OnlyEyesHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#FFE066"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="45" r="8" fill="#4169E1" />
    <circle cx="70" cy="45" r="8" fill="#4169E1" />
    <circle cx="32" cy="42" r="3" fill="#FFF" />
    <circle cx="72" cy="42" r="3" fill="#FFF" />
    <path
      d="M 20 30 Q 30 25 40 30"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 60 30 Q 70 25 80 30"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const OnlyEyesSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#A8DADC"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="45" r="8" fill="#4169E1" />
    <circle cx="70" cy="45" r="8" fill="#4169E1" />
    <circle cx="32" cy="42" r="3" fill="#FFF" />
    <circle cx="72" cy="42" r="3" fill="#FFF" />
    <path
      d="M 25 35 L 35 32"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 75 35 L 65 32"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="28" cy="60" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
    <ellipse cx="72" cy="60" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
  </svg>
);

export const OnlyEyesSuperHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#FFD93D"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="45" r="8" fill="#4169E1" />
    <circle cx="70" cy="45" r="8" fill="#4169E1" />
    <circle cx="32" cy="42" r="3" fill="#FFF" />
    <circle cx="72" cy="42" r="3" fill="#FFF" />
    <path
      d="M 15 25 Q 30 15 45 25"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 55 25 Q 70 15 85 25"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="12" cy="40" r="4" fill="#FFD93D" opacity="0.7" />
    <circle cx="88" cy="40" r="4" fill="#FFD93D" opacity="0.7" />
  </svg>
);

export const OnlyEyesHeartHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#FFB3E6"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <path
      d="M 30 35 C 25 30, 18 30, 18 38 C 18 42, 30 50, 30 50 C 30 50, 42 42, 42 38 C 42 30, 35 30, 30 35 Z"
      fill="#E91E63"
    />
    <path
      d="M 70 35 C 65 30, 58 30, 58 38 C 58 42, 70 50, 70 50 C 70 50, 82 42, 82 38 C 82 30, 75 30, 70 35 Z"
      fill="#E91E63"
    />
    <path
      d="M 20 25 Q 30 20 40 25"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 60 25 Q 70 20 80 25"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const OnlyEyesMoodOff = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#D3D3D3"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="45" r="8" fill="#808080" />
    <circle cx="70" cy="45" r="8" fill="#808080" />
    <circle cx="32" cy="42" r="3" fill="#FFF" />
    <circle cx="72" cy="42" r="3" fill="#FFF" />
    <path
      d="M 25 35 L 35 32"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 75 35 L 65 32"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <line
      x1="25"
      y1="65"
      x2="75"
      y2="65"
      stroke="#2A2A2A"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const OnlyEyesWorried = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#F4E4BC"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="45" r="8" fill="#4169E1" />
    <circle cx="70" cy="45" r="8" fill="#4169E1" />
    <circle cx="32" cy="42" r="3" fill="#FFF" />
    <circle cx="72" cy="42" r="3" fill="#FFF" />
    <path
      d="M 18 28 Q 30 23 42 28"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 58 28 Q 70 23 82 28"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 35 65 Q 50 60 65 65"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const OnlyEyesAngry = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#FF6B6B"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="45" r="8" fill="#DC143C" />
    <circle cx="70" cy="45" r="8" fill="#DC143C" />
    <circle cx="32" cy="42" r="3" fill="#FFF" />
    <circle cx="72" cy="42" r="3" fill="#FFF" />
    <path
      d="M 15 25 L 40 35"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 85 25 L 60 35"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 35 70 Q 50 60 65 70"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const OnlyEyesShocked = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#FFA07A"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="40"
      rx="15"
      ry="18"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="40"
      rx="15"
      ry="18"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="40" r="10" fill="#4169E1" />
    <circle cx="70" cy="40" r="10" fill="#4169E1" />
    <circle cx="32" cy="37" r="4" fill="#FFF" />
    <circle cx="72" cy="37" r="4" fill="#FFF" />
    <path
      d="M 18 25 Q 30 20 42 25"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 58 25 Q 70 20 82 25"
      stroke="#2A2A2A"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="50" cy="70" rx="6" ry="10" fill="#2A2A2A" />
  </svg>
);

export const OnlyEyesMixed = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="transparent"
      stroke="#DDA0DD"
      strokeWidth="2"
      strokeDasharray="3,3"
      opacity="0.4"
    />
    <ellipse
      cx="30"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <ellipse
      cx="70"
      cy="45"
      rx="12"
      ry="15"
      fill="#FFF"
      stroke="#2A2A2A"
      strokeWidth="2"
    />
    <circle cx="30" cy="45" r="8" fill="#4169E1" />
    <circle cx="70" cy="45" r="8" fill="#4169E1" />
    <circle cx="32" cy="42" r="3" fill="#FFF" />
    <circle cx="72" cy="42" r="3" fill="#FFF" />
    <path
      d="M 30 55 Q 40 65 50 55 Q 60 65 70 55"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const HeartHappy = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 25 C 40 15, 25 15, 25 35 C 25 55, 50 75, 50 75 C 50 75, 75 55, 75 35 C 75 15, 60 15, 50 25 Z"
      fill="#FFB3E6"
      stroke="#E91E63"
      strokeWidth="3"
      strokeDasharray="2,1"
    />
    <circle cx="40" cy="35" r="4" fill="#2A2A2A" />
    <circle cx="60" cy="35" r="4" fill="#2A2A2A" />
    <circle cx="41" cy="33" r="1.5" fill="#FFF" />
    <circle cx="61" cy="33" r="1.5" fill="#FFF" />
    <path
      d="M 35 50 Q 50 60 65 50"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const HeartSad = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 25 C 40 15, 25 15, 25 35 C 25 55, 50 75, 50 75 C 50 75, 75 55, 75 35 C 75 15, 60 15, 50 25 Z"
      fill="#DDA0DD"
      stroke="#9370DB"
      strokeWidth="3"
      strokeDasharray="2,1"
    />
    <path
      d="M 33 30 L 47 36"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M 67 30 L 53 36"
      stroke="#2A2A2A"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="40" cy="38" r="3" fill="#2A2A2A" />
    <circle cx="60" cy="38" r="3" fill="#2A2A2A" />
    <path
      d="M 42 55 Q 50 45 58 55"
      stroke="#2A2A2A"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const HeartSuperHappy = ({ size = 64, isSelected }) => (
  <HeartHappy size={size} isSelected={isSelected} />
);
export const HeartHeartHappy = ({ size = 64, isSelected }) => (
  <HeartHappy size={size} isSelected={isSelected} />
);
export const HeartMoodOff = ({ size = 64, isSelected }) => (
  <HeartSad size={size} isSelected={isSelected} />
);
export const HeartWorried = ({ size = 64, isSelected }) => (
  <HeartSad size={size} isSelected={isSelected} />
);
export const HeartAngry = ({ size = 64, isSelected }) => (
  <HeartSad size={size} isSelected={isSelected} />
);
export const HeartShocked = ({ size = 64, isSelected }) => (
  <HeartHappy size={size} isSelected={isSelected} />
);
export const HeartMixed = ({ size = 64, isSelected }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 50 25 C 40 15, 25 15, 25 35 C 25 55, 50 75, 50 75 C 50 75, 75 55, 75 35 C 75 15, 60 15, 50 25 Z"
      fill="#DDA0DD"
      stroke="#9370DB"
      strokeWidth="3"
      strokeDasharray="2,1"
    />
    <circle cx="40" cy="35" r="4" fill="#333" />
    <circle cx="60" cy="35" r="4" fill="#333" />
    <path
      d="M 40 50 Q 45 55 50 50 Q 55 55 60 50"
      stroke="#333"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const MOOD_COLORS = {
  happy: { color: "#FFE066", bgColor: "#FFF9C4" },
  sad: { color: "#A8DADC", bgColor: "#E0F7FA" },
  super_happy: { color: "#FFD93D", bgColor: "#FFF8DC" },
  heart_happy: { color: "#FFB3E6", bgColor: "#FFE4E6" },
  mood_off: { color: "#D3D3D3", bgColor: "#F5F5F5" },
  worried: { color: "#F4E4BC", bgColor: "#FFF8E7" },
  angry: { color: "#FF6B6B", bgColor: "#FFE4E4" },
  shocked: { color: "#FFA07A", bgColor: "#FFF4E6" },
  mixed: { color: "#DDA0DD", bgColor: "#F8F0FF" },
};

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
};

export const STYLE_NAMES = {
  regular: "Regular",
  ghost: "Ghost",
  square: "Square",
  penguin: "Penguin",
  rabbit: "Rabbit",
  only_eyes: "Only Eyes",
  heart: "Heart",
};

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
    heart_happy: SquareHeartHappy,
    mood_off: SquareMoodOff,
    worried: SquareWorried,
    angry: SquareAngry,
    shocked: SquareShocked,
    mixed: SquareMixed,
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
    mixed: PenguinMixed,
  },
  rabbit: {
    happy: RabbitHappy,
    sad: RabbitSad,
    super_happy: RabbitSuperHappy,
    heart_happy: RabbitHeartHappy,
    mood_off: RabbitMoodOff,
    worried: RabbitWorried,
    angry: RabbitAngry,
    shocked: RabbitShocked,
    mixed: RabbitMixed,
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
    mixed: OnlyEyesMixed,
  },
  heart: {
    happy: HeartHappy,
    sad: HeartSad,
    super_happy: HeartSuperHappy,
    heart_happy: HeartHeartHappy,
    mood_off: HeartMoodOff,
    worried: HeartWorried,
    angry: HeartAngry,
    shocked: HeartShocked,
    mixed: HeartMixed,
  },
};
