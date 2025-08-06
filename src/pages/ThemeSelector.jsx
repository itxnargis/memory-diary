import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom" 

const ThemeSelector = () => {
  const navigate = useNavigate()

  const themes = [
    {
      id: 1,
      name: "Theme 1",
      url: "/themes/theme1.png", 
      description: "Beautiful theme 1"
    },
    {
      id: 2,
      name: "Theme 2",
      url: "/themes/theme2.webp",
      description: "Stunning theme 2"
    },
    {
      id: 3,
      name: "Theme 3",
      url: "/themes/theme3.jpeg",
      description: "Gorgeous theme 3"
    },
    {
      id: 4,
      name: "Theme 4",
      url: "/themes/theme4.jpeg",
      description: "Amazing theme 4"
    },
    {
      id: 5,
      name: "Theme 5",
      url: "/themes/theme5.jpg",
      description: "Lovely theme 5"
    },
    {
      id: 6,
      name: "Theme 6",
      url: "/themes/theme6.jpg",
      description: "Perfect theme 6"
    },
    {
      id: 7,
      name: "Theme 7",
      url: "/themes/theme7.jpg", 
      description: "Beautiful theme 1"
    },
    {
      id: 8,
      name: "Theme 8",
      url: "/themes/theme8.jpg",
      description: "Stunning theme 8"
    },
    {
      id: 9,
      name: "Theme 9",
      url: "/themes/theme9.jpg",
      description: "Gorgeous theme 9"
    },
    {
      id: 10,
      name: "Theme 10",
      url: "/themes/theme10.jpg",
      description: "Amazing theme 10"
    },
    {
      id: 11,
      name: "Theme 11",
      url: "/themes/theme11.jpg",
      description: "Lovely theme 11"
    },
    {
      id: 12,
      name: "Theme 12",
      url: "/themes/theme12.jpg",
      description: "Perfect theme 12"
    },
    {
      id: 13,
      name: "Theme 13",
      url: "/themes/theme13.jpg", 
      description: "Beautiful theme 13"
    },
    {
      id: 14,
      name: "Theme 14",
      url: "/themes/theme14.jpg",
      description: "Stunning theme 14"
    },
    {
      id: 15,
      name: "Theme 15",
      url: "/themes/theme15.jpg",
      description: "Gorgeous theme 15"
    },
    {
      id: 16,
      name: "Theme 16",
      url: "/themes/theme16.jpg",
      description: "Amazing theme 16"
    },
    {
      id: 17,
      name: "Theme 17",
      url: "/themes/theme17.jpg",
      description: "Perfect theme 17"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedTheme, setSelectedTheme] = useState(themes[0])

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

  const handleApplyTheme = () => {
    localStorage.setItem('selectedTheme', JSON.stringify(selectedTheme))
    navigate('/diary') 
  }

  const handleBack = () => {
    navigate("/") 
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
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
        <div className="absolute inset-0 bg-black/450"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between p-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-black hover:text-pink-300 transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
          <h1 className="text-2xl font-bold text-black">Choose Your Theme</h1>
          <div></div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6">
          <motion.div
            className="max-w-4xl w-full"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div
              className="bg-black/10 backdrop-blur-md rounded-2xl p-8 text-center"
              variants={itemVariants}
            >
              <motion.h2
                className="text-3xl md:text-4xl font-bold text-black mb-4"
                variants={itemVariants}
              >
                {selectedTheme.name}
              </motion.h2>

              <motion.p
                className="text-lg text-black/90 mb-8"
                variants={itemVariants}
              >
                {selectedTheme.description}
              </motion.p>

              <motion.div
                className="flex items-center justify-center gap-8 mb-8"
                variants={itemVariants}
              >
                <button
                  onClick={prevTheme}
                  className="flex items-center justify-center w-12 h-12 bg-black/20 hover:bg-black/30 rounded-full transition-all duration-200 hover:scale-105"
                >
                  <ChevronLeft size={24} className="text-black" />
                </button>

                <div className="flex items-center gap-2">
                  {themes.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentIndex(index)
                        setSelectedTheme(themes[index])
                      }}
                      className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentIndex
                          ? "bg-white scale-125"
                          : "bg-black/50 hover:bg-black/70"
                        }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextTheme}
                  className="flex items-center justify-center w-12 h-12 bg-black/20 hover:bg-black/30 rounded-full transition-all duration-200 hover:scale-105"
                >
                  <ChevronRight size={24} className="text-black" />
                </button>
              </motion.div>

              <motion.button
                onClick={handleApplyTheme}
                className="inline-flex items-center gap-2 px-8 py-4 bg-pink-600 hover:bg-pink-700 text-black font-semibold rounded-lg transition-all duration-200 hover:scale-105 shadow-lg"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Check size={20} />
                Apply This Theme
              </motion.button>
            </motion.div>

            <motion.div
              className="text-center mt-6"
              variants={itemVariants}
            >
              <span className="text-black/70">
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
