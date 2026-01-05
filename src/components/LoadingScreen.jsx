import { BookOpen } from "lucide-react"

const LoadingScreen = ({ backgroundStyle }) => {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={backgroundStyle}
    >
      <div className="text-center">
        <div className="relative mb-6">
          <BookOpen className="w-16 h-16 text-indigo-500 mx-auto animate-pulse" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-indigo-300 rounded-full animate-pulse"></div>
        </div>
        <p className="text-gray-600 text-lg font-medium">Opening your diary...</p>
      </div>
    </div>
  )
}

export default LoadingScreen