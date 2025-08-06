import { motion } from "framer-motion"
import diaryBanner from "../assets/diary_banner.jpg"
import { useNavigate } from "react-router-dom"

const WelcomeHero = () => {

  const navigate = useNavigate()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  const handleStartClick = () => {
   navigate('/theme-selector')
  }

  return (
    <section className="relative w-full overflow-hidden h-[100vh] flex items-center justify-center">
      <img
        src={diaryBanner}
        alt="Memory Diary Background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      
      <div className="absolute inset-0 bg-black/40 -z-5"></div>
      
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.div
          className="flex flex-col items-center justify-center text-center gap-6"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white" variants={itemVariants}>
            Welcome to Memory Diary
          </motion.h1>
          <motion.p className="max-w-2xl text-lg text-white/90 md:text-xl leading-relaxed mt-4" variants={itemVariants}>
            Your personal space to capture life&apos;s beautiful moments.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center"
            variants={itemVariants}
          >
            <button
              className="h-12 px-8 text-base font-semibold bg-pink-600 hover:bg-pink-700 text-white rounded-md transition-colors duration-300"
              onClick={handleStartClick}
            >
              Let's Start
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default WelcomeHero