import { useRef, useEffect, useState } from "react";
import { Camera, X, RefreshCw, Camera as CameraIcon } from "lucide-react";

export function CameraCapture({
  stream,
  onCapture,
  onClose,
  onToggleCamera,
  cameraMode,
}) {
  const videoRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current.onloadedmetadata = () => {
        setIsLoading(false);
      };
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [stream]);

  const handleCapture = () => {
    if (videoRef.current) {
      onCapture(videoRef.current);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="flex items-center justify-between p-4 bg-black/90 text-white">
        <button
          onClick={onClose}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/20 transition-all"
        >
          <X className="w-5 h-5" />
          <span className="hidden sm:inline">Close</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <CameraIcon className="w-5 h-5" />
            <h2 className="text-lg font-semibold">
              {cameraMode === "environment" ? "Back Camera" : "Front Camera"}
            </h2>
          </div>
        </div>

        <button
          onClick={onToggleCamera}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/20 transition-all"
          aria-label="Switch camera"
          disabled={isLoading}
        >
          <RefreshCw className={`w-5 h-5 ${isLoading ? "opacity-50" : ""}`} />
          <span className="hidden sm:inline">Switch</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center bg-black relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        )}

        <div className="relative w-full h-full max-w-2xl max-h-[70vh]">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover rounded-lg ${isLoading ? "opacity-0" : "opacity-100"}`}
            style={{
              transform: cameraMode === "user" ? "scaleX(-1)" : "scaleX(1)",
            }}
          />

          {/* Camera overlay with grid */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Grid lines */}
            <div className="absolute top-1/3 left-0 right-0 h-px bg-white/30"></div>
            <div className="absolute bottom-1/3 left-0 right-0 h-px bg-white/30"></div>
            <div className="absolute top-0 bottom-0 left-1/3 w-px bg-white/30"></div>
            <div className="absolute top-0 bottom-0 right-1/3 w-px bg-white/30"></div>

            {/* Corner marks */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-white/60"></div>
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-white/60"></div>
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-white/60"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-white/60"></div>
          </div>
        </div>
      </div>

      <div className="p-22 bg-black/90 flex items-center justify-center">
        <div className="flex items-center gap-6">
          <button
            onClick={onClose}
            className="p-3 text-white hover:bg-white/10 rounded-full transition-all"
            aria-label="Cancel"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handleCapture}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-all shadow-2xl active:scale-95"
            aria-label="Take photo"
            disabled={isLoading}
          >
            <div className="w-16 h-16 bg-white border-4 border-gray-800 rounded-full flex items-center justify-center">
              <Camera className="w-8 h-8 text-gray-800" />
            </div>
          </button>

          <button
            onClick={onToggleCamera}
            className="p-3 text-white hover:bg-white/10 rounded-full transition-all"
            aria-label="Switch camera"
            disabled={isLoading}
          >
            <RefreshCw className={`w-6 h-6 ${isLoading ? "opacity-50" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
