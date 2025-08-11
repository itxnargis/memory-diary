import { useRef, useEffect } from "react"
import { Camera, X } from "lucide-react"

export function CameraCapture({ stream, onCapture, onClose }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
    }
  }, [stream])

  const handleCapture = () => {
    if (videoRef.current) {
      onCapture(videoRef.current)
    }
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="flex items-center justify-between p-4 bg-black/80 text-white">
        <button
          onClick={onClose}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/20 transition-all"
        >
          <X className="w-5 h-5" />
          <span>Close</span>
        </button>
        <h2 className="text-lg font-semibold">Camera</h2>
        <div className="w-20"></div> 
      </div>

      <div className="flex-1 flex items-center justify-center bg-black">
        <div className="relative w-full h-full max-w-md max-h-96">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover rounded-lg" />

          <div className="absolute inset-0 border-2 border-white/30 rounded-lg pointer-events-none">
            <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-white/60"></div>
            <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-white/60"></div>
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-white/60"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-white/60"></div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-black/80 flex items-center justify-center">
        <button
          onClick={handleCapture}
          className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-all shadow-lg"
        >
          <Camera className="w-8 h-8 text-gray-800" />
        </button>
      </div>
    </div>
  )
}
