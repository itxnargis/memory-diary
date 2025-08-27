"use client"
import { Heart, Sparkles, Plus, X } from "lucide-react"
import { useState } from "react"

// Core emotion types
const EMOTIONS = ["happy", "sad", "super_happy", "heart_happy", "mood_off", "worried", "angry", "shocked"]
const STYLES = ["regular", "ghost", "square", "penguin", "rabbit", "only_eyes", "heart"]

// Regular Style Components
function RegularHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 8 C 75 10, 90 25, 92 50 C 90 75, 75 90, 50 92 C 25 90, 10 75, 8 50 C 10 25, 25 10, 50 8 Z"
        fill="#FFE066"
        stroke="#F4A261"
        strokeWidth="3"
        strokeDasharray="2,1"
      />
      <circle cx="35" cy="38" r="4" fill="#2A2A2A" />
      <circle cx="65" cy="38" r="4" fill="#2A2A2A" />
      <circle cx="36" cy="36" r="1.5" fill="#FFF" />
      <circle cx="66" cy="36" r="1.5" fill="#FFF" />
      <path d="M 30 62 Q 50 72, 70 62" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="28" cy="52" rx="8" ry="6" fill="#FFB3BA" opacity="0.7" />
      <ellipse cx="72" cy="52" rx="8" ry="6" fill="#FFB3BA" opacity="0.7" />
    </svg>
  )
}

function RegularSad({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <circle cx="50" cy="50" r="42" fill="#FFE066" stroke="#F4A261" strokeWidth="2.5" strokeDasharray="1,2" />
      <path d="M 28 32 L 42 38" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 72 32 L 58 38" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="35" cy="42" r="3" fill="#2A2A2A" />
      <circle cx="65" cy="42" r="3" fill="#2A2A2A" />
      <path d="M 38 68 Q 50 58 62 68" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="55" rx="2" ry="6" fill="#87CEEB" opacity="0.8" />
      <ellipse cx="70" cy="55" rx="2" ry="6" fill="#87CEEB" opacity="0.8" />
    </svg>
  )
}

function RegularSuperHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <circle cx="50" cy="50" r="42" fill="#FFE066" stroke="#F4A261" strokeWidth="2.5" strokeDasharray="2,1" />
      <path d="M 25 35 Q 35 25 45 35" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 55 35 Q 65 25 75 35" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 28 65 Q 50 85 72 65" stroke="#2A2A2A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="25" cy="50" r="8" fill="#FFB3BA" opacity="0.7" />
      <circle cx="75" cy="50" r="8" fill="#FFB3BA" opacity="0.7" />
    </svg>
  )
}

function RegularHeartHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <circle cx="50" cy="50" r="42" fill="#FFE066" stroke="#E91E63" strokeWidth="2.5" strokeDasharray="1,1" />
      <path
        d="M 30 35 C 25 30, 15 30, 15 40 C 15 45, 30 55, 30 55 C 30 55, 45 45, 45 40 C 45 30, 35 30, 30 35 Z"
        fill="#E91E63"
      />
      <path
        d="M 70 35 C 65 30, 55 30, 55 40 C 55 45, 70 55, 70 55 C 70 55, 85 45, 85 40 C 85 30, 75 30, 70 35 Z"
        fill="#E91E63"
      />
      <path d="M 32 65 Q 50 78 68 65" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function RegularMoodOff({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <circle cx="50" cy="50" r="42" fill="#FFE066" stroke="#808080" strokeWidth="2.5" strokeDasharray="3,2" />
      <path d="M 28 35 L 42 42" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 72 35 L 58 42" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="35" cy="45" r="2" fill="#2A2A2A" />
      <circle cx="65" cy="45" r="2" fill="#2A2A2A" />
      <line x1="35" y1="65" x2="65" y2="65" stroke="#2A2A2A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function RegularWorried({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <circle cx="50" cy="50" r="42" fill="#FFE066" stroke="#D4A574" strokeWidth="2.5" strokeDasharray="2,3" />
      <path d="M 25 30 Q 35 25 45 30" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 55 30 Q 65 25 75 30" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="40" r="4" fill="#2A2A2A" />
      <circle cx="65" cy="40" r="4" fill="#2A2A2A" />
      <path d="M 40 65 Q 50 60 60 65" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function RegularAngry({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <circle cx="50" cy="50" r="42" fill="#FFE066" stroke="#DC143C" strokeWidth="2.5" strokeDasharray="1,1" />
      <path d="M 20 28 L 45 38" stroke="#2A2A2A" strokeWidth="4" strokeLinecap="round" />
      <path d="M 80 28 L 55 38" stroke="#2A2A2A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="35" cy="42" r="4" fill="#2A2A2A" />
      <circle cx="65" cy="42" r="4" fill="#2A2A2A" />
      <path d="M 38 68 Q 50 58 62 68" stroke="#2A2A2A" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function RegularShocked({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <circle cx="50" cy="50" r="42" fill="#FFE066" stroke="#FF6347" strokeWidth="2.5" strokeDasharray="1,2" />
      <circle cx="30" cy="35" r="8" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="70" cy="35" r="8" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="35" r="5" fill="#2A2A2A" />
      <circle cx="70" cy="35" r="5" fill="#2A2A2A" />
      <ellipse cx="50" cy="68" rx="6" ry="10" fill="#2A2A2A" />
    </svg>
  )
}

function RegularMixed({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      {/* Placeholder for RegularMixed SVG */}
    </svg>
  )
}

// Ghost Style Components
function GhostHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#F8F8FF"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <circle cx="35" cy="40" r="4" fill="#2A2A2A" />
      <circle cx="65" cy="40" r="4" fill="#2A2A2A" />
      <path d="M 30 55 Q 50 65 70 55" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="28" cy="48" rx="6" ry="4" fill="#E6E6FA" opacity="0.7" />
      <ellipse cx="72" cy="48" rx="6" ry="4" fill="#E6E6FA" opacity="0.7" />
    </svg>
  )
}

function GhostSad({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#F8F8FF"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <path d="M 28 35 L 42 40" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 72 35 L 58 40" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="35" cy="42" r="3" fill="#2A2A2A" />
      <circle cx="65" cy="42" r="3" fill="#2A2A2A" />
      <path d="M 38 62 Q 50 52 62 62" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="50" rx="2" ry="6" fill="#87CEEB" opacity="0.8" />
    </svg>
  )
}

function GhostSuperHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#FFFACD"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <path d="M 25 35 Q 35 25 45 35" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 55 35 Q 65 25 75 35" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 25 60 Q 50 75 75 60" stroke="#2A2A2A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="20" cy="48" r="6" fill="#FFD700" opacity="0.7" />
      <circle cx="80" cy="48" r="6" fill="#FFD700" opacity="0.7" />
    </svg>
  )
}

function GhostHeartHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#F8F8FF"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <path
        d="M 30 35 C 25 30, 18 30, 18 38 C 18 42, 30 50, 30 50 C 30 50, 42 42, 42 38 C 42 30, 35 30, 30 35 Z"
        fill="#FF69B4"
      />
      <path
        d="M 70 35 C 65 30, 58 30, 58 38 C 58 42, 70 50, 70 50 C 70 50, 82 42, 82 38 C 82 30, 75 30, 70 35 Z"
        fill="#FF69B4"
      />
      <path d="M 32 60 Q 50 70 68 60" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function GhostMoodOff({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#F5F5F5"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <path d="M 28 35 L 42 42" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 72 35 L 58 42" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="35" cy="45" r="2" fill="#2A2A2A" />
      <circle cx="65" cy="45" r="2" fill="#2A2A2A" />
      <line x1="35" y1="58" x2="65" y2="58" stroke="#2A2A2A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function GhostWorried({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#FFF8DC"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <path d="M 25 30 Q 35 25 45 30" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 55 30 Q 65 25 75 30" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="40" r="4" fill="#2A2A2A" />
      <circle cx="65" cy="40" r="4" fill="#2A2A2A" />
      <path d="M 40 58 Q 50 53 60 58" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function GhostAngry({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#FFE4E4"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <path d="M 20 28 L 42 38" stroke="#2A2A2A" strokeWidth="4" strokeLinecap="round" />
      <path d="M 80 28 L 58 38" stroke="#2A2A2A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="35" cy="42" r="4" fill="#2A2A2A" />
      <circle cx="65" cy="42" r="4" fill="#2A2A2A" />
      <path d="M 38 62 Q 50 52 62 62" stroke="#2A2A2A" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function GhostShocked({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 15 C 25 15, 15 35, 15 50 C 15 65, 15 75, 15 85 L 25 80 L 35 85 L 45 80 L 55 85 L 65 80 L 75 85 L 85 80 L 85 50 C 85 35, 75 15, 50 15 Z"
        fill="#FFF5EE"
        stroke="#E6E6FA"
        strokeWidth="2.5"
        strokeDasharray="1,1"
      />
      <circle cx="30" cy="35" r="8" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="70" cy="35" r="8" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="35" r="5" fill="#2A2A2A" />
      <circle cx="70" cy="35" r="5" fill="#2A2A2A" />
      <ellipse cx="50" cy="60" rx="5" ry="8" fill="#2A2A2A" />
    </svg>
  )
}

function GhostMixed({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      {/* Placeholder for GhostMixed SVG */}
    </svg>
  )
}

// Square Style Components (similar pattern for all emotions)
function SquareHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <rect
        x="15"
        y="15"
        width="70"
        height="70"
        rx="8"
        fill="#FFE066"
        stroke="#F4A261"
        strokeWidth="2.5"
        strokeDasharray="2,1"
      />
      <circle cx="35" cy="35" r="4" fill="#2A2A2A" />
      <circle cx="65" cy="35" r="4" fill="#2A2A2A" />
      <path d="M 35 60 Q 50 70 65 60" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="25" y="50" width="8" height="4" fill="#FFB3BA" opacity="0.6" />
      <rect x="67" y="50" width="8" height="4" fill="#FFB3BA" opacity="0.6" />
    </svg>
  )
}

function SquareSad({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <rect
        x="15"
        y="15"
        width="70"
        height="70"
        rx="8"
        fill="#A8DADC"
        stroke="#457B9D"
        strokeWidth="2.5"
        strokeDasharray="2,1"
      />
      <path d="M 28 32 L 42 38" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 72 32 L 58 38" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="35" cy="42" r="3" fill="#2A2A2A" />
      <circle cx="65" cy="42" r="3" fill="#2A2A2A" />
      <path d="M 38 65 Q 50 55 62 65" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="30" y="50" width="2" height="8" fill="#87CEEB" opacity="0.8" />
    </svg>
  )
}

function SquareSuperHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <rect
        x="15"
        y="15"
        width="70"
        height="70"
        rx="8"
        fill="#FFD93D"
        stroke="#F4A261"
        strokeWidth="2.5"
        strokeDasharray="2,1"
      />
      <path d="M 25 32 Q 35 22 45 32" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 55 32 Q 65 22 75 32" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 28 62 Q 50 75 72 62" stroke="#2A2A2A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="20" y="48" width="8" height="6" fill="#FFB3BA" opacity="0.7" />
      <rect x="72" y="48" width="8" height="6" fill="#FFB3BA" opacity="0.7" />
    </svg>
  )
}

