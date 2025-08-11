import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, Trash2 } from "lucide-react"

export function AudioPlayer({ audioUrl, duration, onDelete, className = "" }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [actualDuration, setActualDuration] = useState(duration || 0)
  const audioRef = useRef(null)

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  useEffect(() => {
    if (audioUrl && !audioRef.current) {
      const audio = new Audio()
      audio.preload = "metadata"

      audio.onloadedmetadata = () => {
        setActualDuration(audio.duration)
        console.log("Audio loaded, duration:", audio.duration)
      }

      audio.ontimeupdate = () => {
        setCurrentTime(audio.currentTime)
      }

      audio.onended = () => {
        setIsPlaying(false)
        setCurrentTime(0)
        console.log("Audio ended")
      }

      audio.onerror = (e) => {
        console.error("Audio error:", e)
        setIsPlaying(false)
        alert("Error loading audio. Please try recording again.")
      }

      audio.oncanplay = () => {
        console.log("Audio can play")
      }

      audio.src = audioUrl
      audio.load()
      audioRef.current = audio
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [audioUrl])

  const handlePlayPause = async () => {
    if (!audioRef.current) {
      console.error("No audio element available")
      return
    }

    try {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
        console.log("Audio paused")
      } else {
        if (currentTime >= actualDuration) {
          audioRef.current.currentTime = 0
          setCurrentTime(0)
        }

        await audioRef.current.play()
        setIsPlaying(true)
        console.log("Audio playing")
      }
    } catch (error) {
      console.error("Error playing audio:", error)
      setIsPlaying(false)

      if (audioRef.current) {
        audioRef.current.src = audioUrl
        audioRef.current.load()
        try {
          await audioRef.current.play()
          setIsPlaying(true)
        } catch (retryError) {
          console.error("Retry failed:", retryError)
          alert("Unable to play audio. Please check your browser permissions.")
        }
      }
    }
  }

  const handleSeek = (e) => {
    if (audioRef.current && actualDuration > 0) {
      const rect = e.currentTarget.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const percentage = clickX / rect.width
      const newTime = percentage * actualDuration

      audioRef.current.currentTime = newTime
      setCurrentTime(newTime)
      console.log("Seeked to:", newTime)
    }
  }

  const progress = actualDuration > 0 ? (currentTime / actualDuration) * 100 : 0

  return (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm p-3 ${className}`}>
      <div className="flex items-center gap-3">
        <button
          onClick={handlePlayPause}
          className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-all flex-shrink-0"
          disabled={!audioUrl}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Volume2 className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <span className="text-sm font-medium text-gray-800 truncate">Voice Recording</span>
            <span className="text-xs text-gray-500 flex-shrink-0">
              {formatTime(currentTime)} / {formatTime(actualDuration)}
            </span>
          </div>

          <div
            className="w-full h-2 bg-gray-200 rounded-full cursor-pointer hover:bg-gray-300 transition-colors"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-purple-600 rounded-full transition-all"
              style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
            />
          </div>
        </div>

        {onDelete && (
          <button
            onClick={onDelete}
            className="w-8 h-8 text-red-500 hover:bg-red-50 rounded-full flex items-center justify-center transition-all flex-shrink-0"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {process.env.NODE_ENV === "development" && (
        <div className="mt-2 text-xs text-gray-400">
          URL: {audioUrl ? "Available" : "Missing"} | Duration: {actualDuration}s | Playing: {isPlaying ? "Yes" : "No"}
        </div>
      )}
    </div>
  )
}
