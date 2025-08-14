"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, ArrowLeft } from "lucide-react"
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
      url: "/themes/theme3.jpeg",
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
      id: 17,
      name: "Theme 17",
      url: "/themes/theme17.jpg",
      description: "Perfect theme 17",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedTheme, setSelectedTheme] = useState(themes[0])
  const [isApplying, setIsApplying] = useState(false)

  const nextTheme = () => {
    const newIndex = (currentIndex + 1) % themes.length
    setCurrentIndex(newIndex)
    setSelectedTheme(themes[newIndex])
  }

  const prevTheme = () => {
    const newIndex = (currentIndex - 1 + themes.length) % themes.length
    setCurrentIndex(newIndex)
    setSelectedTheme(themes[newIndex])
  }

  const handleApplyTheme = async () => {
    setIsApplying(true)
    try {
      // Save to backend
      await apiService.saveUserTheme(selectedTheme)

      // Save to localStorage as fallback
      localStorage.setItem("selectedTheme", JSON.stringify(selectedTheme))

      // Navigate back to diary
      navigate("/diary")
    } catch (error) {
      console.error("Failed to save theme:", error)
      // Still save locally if backend fails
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
    enter: { x: "-100%", opacity: 0 },
    center: { x: "0%", opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait" custom={currentIndex}>
          <motion.img
            key={selectedTheme.id}
            src={selectedTheme.url}
            alt={selectedTheme.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              imageRendering: "auto",
            }}
            custom={currentIndex}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between p-4 sm:p-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3 py-2 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-lg text-white transition-all duration-200 font-medium"
          >
            <ArrowLeft size={18} />
            <span className="text-sm">Back</span>
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-white text-center">Choose Your Theme</h1>
          <div className="w-16"></div>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 sm:px-6">
          <motion.div className="max-w-4xl w-full" initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-center"
              variants={itemVariants}
            >
              <motion.h2
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4"
                variants={itemVariants}
              >
                {selectedTheme.name}
              </motion.h2>

              <motion.p className="text-base sm:text-lg text-white/90 mb-6 sm:mb-8" variants={itemVariants}>
                {selectedTheme.description}
              </motion.p>

              <motion.div
                className="flex items-center justify-center gap-4 sm:gap-8 mb-6 sm:mb-8"
                variants={itemVariants}
              >
                <button
                  onClick={prevTheme}
                  className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 rounded-full transition-all duration-200 hover:scale-105"
                >
                  <ChevronLeft size={20} className="text-white" />
                </button>

                <div className="flex items-center gap-1 sm:gap-2 max-w-xs overflow-x-auto">
                  {themes.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentIndex(index)
                        setSelectedTheme(themes[index])
                      }}
                      className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 flex-shrink-0 ${
                        index === currentIndex ? "bg-white scale-125" : "bg-white/50 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextTheme}
                  className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 rounded-full transition-all duration-200 hover:scale-105"
                >
                  <ChevronRight size={20} className="text-white" />
                </button>
              </motion.div>

              <motion.button
                onClick={handleApplyTheme}
                disabled={isApplying}
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                variants={itemVariants}
                whileHover={{ scale: isApplying ? 1 : 1.05 }}
                whileTap={{ scale: isApplying ? 1 : 0.95 }}
              >
                {isApplying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Applying...
                  </>
                ) : (
                  <>
                    <Check size={18} />
                    Apply This Theme
                  </>
                )}
              </motion.button>
            </motion.div>

            <motion.div className="text-center mt-4 sm:mt-6" variants={itemVariants}>
              <span className="text-white/70 text-sm">
                {currentIndex + 1} of {themes.length} themes
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ThemeSelector