// Penguin Style Components
function PenguinHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
      <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
      <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
      <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
      <circle cx="42" cy="30" r="3" fill="#2A2A2A" />
      <circle cx="58" cy="30" r="3" fill="#2A2A2A" />
      <circle cx="43" cy="28" r="1" fill="#FFF" />
      <circle cx="59" cy="28" r="1" fill="#FFF" />
      <path d="M 42 40 Q 50 45 58 40" stroke="#FFA500" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="38" cy="42" rx="4" ry="3" fill="#FFB3BA" opacity="0.6" />
      <ellipse cx="62" cy="42" rx="4" ry="3" fill="#FFB3BA" opacity="0.6" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function PenguinSad({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
      <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
      <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
      <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
      <path d="M 38 25 L 46 30" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" />
      <path d="M 62 25 L 54 30" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="32" r="2.5" fill="#2A2A2A" />
      <circle cx="58" cy="32" r="2.5" fill="#2A2A2A" />
      <path d="M 45 42 Q 50 37 55 42" stroke="#FFA500" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="40" cy="45" rx="1.5" ry="6" fill="#87CEEB" opacity="0.8" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function PenguinSuperHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
      <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
      <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
      <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
      <path d="M 35 25 Q 42 15 49 25" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 51 25 Q 58 15 65 25" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 38 42 Q 50 50 62 42" stroke="#FFA500" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <circle cx="30" cy="40" r="6" fill="#FFD93D" opacity="0.7" />
      <circle cx="70" cy="40" r="6" fill="#FFD93D" opacity="0.7" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function PenguinHeartHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <path d="M 42 42 Q 50 47 58 42" stroke="#FFA500" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function PenguinMoodOff({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
      <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
      <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
      <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
      <path d="M 38 25 L 46 30" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" />
      <path d="M 62 25 L 54 30" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="32" r="2" fill="#2A2A2A" />
      <circle cx="58" cy="32" r="2" fill="#2A2A2A" />
      <line x1="42" y1="42" x2="58" y2="42" stroke="#FFA500" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function PenguinWorried({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
      <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
      <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
      <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
      <path d="M 35 22 Q 42 18 49 22" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 51 22 Q 58 18 65 22" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="42" cy="30" r="3" fill="#2A2A2A" />
      <circle cx="58" cy="30" r="3" fill="#2A2A2A" />
      <circle cx="43" cy="28" r="1" fill="#FFF" />
      <circle cx="59" cy="28" r="1" fill="#FFF" />
      <path d="M 45 42 Q 50 38 55 42" stroke="#FFA500" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function PenguinAngry({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
      <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
      <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
      <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
      <path d="M 30 20 L 46 30" stroke="#2A2A2A" strokeWidth="3" strokeLinecap="round" />
      <path d="M 70 20 L 54 30" stroke="#2A2A2A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="32" r="3" fill="#DC143C" />
      <circle cx="58" cy="32" r="3" fill="#DC143C" />
      <circle cx="43" cy="30" r="1" fill="#FFF" />
      <circle cx="59" cy="30" r="1" fill="#FFF" />
      <path d="M 45 44 Q 50 39 55 44" stroke="#FFA500" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

function PenguinShocked({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2A2A2A" />
      <ellipse cx="50" cy="55" rx="25" ry="30" fill="#F8F8FF" />
      <circle cx="50" cy="35" r="20" fill="#2A2A2A" />
      <circle cx="50" cy="35" r="15" fill="#F8F8FF" />
      <circle cx="38" cy="28" r="6" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="62" cy="28" r="6" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="38" cy="28" r="4" fill="#2A2A2A" />
      <circle cx="62" cy="28" r="4" fill="#2A2A2A" />
      <circle cx="39" cy="26" r="1.5" fill="#FFF" />
      <circle cx="63" cy="26" r="1.5" fill="#FFF" />
      <ellipse cx="50" cy="44" rx="3" ry="6" fill="#FFA500" />
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      <ellipse cx="65" cy="50" rx="8" ry="15" fill="#2A2A2A" />
      {isSelected && (
        <>
          <circle cx="20" cy="20" r="2" fill="#87CEEB" className="animate-bounce" />
          <circle cx="80" cy="25" r="1.5" fill="#87CEEB" className="animate-bounce" />
        </>
      )}
    </svg>
  )
}

// Rabbit Style Components
function RabbitHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <ellipse cx="35" cy="20" rx="8" ry="25" fill="#F5F5DC" stroke="#DDD8B8" strokeWidth="2" />
      <ellipse cx="65" cy="20" rx="8" ry="25" fill="#F5F5DC" stroke="#DDD8B8" strokeWidth="2" />
      <ellipse cx="35" cy="22" rx="4" ry="20" fill="#FFB3E6" stroke="#E91E63" strokeWidth="1" />
      <ellipse cx="65" cy="22" rx="4" ry="20" fill="#FFB3E6" stroke="#E91E63" strokeWidth="1" />
      <circle cx="50" cy="55" r="30" fill="#F5F5DC" stroke="#DDD8B8" strokeWidth="2.5" strokeDasharray="1,1" />
      <circle cx="42" cy="48" r="3" fill="#2A2A2A" />
      <circle cx="58" cy="48" r="3" fill="#2A2A2A" />
      <circle cx="43" cy="46" r="1" fill="#FFF" />
      <circle cx="59" cy="46" r="1" fill="#FFF" />
      <ellipse cx="50" cy="58" rx="3" ry="2" fill="#FFB3E6" stroke="#E91E63" strokeWidth="1" />
      <path d="M 42 65 Q 50 72 58 65" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="38" cy="55" rx="5" ry="4" fill="#FFB3BA" opacity="0.6" />
      <ellipse cx="62" cy="55" rx="5" ry="4" fill="#FFB3BA" opacity="0.6" />
    </svg>
  )
}

function RabbitSad({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <circle cx="50" cy="55" r="30" fill="#F5F5DC" stroke="#DDD8B8" strokeWidth="2.5" strokeDasharray="1,1" />
      <path d="M 38 45 L 46 48" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" />
      <path d="M 62 45 L 54 48" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="50" r="2.5" fill="#2A2A2A" />
      <circle cx="58" cy="50" r="2.5" fill="#2A2A2A" />
      <ellipse cx="50" cy="58" rx="3" ry="2" fill="#FFB3E6" stroke="#E91E63" strokeWidth="1" />
      <path d="M 45 68 Q 50 63 55 68" stroke="#2A2A2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="40" cy="58" rx="1.5" ry="6" fill="#87CEEB" opacity="0.8" />
    </svg>
  )
}

// Only Eyes Style Components
function OnlyEyesHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <ellipse cx="30" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <ellipse cx="70" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="45" r="8" fill="#4169E1" />
      <circle cx="70" cy="45" r="8" fill="#4169E1" />
      <circle cx="32" cy="42" r="3" fill="#FFF" />
      <circle cx="72" cy="42" r="3" fill="#FFF" />
      <path d="M 20 30 Q 30 25 40 30" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 60 30 Q 70 25 80 30" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#FFE066" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#FFE066" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function OnlyEyesSad({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <ellipse cx="30" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <ellipse cx="70" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="45" r="8" fill="#4169E1" />
      <circle cx="70" cy="45" r="8" fill="#4169E1" />
      <circle cx="32" cy="42" r="3" fill="#FFF" />
      <circle cx="72" cy="42" r="3" fill="#FFF" />
      <path d="M 25 35 L 35 32" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 75 35 L 65 32" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="28" cy="60" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      <ellipse cx="72" cy="60" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#A8DADC" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#A8DADC" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function OnlyEyesSuperHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <ellipse cx="30" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <ellipse cx="70" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="45" r="8" fill="#4169E1" />
      <circle cx="70" cy="45" r="8" fill="#4169E1" />
      <circle cx="32" cy="42" r="3" fill="#FFF" />
      <circle cx="72" cy="42" r="3" fill="#FFF" />
      <path d="M 15 25 Q 30 15 45 25" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 55 25 Q 70 15 85 25" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="12" cy="40" r="4" fill="#FFD93D" opacity="0.7" />
      <circle cx="88" cy="40" r="4" fill="#FFD93D" opacity="0.7" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#FFD93D" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#FFD93D" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function OnlyEyesHeartHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <path d="M 20 25 Q 30 20 40 25" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 60 25 Q 70 20 80 25" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#FFB3E6" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#FFB3E6" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function OnlyEyesMoodOff({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <ellipse cx="30" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <ellipse cx="70" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="45" r="8" fill="#808080" />
      <circle cx="70" cy="45" r="8" fill="#808080" />
      <circle cx="32" cy="42" r="3" fill="#FFF" />
      <circle cx="72" cy="42" r="3" fill="#FFF" />
      <path d="M 25 35 L 35 32" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 75 35 L 65 32" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1="25" y1="65" x2="75" y2="65" stroke="#2A2A2A" strokeWidth="3" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#D3D3D3" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#D3D3D3" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function OnlyEyesWorried({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <ellipse cx="30" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <ellipse cx="70" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="45" r="8" fill="#4169E1" />
      <circle cx="70" cy="45" r="8" fill="#4169E1" />
      <circle cx="32" cy="42" r="3" fill="#FFF" />
      <circle cx="72" cy="42" r="3" fill="#FFF" />
      <path d="M 18 28 Q 30 23 42 28" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 58 28 Q 70 23 82 28" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 35 65 Q 50 60 65 65" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#F4E4BC" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#F4E4BC" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function OnlyEyesAngry({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <ellipse cx="30" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <ellipse cx="70" cy="45" rx="12" ry="15" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="45" r="8" fill="#DC143C" />
      <circle cx="70" cy="45" r="8" fill="#DC143C" />
      <circle cx="32" cy="42" r="3" fill="#FFF" />
      <circle cx="72" cy="42" r="3" fill="#FFF" />
      <path d="M 15 25 L 40 35" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 85 25 L 60 35" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 35 70 Q 50 60 65 70" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#FF6B6B" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#FF6B6B" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function OnlyEyesShocked({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <ellipse cx="30" cy="40" rx="15" ry="18" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <ellipse cx="70" cy="40" rx="15" ry="18" fill="#FFF" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="30" cy="40" r="10" fill="#4169E1" />
      <circle cx="70" cy="40" r="10" fill="#4169E1" />
      <circle cx="32" cy="37" r="4" fill="#FFF" />
      <circle cx="72" cy="37" r="4" fill="#FFF" />
      <path d="M 18 25 Q 30 20 42 25" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 58 25 Q 70 20 82 25" stroke="#2A2A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="70" rx="6" ry="10" fill="#2A2A2A" />
      {isSelected && (
        <>
          <circle cx="15" cy="15" r="2" fill="#FFA07A" className="animate-ping" opacity="0.7" />
          <circle cx="85" cy="20" r="1.5" fill="#FFA07A" className="animate-ping" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

// Heart Style Components
function HeartHappy({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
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
      <path d="M 35 50 Q 50 60 65 50" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="42" rx="6" ry="4" fill="#FF69B4" opacity="0.6" />
      <ellipse cx="68" cy="42" rx="6" ry="4" fill="#FF69B4" opacity="0.6" />
    </svg>
  )
}

function HeartSad({ size = 64, isSelected = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm">
      <path
        d="M 50 25 C 40 15, 25 15, 25 35 C 25 55, 50 75, 50 75 C 50 75, 75 55, 75 35 C 75 15, 60 15, 50 25 Z"
        fill="#DDA0DD"
        stroke="#9370DB"
        strokeWidth="3"
        strokeDasharray="2,1"
      />
      <path d="M 33 30 L 47 36" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 67 30 L 53 36" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="40" cy="38" r="3" fill="#2A2A2A" />
      <circle cx="60" cy="38" r="3" fill="#2A2A2A" />
      <path d="M 42 55 Q 50 45 58 55" stroke="#2A2A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="35" cy="48" rx="2" ry="6" fill="#87CEEB" opacity="0.8" />
    </svg>
  )
}

// Component mapping for all emotions and styles
const MOOD_COMPONENTS = {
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
    heart_happy: RegularHeartHappy, // Placeholder - would need full implementation
    mood_off: RegularMoodOff, // Placeholder
    worried: RegularWorried, // Placeholder
    angry: RegularAngry, // Placeholder
    shocked: RegularShocked, // Placeholder
    mixed: RegularMixed, // Placeholder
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

const MOOD_COLORS = {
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

const EMOTION_NAMES = {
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

const STYLE_NAMES = {
  regular: "Regular",
  ghost: "Ghost",
  square: "Square",
  penguin: "Penguin",
  rabbit: "Rabbit",
  only_eyes: "Only Eyes",
  heart: "Heart",
}

function CustomMoodSticker({ emotion, style, isSelected, onClick }) {
  const MoodComponent = MOOD_COMPONENTS[style][emotion]
  const colors = MOOD_COLORS[emotion]

  return (
    <button
      onClick={() =>
        onClick({ emotion, style, name: EMOTION_NAMES[emotion], color: colors.color, bgColor: colors.bgColor })
      }
      className={`relative rounded-3xl border-4 transition-all duration-300 transform hover:scale-110 hover:animate-bounce w-16 h-16 ${isSelected ? "ring-4 ring-offset-4 shadow-2xl scale-110 border-white" : "border-gray-200 hover:border-white hover:shadow-xl"} p-2 flex items-center justify-center`}
      style={{
        backgroundColor: isSelected ? colors.color : colors.bgColor,
        borderColor: isSelected ? colors.color : "#e5e7eb",
        ringColor: isSelected ? colors.color : "transparent",
      }}
    >
      <div className="absolute inset-0 rounded-3xl opacity-10">
        <div className="absolute top-2 left-2 w-2 h-2 bg-white rounded-full"></div>
        <div className="absolute bottom-2 right-2 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-2 right-3 w-1.5 h-1.5 bg-white rounded-full"></div>
      </div>

      <div className="relative z-10">
        <MoodComponent size={64} isSelected={isSelected} />
      </div>

      {isSelected && (
        <div className="absolute -top-2 -right-2 animate-spin">
          <Sparkles className="w-6 h-6 text-yellow-400 drop-shadow-lg" />
        </div>
      )}
    </button>
  )
}

// Custom Mixed Mood Creator component
function CustomMixedMoodCreator({ onCreateMixed, selectedStyle }) {
  const [selectedMoods, setSelectedMoods] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const toggleMood = (emotion) => {
    if (selectedMoods.includes(emotion)) {
      setSelectedMoods(selectedMoods.filter((m) => m !== emotion))
    } else if (selectedMoods.length < 3) {
      setSelectedMoods([...selectedMoods, emotion])
    }
  }

  const createMixed = () => {
    if (selectedMoods.length >= 2) {
      onCreateMixed({ emotions: selectedMoods, style: selectedStyle })
      setSelectedMoods([])
      setIsOpen(false)
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex flex-col items-center gap-2 p-3 rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50 hover:bg-purple-100 transition-all duration-200"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
          <Plus className="w-8 h-8 text-purple-600" />
        </div>
        <span className="text-xs font-bold text-purple-600">Create Mixed</span>
      </button>
    )
  }

  return (
    <div className="col-span-3 p-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl border-2 border-purple-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-purple-800">Create Mixed Mood</h3>
        <button onClick={() => setIsOpen(false)} className="text-purple-600 hover:text-purple-800">
          <X className="w-5 h-5" />
        </button>
      </div>

      <p className="text-sm text-purple-700 mb-3">Select 2-3 emotions to combine:</p>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {EMOTIONS.map((emotion) => (
          <button
            key={emotion}
            onClick={() => toggleMood(emotion)}
            className={`p-2 rounded-lg text-xs font-bold transition-all ${
              selectedMoods.includes(emotion)
                ? "bg-purple-500 text-white"
                : "bg-white text-purple-600 hover:bg-purple-200"
            }`}
          >
            {EMOTION_NAMES[emotion]}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-purple-600">Selected: {selectedMoods.length}/3</span>
        <button
          onClick={createMixed}
          disabled={selectedMoods.length < 2}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            selectedMoods.length >= 2
              ? "bg-purple-500 text-white hover:bg-purple-600"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Create Mixed
        </button>
      </div>
    </div>
  )
}

export function MoodPanel({ selectedMood, onSelectMood }) {
  const [showAllStyles, setShowAllStyles] = useState(false)
  const [selectedStyle, setSelectedStyle] = useState("regular")

  if (!showAllStyles) {
    return (
      <div className="bg-white border-t border-gray-200 shadow-2xl max-h-96 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Heart className="w-6 h-6 text-pink-500 animate-pulse" />
            <p className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              How are you feeling today?
            </p>
            <Sparkles className="w-5 h-5 text-yellow-500 animate-bounce" />
          </div>

          {/* Regular Style Moods */}
          <div className="grid grid-cols-4 gap-4 place-items-center mb-6">
            {EMOTIONS.map((emotion) => (
              <div key={`regular-${emotion}`} className="flex flex-col items-center gap-2">
                <CustomMoodSticker
                  emotion={emotion}
                  style="regular"
                  isSelected={selectedMood?.emotion === emotion && selectedMood?.style === "regular"}
                  onClick={onSelectMood}
                />
                {/* <span
                  className="text-xs font-bold text-center leading-tight"
                  style={{ color: MOOD_COLORS[emotion].color }}
                >
                  {EMOTION_NAMES[emotion]}
                </span> */}
              </div>
            ))}
          </div>

          {/* More Styles Button */}
          <div className="text-center mb-4">
            <button
              onClick={() => setShowAllStyles(true)}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              ✨ Want other styles? Choose here! ✨
            </button>
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 rounded-2xl border-2 border-purple-200 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="text-2xl animate-spin">✨</div>
              <p className="text-sm font-bold text-purple-800 flex-1">
                Choose your mood! Regular style with all 8 emotions available! 📝💕
              </p>
              <div className="text-2xl animate-bounce">🎨</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white border-t border-gray-200 shadow-2xl max-h-96 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-pink-500 animate-pulse" />
            <p className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Choose Your Style!
            </p>
            <Sparkles className="w-5 h-5 text-yellow-500 animate-bounce" />
          </div>
          <button
            onClick={() => setShowAllStyles(false)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all"
          >
            ← Back to Regular
          </button>
        </div>

        {/* Style Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {STYLES.map((style) => (
            <button
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                selectedStyle === style
                  ? "bg-purple-500 text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {STYLE_NAMES[style]}
            </button>
          ))}
        </div>

        {/* Selected Style Moods */}
        <div className="grid grid-cols-4 gap-4 place-items-center mb-6">
          {EMOTIONS.map((emotion) => (
            <div key={`${selectedStyle}-${emotion}`} className="flex flex-col items-center gap-2">
              <CustomMoodSticker
                emotion={emotion}
                style={selectedStyle}
                isSelected={selectedMood?.emotion === emotion && selectedMood?.style === selectedStyle}
                onClick={onSelectMood}
              />
              <span
                className="text-xs font-bold text-center leading-tight"
                style={{ color: MOOD_COLORS[emotion].color }}
              >
                {EMOTION_NAMES[emotion]}
              </span>
            </div>
          ))}
        </div>

        <div className="p-4 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 rounded-2xl border-2 border-purple-200 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="text-2xl animate-spin">✨</div>
            <p className="text-sm font-bold text-purple-800 flex-1">
              All 8 emotions available in {STYLE_NAMES[selectedStyle]} style! Perfect for your diary! 📝💕
            </p>
            <div className="text-2xl animate-bounce">🎨</div>
          </div>
        </div>
      </div>
    </div>
  )
}
