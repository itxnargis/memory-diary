import { useState, useEffect } from 'react';

const WelcomeHero = ({ onStart }) => {
  const [letterIndex, setLetterIndex] = useState(0);
  const text = "Memory Diary";
  
  useEffect(() => {
    if (letterIndex < text.length) {
      const timer = setTimeout(() => {
        setLetterIndex(letterIndex + 1);
      }, 150);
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
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50">
      
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      {/* Main content container */}
      <div className="relative h-full flex flex-col items-center justify-between px-6 py-12 sm:py-16">
        
        {/* Top section - Title */}
        <div className="flex-shrink-0 text-center pt-4 sm:pt-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-sky-600 mb-3 min-h-[1.2em]">
            {text.split('').map((char, i) => (
              <span 
                key={i}
                className={`inline-block transition-all duration-500 ${
                  i < letterIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
          <p className="text-stone-800 text-lg sm:text-base font-light max-w-[300px] text-center flex align-center">
            Your personal space for precious moments...
          </p>
        </div>

        {/* Center - Beautiful image */}
        <div className="flex-1 flex items-center justify-center w-full max-w-md py-8 px-4">
          <img 
            src="https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=800&q=80" 
            alt="Writing diary" 
            className="w-full h-auto max-h-[400px] object-contain rounded-2xl shadow-2xl"
            onError={(e) => {
              e.target.src = "https://images.pexels.com/photos/6373478/pexels-photo-6373478.jpeg?auto=compress&cs=tinysrgb&w=800";
            }}
          />
        </div>

        {/* Bottom section - CTA */}
        <div className="flex-shrink-0 text-center pb-4 sm:pb-8">
          <button
            onClick={handleStartClick}
            className="group bg-gradient-to-r from-sky-700 to-blue-700 text-white px-10 py-4 rounded-full text-base sm:text-lg font-light tracking-wide hover:from-sky-800 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 mb-4"
          >
            Start Writing
          </button>
          <p className="text-stone-600 text-xs tracking-widest uppercase">
            Begin your journey
          </p>
        </div>

      </div>

      <style>{`
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        button {
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          user-select: none;
        }

        @media (max-width: 640px) {
          html {
            font-size: 16px;
          }
        }

        @media (min-height: 700px) {
          .max-h-\[400px\] {
            max-height: 450px;
          }
        }
      `}</style>
    </div>
  );
};

export default WelcomeHero;