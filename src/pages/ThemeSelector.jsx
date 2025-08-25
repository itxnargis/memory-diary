"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, ArrowLeft, BookOpen, Heart, Star } from "lucide-react"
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const decorativeElements = [
    { icon: Heart, position: "top-4 left-4", delay: 0.5 },
    { icon: Star, position: "top-8 right-8", delay: 0.7 },
    { icon: BookOpen, position: "bottom-8 left-8", delay: 0.9 },
  ]

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image with Overlay */}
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>
      </div>

      {/* Decorative Floating Elements */}
      {decorativeElements.map((elem, index) => (
        <motion.div
          key={index}
          className={`absolute ${elem.position} text-white/20 hidden sm:block`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: elem.delay, duration: 0.5 }}
        >
          <elem.icon size={24} className="animate-pulse" />
        </motion.div>
      ))}

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <motion.div 
          className="flex items-center justify-between p-3 sm:p-4 md:p-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.button
            onClick={handleBack}
            className="flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-lg hover:bg-white/20 rounded-xl text-white transition-all duration-300 font-medium shadow-lg border border-white/10"
            whileHover={{ scale: 1.05, x: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="text-xs sm:text-sm hidden sm:inline">Back to Diary</span>
            <span className="text-xs sm:text-sm sm:hidden">Back</span>
          </motion.button>
          
          <div className="flex items-center gap-2">
            <BookOpen size={18} className="text-white/90 sm:w-5 sm:h-5" />
            <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white text-center bg-gradient-to-r from-white to-white/80 bg-clip-text">
              <span className="hidden sm:inline">Choose Your Diary Theme</span>
              <span className="sm:hidden">Choose Theme</span>
            </h1>
          </div>
          <div className="w-12 sm:w-16 md:w-20"></div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-3 sm:px-4 md:px-6 py-2 sm:py-4">
          <motion.div 
            className="max-w-4xl w-full" 
            initial="hidden" 
            animate="visible" 
            variants={containerVariants}
          >
            {/* Theme Preview Card */}
            <motion.div
              className="relative bg-gradient-to-br from-white/15 via-white/10 to-white/5 backdrop-blur-2xl rounded-3xl sm:rounded-[2rem] p-4 sm:p-6 md:p-8 lg:p-10 text-center border-2 border-white/20 shadow-2xl overflow-hidden"
              variants={itemVariants}
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.10) 50%, rgba(255,255,255,0.05) 100%)',
                backdropFilter: 'blur(40px)',
              }}
            >
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-200/20 via-transparent to-rose-200/20 animate-pulse"></div>
                <div className="absolute top-4 left-4 w-2 h-2 bg-white/30 rounded-full animate-bounce"></div>
                <div className="absolute top-8 right-6 w-1 h-1 bg-white/40 rounded-full animate-ping"></div>
                <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-white/20 rounded-full animate-pulse"></div>
              </div>

              {/* Elegant diary-style decorative frame */}
              <div className="absolute top-3 left-3 w-6 h-6 sm:w-8 sm:h-8">
                <div className="w-full h-full border-l-3 border-t-3 border-amber-300/40 rounded-tl-2xl"></div>
                <div className="absolute -top-1 -left-1 w-2 h-2 bg-amber-400/30 rounded-full"></div>
              </div>
              <div className="absolute top-3 right-3 w-6 h-6 sm:w-8 sm:h-8">
                <div className="w-full h-full border-r-3 border-t-3 border-amber-300/40 rounded-tr-2xl"></div>
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400/30 rounded-full"></div>
              </div>
              <div className="absolute bottom-3 left-3 w-6 h-6 sm:w-8 sm:h-8">
                <div className="w-full h-full border-l-3 border-b-3 border-amber-300/40 rounded-bl-2xl"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-amber-400/30 rounded-full"></div>
              </div>
              <div className="absolute bottom-3 right-3 w-6 h-6 sm:w-8 sm:h-8">
                <div className="w-full h-full border-r-3 border-b-3 border-amber-300/40 rounded-br-2xl"></div>
                <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-amber-400/30 rounded-full"></div>
              </div>

              <motion.div
                className="mb-6 sm:mb-8 relative z-10"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center gap-2 mb-4">
                  <motion.div 
                    className="w-1 h-1 bg-amber-300/80 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  ></motion.div>
                  <motion.div 
                    className="w-3 h-0.5 bg-gradient-to-r from-amber-300/60 to-rose-300/60 rounded-full"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  ></motion.div>
                  <motion.div 
                    className="w-1 h-1 bg-rose-300/80 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  ></motion.div>
                </div>
                <motion.h2 
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 font-serif bg-gradient-to-r from-white via-amber-100 to-white bg-clip-text text-transparent drop-shadow-lg"
                  whileHover={{ scale: 1.02 }}
                >
                  {selectedTheme.name}
                </motion.h2>
                <motion.p 
                  className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 italic px-2 font-light tracking-wide leading-relaxed"
                  whileHover={{ scale: 1.01 }}
                >
                  "{selectedTheme.description}"
                </motion.p>
                
                {/* Personal touch elements */}
                <div className="flex justify-center items-center gap-4 mt-4">
                  <motion.div 
                    className="flex items-center gap-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Heart size={12} className="text-rose-300/70 fill-current" />
                    <span className="text-xs text-white/60 font-medium">Personal</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Star size={12} className="text-amber-300/70 fill-current" />
                    <span className="text-xs text-white/60 font-medium">Unique</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    <BookOpen size={12} className="text-blue-300/70" />
                    <span className="text-xs text-white/60 font-medium">Your Story</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Navigation Controls */}
              <motion.div
                className="flex items-center justify-between mb-6 sm:mb-8 lg:mb-10 max-w-sm sm:max-w-md lg:max-w-lg mx-auto relative z-10"
                variants={itemVariants}
              >
                <motion.button
                  onClick={prevTheme}
                  className="group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-white/15 to-white/5 hover:from-white/25 hover:to-white/10 rounded-2xl transition-all duration-500 border-2 border-white/20 backdrop-blur-sm shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.1, rotate: -8, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronLeft size={20} className="text-white group-hover:text-amber-100 sm:w-6 sm:h-6 transition-colors duration-300" />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-400/0 to-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>

                {/* Enhanced Page Indicators with numbers */}
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-center gap-1.5 sm:gap-2 max-w-[180px] sm:max-w-[220px] md:max-w-xs overflow-x-auto px-2">
                    {themes.map((_, index) => (
                      <motion.button
                        key={index}
                        onClick={() => {
                          setCurrentIndex(index)
                          setSelectedTheme(themes[index])
                        }}
                        className={`relative w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-500 flex-shrink-0 group ${
                          index === currentIndex 
                            ? "bg-gradient-to-r from-amber-300 to-amber-500 scale-150 shadow-lg shadow-amber-400/50" 
                            : "bg-white/40 hover:bg-white/70 hover:scale-125"
                        }`}
                        whileHover={{ scale: index === currentIndex ? 1.5 : 1.3 }}
                        whileTap={{ scale: 0.8 }}
                      >
                        {index === currentIndex && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-200 to-amber-400"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>
                  <motion.div 
                    className="text-white/70 text-xs font-medium bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Theme {currentIndex + 1} of {themes.length}
                  </motion.div>
                </div>

                <motion.button
                  onClick={nextTheme}
                  className="group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-white/15 to-white/5 hover:from-white/25 hover:to-white/10 rounded-2xl transition-all duration-500 border-2 border-white/20 backdrop-blur-sm shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.1, rotate: 8, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronRight size={20} className="text-white group-hover:text-amber-100 sm:w-6 sm:h-6 transition-colors duration-300" />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-l from-amber-400/0 to-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </motion.div>

              {/* Apply Button */}
              <motion.button
                onClick={handleApplyTheme}
                disabled={isApplying}
                className="relative inline-flex items-center gap-2 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-amber-100 via-amber-200 to-yellow-100 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 text-amber-900 font-bold rounded-2xl sm:rounded-3xl transition-all duration-500 shadow-2xl shadow-amber-500/30 hover:shadow-amber-500/50 disabled:opacity-60 disabled:cursor-not-allowed border-2 border-amber-300/50 text-sm sm:text-base md:text-lg group overflow-hidden backdrop-blur-sm"
                variants={itemVariants}
                whileHover={{ 
                  scale: isApplying ? 1 : 1.08, 
                  y: isApplying ? 0 : -2,
                  boxShadow: "0 25px 50px rgba(245, 158, 11, 0.4)" 
                }}
                whileTap={{ scale: isApplying ? 1 : 0.95 }}
              >
                {/* Animated background shimmer */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                {isApplying ? (
                  <>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 border-3 border-amber-600/40 border-t-amber-800 rounded-full animate-spin"></div>
                    <span className="font-bold">Applying Your Personal Theme...</span>
                  </>
                ) : (
                  <>
                    <motion.div
                      className="relative"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Check size={18} className="sm:w-5 sm:h-5 text-amber-800" />
                    </motion.div>
                    <span className="hidden sm:inline font-bold">Make This My Personal Diary Theme</span>
                    <span className="sm:hidden font-bold">Make This Mine</span>
                  </>
                )}
              </motion.button>
            </motion.div>

            {/* Counter and Diary Note */}
            <motion.div 
              className="text-center mt-4 sm:mt-6 md:mt-8 space-y-3" 
              variants={itemVariants}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-lg rounded-2xl border border-white/20 shadow-lg">
                <motion.div 
                  className="w-2 h-2 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                ></motion.div>
                <span className="text-white/80 text-sm sm:text-base font-semibold tracking-wide">
                  Chapter {currentIndex + 1} of {themes.length}
                </span>
                <motion.div 
                  className="w-2 h-2 bg-gradient-to-r from-rose-400 to-purple-400 rounded-full"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                ></motion.div>
              </div>
              <motion.p 
                className="text-white/60 text-sm sm:text-base italic hidden sm:block px-4 font-light leading-relaxed max-w-md mx-auto"
                animate={{ opacity: [0.6, 0.8, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                "Choose the theme that speaks to your soul and makes every page of your diary a work of art"
              </motion.p>
              <motion.div 
                className="flex justify-center items-center gap-6 mt-4 sm:hidden"
                variants={itemVariants}
              >
                <div className="flex items-center gap-1">
                  <Heart size={14} className="text-rose-300/60 fill-current" />
                  <span className="text-xs text-white/50">Personal</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-amber-300/60 fill-current" />
                  <span className="text-xs text-white/50">Unique</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Safe Area for Mobile */}
        <div className="h-2 sm:h-4 pb-safe"></div>
      </div>
    </section>
  )
}

export default ThemeSelector