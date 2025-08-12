import { useNavigate } from 'react-router-dom';

const WelcomeHero = () => {
  const navigate = useNavigate();
  const handleStartClick = () => {
    navigate('/theme-selector');
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('data:image/svg+xml,${encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080">
              <defs>
                <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style="stop-color:#87CEEB;stop-opacity:1" />
                  <stop offset="70%" style="stop-color:#98D8E8;stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#F0F8FF;stop-opacity:1" />
                </linearGradient>
                <linearGradient id="deskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:#8B4513;stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#A0522D;stop-opacity:1" />
                </linearGradient>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.3"/>
                </filter>
              </defs>
              
              <!-- Sky background -->
              <rect width="1920" height="1080" fill="url(#skyGradient)"/>
              
              <!-- Soft clouds -->
              <ellipse cx="300" cy="200" rx="120" ry="40" fill="white" opacity="0.7"/>
              <ellipse cx="280" cy="180" rx="80" ry="30" fill="white" opacity="0.8"/>
              <ellipse cx="320" cy="190" rx="60" ry="25" fill="white" opacity="0.6"/>
              
              <ellipse cx="1400" cy="150" rx="100" ry="35" fill="white" opacity="0.6"/>
              <ellipse cx="1420" cy="140" rx="70" ry="25" fill="white" opacity="0.7"/>
              
              <!-- Window frame -->
              <rect x="100" y="100" width="800" height="600" fill="#2F1B14" rx="10"/>
              <rect x="120" y="120" width="760" height="560" fill="#87CEEB" opacity="0.8"/>
              
              <!-- Wooden desk surface -->
              <polygon points="0,700 1920,650 1920,1080 0,1080" fill="url(#deskGradient)"/>
              
              <!-- Wood grain texture -->
              <line x1="0" y1="720" x2="1920" y2="670" stroke="#654321" stroke-width="2" opacity="0.3"/>
              <line x1="0" y1="750" x2="1920" y2="700" stroke="#654321" stroke-width="1" opacity="0.2"/>
              <line x1="0" y1="800" x2="1920" y2="750" stroke="#654321" stroke-width="2" opacity="0.3"/>
              
              <!-- Open diary/journal book -->
              <g filter="url(#shadow)">
                <!-- Book pages -->
                <rect x="600" y="750" width="400" height="280" fill="#FFF8DC" rx="5"/>
                <rect x="1000" y="750" width="400" height="280" fill="#FFF8DC" rx="5"/>
                
                <!-- Book binding -->
                <rect x="995" y="745" width="10" height="290" fill="#8B4513"/>
                
                <!-- Left page content - lines -->
                <line x1="630" y1="780" x2="950" y2="780" stroke="#DDD" stroke-width="1"/>
                <line x1="630" y1="810" x2="950" y2="810" stroke="#DDD" stroke-width="1"/>
                <line x1="630" y1="840" x2="950" y2="840" stroke="#DDD" stroke-width="1"/>
                <line x1="630" y1="870" x2="920" y2="870" stroke="#DDD" stroke-width="1"/>
                <line x1="630" y1="900" x2="880" y2="900" stroke="#DDD" stroke-width="1"/>
                
                <!-- Handwritten text simulation -->
                <path d="M640,785 Q680,780 720,785 T800,780" stroke="#4169E1" stroke-width="2" fill="none"/>
                <path d="M640,815 Q700,810 760,815 T850,810" stroke="#4169E1" stroke-width="2" fill="none"/>
                <path d="M640,845 Q680,840 720,845 T780,840" stroke="#4169E1" stroke-width="2" fill="none"/>
                
                <!-- Right page - photo placeholder -->
                <rect x="1050" y="780" width="120" height="80" fill="#E6E6FA" stroke="#DDD" stroke-width="2"/>
                <circle cx="1110" cy="810" r="15" fill="#FFD700"/>
                <polygon points="1090,835 1110,820 1130,835 1120,845 1100,845" fill="#32CD32"/>
                
                <!-- Right page lines -->
                <line x1="1200" y1="790" x2="1350" y2="790" stroke="#DDD" stroke-width="1"/>
                <line x1="1200" y1="820" x2="1350" y2="820" stroke="#DDD" stroke-width="1"/>
                <line x1="1200" y1="850" x2="1330" y2="850" stroke="#DDD" stroke-width="1"/>
              </g>
              
              <!-- Vintage pen -->
              <g filter="url(#shadow)">
                <rect x="1100" y="950" width="150" height="8" fill="#CD853F" rx="4"/>
                <rect x="1240" y="948" width="20" height="12" fill="#FFD700" rx="2"/>
                <polygon points="1260,954 1280,954 1275,958" fill="#C0C0C0"/>
              </g>
              
              <!-- Coffee cup -->
              <g filter="url(#shadow)">
                <ellipse cx="450" cy="950" rx="40" ry="35" fill="#8B4513"/>
                <ellipse cx="450" cy="940" rx="35" ry="30" fill="#D2691E"/>
                <ellipse cx="450" cy="940" rx="30" ry="25" fill="#3C1810"/>
                
                <!-- Handle -->
                <path d="M485,945 Q510,945 510,965 Q510,985 485,985" stroke="#8B4513" stroke-width="6" fill="none"/>
                
                <!-- Steam -->
                <path d="M435,920 Q435,900 440,885" stroke="white" stroke-width="2" fill="none" opacity="0.7"/>
                <path d="M450,915 Q450,895 455,880" stroke="white" stroke-width="2" fill="none" opacity="0.6"/>
                <path d="M465,920 Q465,900 470,885" stroke="white" stroke-width="2" fill="none" opacity="0.5"/>
              </g>
              
              <!-- Scattered photos -->
              <g filter="url(#shadow)">
                <rect x="1300" y="850" width="80" height="60" fill="#FFF" stroke="#DDD" stroke-width="2" transform="rotate(-15 1340 880)"/>
                <rect x="1310" y="860" width="60" height="40" fill="#87CEEB" transform="rotate(-15 1340 880)"/>
                
                <rect x="300" y="920" width="70" height="50" fill="#FFF" stroke="#DDD" stroke-width="2" transform="rotate(20 335 945)"/>
                <rect x="310" y="930" width="50" height="30" fill="#FFB6C1" transform="rotate(20 335 945)"/>
              </g>
              
              <!-- Decorative flowers -->
              <g opacity="0.6">
                <circle cx="200" cy="850" r="15" fill="#FF69B4"/>
                <circle cx="190" cy="840" r="8" fill="#FFB6C1"/>
                <circle cx="210" cy="840" r="8" fill="#FFB6C1"/>
                <circle cx="190" cy="860" r="8" fill="#FFB6C1"/>
                <circle cx="210" cy="860" r="8" fill="#FFB6C1"/>
                <rect x="195" y="870" width="10" height="30" fill="#228B22"/>
              </g>
              
              <!-- Subtle light rays from window -->
              <polygon points="500,300 520,700 480,700" fill="url(#skyGradient)" opacity="0.1"/>
              <polygon points="700,250 720,700 680,700" fill="url(#skyGradient)" opacity="0.08"/>
            </svg>
          `)}')`
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>

      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float delay-0"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full animate-float delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/5 w-1.5 h-1.5 bg-white/25 rounded-full animate-float delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-white/35 rounded-full animate-float delay-1500"></div>
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">

          <div className="mb-12 animate-slideUp">
            <div className="inline-block mb-6">
              <span className="px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium tracking-wide border border-white/20">
                ✨ Your Personal Memory Keeper
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-none">
              Memory
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-200 drop-shadow-lg">
                Diary
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light mb-8">
              Where every moment becomes a treasured memory. Create, capture, and cherish your life's most beautiful stories in a space designed just for you.
            </p>
          </div>

          <div className="animate-slideUp delay-500">
            <button
              onClick={handleStartClick}
              className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-semibold text-amber-900 bg-gradient-to-r from-amber-200 to-yellow-200 rounded-full shadow-2xl hover:shadow-amber-500/30 transform hover:-translate-y-2 hover:scale-105 transition-all duration-500 border-2 border-amber-300/50 hover:border-amber-400"
            >
              <span className="relative z-10 flex items-center gap-3">
                Begin Your Journey
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-300 to-yellow-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"></div>
            </button>

            <p className="mt-6 text-white/70 text-sm tracking-widest uppercase">
              Start capturing your precious moments today
            </p>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px);
            opacity: 0.8;
          }
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
          opacity: 0;
        }

        .delay-500 {
          animation-delay: 0.5s;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .delay-0 { animation-delay: 0s; }
        .delay-1000 { animation-delay: 1s; }
        .delay-1500 { animation-delay: 1.5s; }
        .delay-2000 { animation-delay: 2s; }

        /* Enhanced button effects */
        button:hover {
          filter: brightness(1.1);
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default WelcomeHero;