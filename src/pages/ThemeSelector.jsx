import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, ArrowLeft, BookOpen } from "lucide-react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"
import themes from "../data/themes"
import { Helmet } from "react-helmet-async"

const ThemeSelector = () => {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedTheme, setSelectedTheme] = useState(themes[0])
  const [isApplying, setIsApplying] = useState(false)
  const [direction, setDirection] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const loadedImagesRef = useRef(new Set())
  const imagesToLoadRef = useRef(new Set(themes.map(theme => theme.url)))

  useEffect(() => {
    let isMounted = true

    const preloadImages = () => {
      let loadedCount = 0

      themes.forEach(theme => {
        if (loadedImagesRef.current.has(theme.url)) {
          loadedCount++
          if (loadedCount === themes.length && isMounted) {
            setImagesLoaded(true)
          }
          return
        }

        const img = new Image()
        img.src = theme.url
        img.onload = () => {
          if (!isMounted) return
          loadedImagesRef.current.add(theme.url)
          loadedCount++
          if (loadedCount === themes.length) {
            setImagesLoaded(true)
          }
        }
        img.onerror = () => {
          if (!isMounted) return
          console.warn(`Failed to load image: ${theme.url}`)
          loadedImagesRef.current.add(theme.url)
          loadedCount++
          if (loadedCount === themes.length) {
            setImagesLoaded(true)
          }
        }
      })

      if (loadedCount === themes.length && isMounted) {
        setImagesLoaded(true)
      }
    }

    preloadImages()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    const nextIndex = (currentIndex + 1) % themes.length
    const prevIndex = (currentIndex - 1 + themes.length) % themes.length

    const imagesToPreload = [
      themes[nextIndex].url,
      themes[prevIndex].url,
    ]

    imagesToPreload.forEach(url => {
      if (!loadedImagesRef.current.has(url)) {
        const img = new Image()
        img.src = url
        img.onload = () => loadedImagesRef.current.add(url)
        img.onerror = () => loadedImagesRef.current.add(url)
      }
    })
  }, [currentIndex])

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

  useEffect(() => {
    const savedTheme = localStorage.getItem("selectedTheme")
    if (savedTheme) {
      navigate("/diary")
    }
  }, [])

  return (
    <>
      <Helmet>
        <title>Select Theme | Memory Diary</title>
        <meta
          name="description"
          content="Choose your personalized theme for Memory Diary."
        />
      </Helmet>
      <section className="relative w-full min-h-screen overflow-hidden bg-neutral-50">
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

        {!imagesLoaded && (
          <div className="absolute inset-0 bg-neutral-50 z-50 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-sky-600/30 border-t-sky-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sky-600 font-medium">Loading themes...</p>
            </div>
          </div>
        )}

        <div className={`relative z-10 flex flex-col min-h-screen ${!imagesLoaded ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}`}>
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

          <div className="flex-1 flex items-center justify-center px-4 md:px-6 py-8">
            <div className="max-w-4xl w-full">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl">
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

                <div className="flex items-center justify-between mb-10 max-w-md mx-auto">
                  <button
                    onClick={prevTheme}
                    className="flex items-center justify-center w-12 h-12 bg-neutral-100 hover:bg-neutral-200 rounded-full transition-colors duration-200"
                  >
                    <ChevronLeft className="w-5 h-5 text-sky-600" />
                  </button>

                  <div className="flex items-center gap-2 overflow-x-auto max-w-[200px] md:max-w-xs px-2">
                    {themes.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setDirection(index > currentIndex ? 1 : -1)
                          setCurrentIndex(index)
                          setSelectedTheme(themes[index])
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-200 flex-shrink-0 ${index === currentIndex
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

                <div className="text-center mb-8">
                  <span className="text-sm text-neutral-500 font-medium">
                    {currentIndex + 1} of {themes.length}
                  </span>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={handleApplyTheme}
                    disabled={isApplying || !imagesLoaded}
                    className="px-8 py-3 bg-sky-800 hover:bg-sky-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isApplying ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span className="hidden sm:inline">Applying...</span>
                        <span className="sm:hidden">Applying...</span>
                      </span>
                    ) : !imagesLoaded ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span className="hidden sm:inline">Loading...</span>
                        <span className="sm:hidden">Loading...</span>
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
    </>
  )
}

export default ThemeSelector