import { useState, useEffect } from 'react';
import { Sparkles, Music, BookOpen, Pen, Star } from 'lucide-react';
import { Helmet } from "react-helmet-async";

const WelcomeHero = ({ onStart }) => {
  const [letterIndex, setLetterIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const text = "Memory Diary";

  useEffect(() => {
    setIsVisible(true);
    if (letterIndex < text.length) {
      const timer = setTimeout(() => {
        setLetterIndex(letterIndex + 1);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [letterIndex]);

  const handleStartClick = async () => {
    try {
      const savedTheme = localStorage.getItem("selectedTheme")

      if (savedTheme) {
        window.location.href = "/diary"
      } else {
        window.location.href = "/theme-selector"
      }
    } catch {
      window.location.href = "/diary"
    }
  }

  return (
    <>
      yourdomain
      <Helmet>
        <title>Memory Diary – Free Online Digital Journal App</title>

        <meta
          name="description"
          content="Memory Diary is a free online digital journal where you can write daily memories, add photos, track moods, and relive special moments beautifully."
        />
        <meta
          name="keywords"
          content="digital diary, online journal, personal diary app, memory journal, daily journal app, free diary website"
        />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://.com/" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Memory Diary – Free Online Digital Journal App" />
        <meta
          property="og:description"
          content="Write your memories, add photos, track moods, and build your personal timeline."
        /><meta property="og:url" content="https://memory-diary-opal.vercel.app/" />
        <meta property="og:image" content="https://memory-diary-opal.vercel.app/memory-home.jpeg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Memory Diary – Free Online Digital Journal App" />
        <meta
          name="twitter:description"
          content="A beautiful and private digital diary for your daily memories."
        />
        <meta name="twitter:image" content="https://memory-diary-opal.vercel.app/memory-home.jpeg" />
      </Helmet>

      <div className="relative w-full h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 overflow-hidden">

        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `
          linear-gradient(rgb(3, 105, 161) 1px, transparent 1px),
          linear-gradient(90deg, rgb(3, 105, 161) 1px, transparent 1px)
        `,
          backgroundSize: '80px 80px'
        }}></div>

        <div className="absolute top-20 left-10 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-100/20 rounded-full blur-3xl animate-pulse-slow"></div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <div className="text-[20vw] sm:text-[18vw] md:text-[16vw] font-bold text-sky-100/30 tracking-tighter leading-none animate-pulse-slower">
            Memory
          </div>
        </div>

        <div className="absolute top-8 left-8 sm:top-12 sm:left-12 animate-float opacity-20">
          <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-sky-400" strokeWidth={1.5} />
        </div>

        <div className="absolute top-16 right-12 sm:top-20 sm:right-16 animate-float-delayed opacity-20">
          <Pen className="w-10 h-10 sm:w-14 sm:h-14 text-cyan-400" strokeWidth={1.5} />
        </div>

        <div className="absolute bottom-16 left-16 sm:bottom-20 sm:left-20 animate-float-slow opacity-20">
          <Star className="w-10 h-10 sm:w-12 sm:h-12 text-sky-400" strokeWidth={1.5} />
        </div>

        <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 animate-float opacity-20">
          <Music className="w-11 h-11 sm:w-14 sm:h-14 text-cyan-400" strokeWidth={1.5} />
        </div>

        <div className="absolute top-1/4 left-1/4 animate-twinkle opacity-30">
          <div className="w-2 h-2 bg-sky-400 rounded-full"></div>
        </div>
        <div className="absolute top-1/3 right-1/4 animate-twinkle-delayed opacity-30">
          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-twinkle opacity-30" style={{ animationDelay: '1s' }}>
          <div className="w-2 h-2 bg-sky-300 rounded-full"></div>
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-twinkle-delayed opacity-30" style={{ animationDelay: '1.5s' }}>
          <div className="w-2 h-2 bg-cyan-300 rounded-full"></div>
        </div>

        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-sky-200/40 rounded-tl-3xl"></div>
        <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-cyan-200/40 rounded-tr-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-sky-200/40 rounded-bl-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-cyan-200/40 rounded-br-3xl"></div>

        <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 py-6 z-10 gap-3 sm:gap-4">

          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-2">
              {text.split('').map((char, i) => (
                <span
                  key={i}
                  className={`inline-block bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-600 bg-clip-text text-transparent transition-all duration-500 ${i < letterIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg font-light animate-fade-in-delayed">
              Your personal space for precious moments
            </p>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-2 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=800&q=80"
                    alt="Writing diary"
                    className="w-full h-auto max-w-[240px] sm:max-w-[320px] md:max-w-[380px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = "https://images.pexels.com/photos/6373478/pexels-photo-6373478.jpeg?auto=compress&cs=tinysrgb&w=800";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-900/20 to-transparent rounded-2xl"></div>
                </div>
              </div>

              {/* <div className="absolute -top-2.5 -right-2.5 sm:-top-3 sm:-right-3 bg-white/95 backdrop-blur-sm rounded-full p-2 sm:p-2.5 shadow-lg animate-bounce-slow">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500" fill="currentColor" />
            </div>
            <div className="absolute -bottom-2.5 -left-2.5 sm:-bottom-3 sm:-left-3 bg-white/95 backdrop-blur-sm rounded-full p-2 sm:p-2.5 shadow-lg animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600" />
            </div> */}
            </div>
          </div>

          <p className={`text-[11px] sm:text-xs text-gray-500 text-center max-w-sm leading-relaxed font-light px-6 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Capture life with photos, moods, and music. Build your personal timeline and relive special moments beautifully.
          </p>

          <div className={`text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button
              onClick={handleStartClick}
              className="group relative bg-gradient-to-r from-sky-600 to-cyan-600 text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-medium tracking-wide hover:from-sky-700 hover:to-cyan-700 transition-all duration-500 shadow-lg shadow-sky-200/50 hover:shadow-xl hover:shadow-sky-300/60 active:scale-95 hover:scale-105 mb-1.5 overflow-hidden"
            >
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <span className="relative flex items-center gap-2">
                Start Writing
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
              </span>
            </button>
            <p className="text-gray-400 text-[10px] tracking-widest uppercase font-light">
              Begin your journey today
            </p>
          </div>
        </div>

        <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        button {
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          user-select: none;
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          50% {
            transform: translate(20px, -20px) rotate(5deg);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          50% {
            transform: translate(-25px, 15px) rotate(-5deg);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          50% {
            transform: translate(15px, -25px) rotate(3deg);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.3;
          }
        }

        @keyframes pulse-slower {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.15;
            transform: scale(1.02);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.5);
          }
        }

        @keyframes twinkle-delayed {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.3);
          }
        }

        .animate-float {
          animation: float 25s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 30s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 35s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 8s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }

        .animate-twinkle-delayed {
          animation: twinkle-delayed 4s ease-in-out infinite;
        }

        .animate-fade-in-delayed {
          animation: fadeIn 1s ease-out 0.5s both;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 640px) {
          html {
            font-size: 16px;
          }
        }
      `}</style>
      </div>
    </>
  );
};

export default WelcomeHero;