"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, ArrowLeft, BookOpen } from "lucide-react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"

const ThemeSelector = () => {
  const navigate = useNavigate()

  const themes = [
    {
      id: 1,
      name: "Theme 1",
      url: "/themes/theme1.png",
      description: "Beautiful theme 1",
    },
    {
      id: 2,
      name: "Theme 2",
      url: "/themes/theme2.webp",
      description: "Stunning theme 2",
    },
    {
      id: 3,
      name: "Theme 3",
      url: "/themes/theme3.jpg",
      description: "Gorgeous theme 3",
    },
    {
      id: 4,
      name: "Theme 4",
      url: "/themes/theme4.jpeg",
      description: "Amazing theme 4",
    },
    {
      id: 5,
      name: "Theme 5",
      url: "/themes/theme5.jpg",
      description: "Lovely theme 5",
    },
    {
      id: 6,
      name: "Theme 6",
      url: "/themes/theme6.jpg",
      description: "Perfect theme 6",
    },
    {
      id: 7,
      name: "Theme 7",
      url: "/themes/theme7.jpg",
      description: "Beautiful theme 7",
    },
    {
      id: 8,
      name: "Theme 8",
      url: "/themes/theme8.jpg",
      description: "Stunning theme 8",
    },
    {
      id: 9,
      name: "Theme 9",
      url: "/themes/theme9.jpg",
      description: "Gorgeous theme 9",
    },
    {
      id: 10,
      name: "Theme 10",
      url: "/themes/theme10.jpg",
      description: "Amazing theme 10",
    },
    {
      id: 11,
      name: "Theme 11",
      url: "/themes/theme11.jpg",
      description: "Lovely theme 11",
    },
    {
      id: 12,
      name: "Theme 12",
      url: "/themes/theme12.jpg",
      description: "Perfect theme 12",
    },
    {
      id: 13,
      name: "Theme 13",
      url: "/themes/theme13.jpg",
      description: "Beautiful theme 13",
    },
    {
      id: 14,
      name: "Theme 14",
      url: "/themes/theme14.jpg",
      description: "Stunning theme 14",
    },
    {
      id: 15,
      name: "Theme 15",
      url: "/themes/theme15.jpg",
      description: "Gorgeous theme 15",
    },
    {
      id: 16,
      name: "Theme 16",
      url: "/themes/theme16.jpg",
      description: "Amazing theme 16",
    },
     {
      id: 18,
      name: "Theme 18",
      url: "/themes/theme18.jpg",
      description: "Perfect theme 18",
    },
     {
      id: 19,
      name: "Theme 19",
      url: "/themes/theme19.jpg",
      description: "Perfect theme 19",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedTheme, setSelectedTheme] = useState(themes[0])
  const [isApplying, setIsApplying] = useState(false)
  const [direction, setDirection] = useState(0)

  const nextTheme = () => {
    setDirection(1)
    const newIndex = (currentIndex + 1) % themes.length
    setCurrentIndex(newIndex)
    setSelectedTheme(themes[newIndex])
  }

  const prevTheme = () => {
    setDirection(-1)
    const newIndex = (currentIndex - 1 + themes.length) % themes.length
    setCurrentIndex(newIndex)
    setSelectedTheme(themes[newIndex])
  }

  const handleApplyTheme = async () => {
    setIsApplying(true)
    try {
      await apiService.saveUserTheme(selectedTheme)
      localStorage.setItem("selectedTheme", JSON.stringify(selectedTheme))
      navigate("/diary")
    } catch (error) {
      console.error("Failed to save theme:", error)
      localStorage.setItem("selectedTheme", JSON.stringify(selectedTheme))
      navigate("/diary")
    } finally {
      setIsApplying(false)
    }
  }

  const handleBack = () => {
    navigate("/diary")
  }

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: "0%",
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  }

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-neutral-50">
      {/* Background Image */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={selectedTheme.id}
            src={selectedTheme.url}
            alt={selectedTheme.name}
            className="absolute inset-0 w-full h-full object-cover"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sky-600 transition-colors duration-200 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">Back to Diary</span>
            <span className="text-sm font-medium sm:hidden">Back</span>
          </button>
          
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-white" />
            <h1 className="text-lg md:text-xl font-semibold text-white">
              <span className="hidden sm:inline">Choose Your Theme</span>
              <span className="sm:hidden">Select Theme</span>
            </h1>
          </div>
          
          <div className="w-24"></div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-4 md:px-6 py-8">
          <div className="max-w-4xl w-full">
            {/* Theme Card */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
              {/* Theme Info */}
              <div className="text-center mb-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedTheme.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-3xl md:text-4xl font-bold text-sky-600 mb-3">
                      {selectedTheme.name}
                    </h2>
                    <p className="text-lg text-neutral-600">
                      {selectedTheme.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mb-10 max-w-md mx-auto">
                <button
                  onClick={prevTheme}
                  className="flex items-center justify-center w-12 h-12 bg-neutral-100 hover:bg-neutral-200 rounded-full transition-colors duration-200"
                >
                  <ChevronLeft className="w-5 h-5 text-sky-600" />
                </button>

                {/* Dots */}
                <div className="flex items-center gap-2 overflow-x-auto max-w-[200px] md:max-w-xs px-2">
                  {themes.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setDirection(index > currentIndex ? 1 : -1)
                        setCurrentIndex(index)
                        setSelectedTheme(themes[index])
                      }}
                      className={`w-2 h-2 rounded-full transition-all duration-200 flex-shrink-0 ${
                        index === currentIndex 
                          ? "bg-sky-600 w-8" 
                          : "bg-neutral-300 hover:bg-neutral-400"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextTheme}
                  className="flex items-center justify-center w-12 h-12 bg-neutral-100 hover:bg-neutral-200 rounded-full transition-colors duration-200"
                >
                  <ChevronRight className="w-5 h-5 text-sky-600" />
                </button>
              </div>

              {/* Counter */}
              <div className="text-center mb-8">
                <span className="text-sm text-neutral-500 font-medium">
                  {currentIndex + 1} of {themes.length}
                </span>
              </div>

              {/* Apply Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleApplyTheme}
                  disabled={isApplying}
                  className="px-8 py-3 bg-sky-800 hover:bg-sky-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isApplying ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span className="hidden sm:inline">Applying...</span>
                      <span className="sm:hidden">Applying...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span className="hidden sm:inline">Apply This Theme</span>
                      <span className="sm:hidden">Apply</span>
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ThemeSelector