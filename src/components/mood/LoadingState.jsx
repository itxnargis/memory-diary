// src/components/mood/LoadingState.jsx
const LoadingState = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-sky-200 border-t-sky-600 rounded-full animate-spin mx-auto"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl">
            😊
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sky-800 text-xl font-semibold">Analyzing your moods...</p>
          <p className="text-sky-600 text-sm">Discovering patterns in your emotions</p>
        </div>
      </div>
    </div>
  )
}

export default LoadingState