import { Link } from "react-router-dom";
import { Music, Camera, Calendar, Sparkles, ArrowRight, Heart } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function MemoryDiaryLanding() {
    const siteUrl = "https://memory-diary-opal.vercel.app";

    return (
        <>
            <Helmet>
                <title>Memory Diary – Your Personal Digital Journal</title>

                <meta
                    name="description"
                    content="Memory Diary is a beautiful digital journal where you can capture life's precious moments with photos, moods, and themes. Simple. Private. Free forever."
                />

                <meta name="robots" content="index, follow" />
                <link rel="canonical" href={siteUrl} />

                <meta property="og:type" content="website" />
                <meta property="og:url" content={siteUrl} />
                <meta property="og:title" content="Memory Diary – Your Personal Digital Journal" />
                <meta
                    property="og:description"
                    content="Capture life's moments with photos and moods. A simple and beautiful digital diary."
                />
                <meta property="og:image" content={`${siteUrl}/memory-home.jpeg`} />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Memory Diary – Your Personal Digital Journal" />
                <meta
                    name="twitter:description"
                    content="Capture life's precious moments with a beautiful digital diary."
                />
                <meta name="twitter:image" content={`${siteUrl}/memory-home.jpeg`} />

                <meta name="theme-color" content="#0284c7" />
            </Helmet>


            <div className="h-screen relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-50">
                <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: `
                        linear-gradient(rgb(3, 105, 161) 1px, transparent 1px),
                        linear-gradient(90deg, rgb(3, 105, 161) 1px, transparent 1px)
                    `,
                    backgroundSize: '80px 80px'
                }}></div>

                <div className="absolute top-20 left-10 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl animate-float-delayed"></div>

                <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 z-10 py-8 overflow-y-auto">

                    <div className="animate-fade-in mb-4">
                        <div className="relative group cursor-default">
                            <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg shadow-sky-100/50 hover:shadow-xl hover:shadow-sky-200/50 transition-all duration-500">
                                <img
                                    src="/memory-diary-512-new.png"
                                    alt="Memory Diary - Your Personal Digital Journal"
                                    title="Memory Diary App"
                                    className="w-20 h-20 sm:w-28 sm:h-28 bg-transparent object-contain"
                                    loading="eager"
                                    fetchpriority="high"
                                />
                            </div>
                        </div>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-light mb-2 sm:mb-3 animate-fade-in-up tracking-tight text-center" style={{ animationDelay: '0.1s' }}>
                        <span className="bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-600 bg-clip-text text-transparent">
                            Memory Diary
                        </span>
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-gray-600 font-light mb-6 sm:mb-8 animate-fade-in-up text-center" style={{ animationDelay: '0.2s' }}>
                        Where moments live forever
                    </p>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8 w-full max-w-4xl animate-fade-in-up px-2" style={{ animationDelay: '0.3s' }}>
                        <FeatureCard
                            icon={<Camera className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="Save with Photos"
                            description="Capture visually"
                            gradient="from-sky-500 to-sky-600"
                        />
                        <FeatureCard
                            icon={<Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="Express Feelings"
                            description="Add mood emojis"
                            gradient="from-cyan-500 to-cyan-600"
                        />
                        {/* <FeatureCard
                            icon={<Music className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="Attach Songs"
                            description="Your melodies"
                            gradient="from-sky-600 to-cyan-600"
                        /> */}
                        <FeatureCard
                            icon={<Calendar className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="Timeline View"
                            description="Organized beauty"
                            gradient="from-cyan-600 to-sky-600"
                        />
                        <FeatureCard
                            icon={<Heart className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="Beautiful Themes"
                            description="Stunning designs"
                            gradient="from-sky-500 to-cyan-500"
                        />
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 max-w-md text-center mb-6 sm:mb-8 leading-relaxed animate-fade-in-up font-light px-6" style={{ animationDelay: '0.4s' }}>
                        Capture life with photos, moods, and music. Simple. Beautiful. Yours.
                    </p>

                    <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                        <Link
                            to="/memory"
                            className="group relative inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-sky-600 to-cyan-600 text-white rounded-full shadow-lg shadow-sky-200/50 hover:shadow-xl hover:shadow-sky-300/60 transition-all duration-500 hover:scale-105 active:scale-95 w-full sm:w-auto min-w-[240px] sm:min-w-[280px]"
                            aria-label="Start your memory journey"
                        >
                            <span className="font-medium text-sm sm:text-base">Start Your Journey</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </Link>
                    </div>

                    <p className="text-gray-400 text-xs mt-4 sm:mt-5 animate-fade-in font-light" style={{ animationDelay: '0.6s' }}>
                        Free forever • No credit card required
                    </p>
                </div>

                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
                    
                    * {
                        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                    }

                    @keyframes fade-in {
                        from {
                            opacity: 0;
                        }
                        to {
                            opacity: 1;
                        }
                    }

                    @keyframes fade-in-up {
                        from {
                            opacity: 0;
                            transform: translateY(15px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes float {
                        0%, 100% {
                            transform: translate(0, 0);
                        }
                        50% {
                            transform: translate(20px, -20px);
                        }
                    }

                    @keyframes float-delayed {
                        0%, 100% {
                            transform: translate(0, 0);
                        }
                        50% {
                            transform: translate(-25px, 15px);
                        }
                    }

                    .animate-fade-in {
                        animation: fade-in 0.8s ease-out forwards;
                        opacity: 0;
                    }

                    .animate-fade-in-up {
                        animation: fade-in-up 0.8s ease-out forwards;
                        opacity: 0;
                    }

                    .animate-float {
                        animation: float 20s ease-in-out infinite;
                    }

                    .animate-float-delayed {
                        animation: float-delayed 25s ease-in-out infinite;
                    }

                    /* Smooth scrolling for mobile */
                    .overflow-y-auto {
                        -webkit-overflow-scrolling: touch;
                    }

                    /* Focus styles for accessibility */
                    a:focus-visible, button:focus-visible {
                        outline: 2px solid #0284c7;
                        outline-offset: 2px;
                    }
                `}</style>
            </div>
        </>
    );
}

function FeatureCard({ icon, title, description, gradient }) {
    return (
        <div className="group relative">
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`}></div>

            <div className="relative bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-sky-100/50 hover:border-sky-200 hover:bg-white/90 hover:shadow-lg hover:shadow-sky-100/50 transition-all duration-500 cursor-default active:scale-95 h-full flex flex-col items-center text-center"
                role="article"
                aria-label={`Feature: ${title}`}>

                <div className={`bg-gradient-to-br ${gradient} rounded-xl p-2.5 sm:p-3 mb-3 text-white shadow-md group-hover:scale-110 transition-transform duration-300`}
                    aria-hidden="true">
                    {icon}
                </div>

                <h3 className="text-xs sm:text-sm font-semibold text-gray-800 mb-1 leading-tight">
                    {title}
                </h3>

                <p className="text-[10px] sm:text-xs text-gray-500 font-light leading-snug">
                    {description}
                </p>
            </div>
        </div>
    );
}