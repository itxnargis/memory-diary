import { Mic, MicOff, Play, Pause, Trash2, Volume2 } from "lucide-react"
import { useState, useRef } from "react"
import { PanelContainer } from "../PanelContainer"

export function RecordingToolsPanel({
  isRecording,
  onRecordToggle,
  recordingTime,
  audioRecordings,
  onDeleteRecording,
  onClose,
}) {
  const [playingId, setPlayingId] = useState(null)
  const [currentTime, setCurrentTime] = useState({})
  const audioRefs = useRef({})

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handlePlayPause = (recording) => {
    if (playingId && playingId !== recording.id && audioRefs.current[playingId]) {
      audioRefs.current[playingId].pause()
    }

    if (playingId === recording.id) {
      if (audioRefs.current[recording.id]) {
        audioRefs.current[recording.id].pause()
      }
      setPlayingId(null)
    } else {
      if (!audioRefs.current[recording.id]) {
        const audio = new Audio(recording.url)
        audioRefs.current[recording.id] = audio

        audio.ontimeupdate = () => {
          setCurrentTime((prev) => ({
            ...prev,
            [recording.id]: audio.currentTime,
          }))
        }

        audio.onended = () => {
          setPlayingId(null)
          setCurrentTime((prev) => ({
            ...prev,
            [recording.id]: 0,
          }))
        }

        audio.onerror = () => {
          setPlayingId(null)
          alert("Error playing audio recording")
        }
      }

      audioRefs.current[recording.id]
        .play()
        .then(() => {
          setPlayingId(recording.id)
        })
        .catch((error) => {
          console.error("Error playing audio:", error)
          setPlayingId(null)
        })
    }
  }

  const handleSeek = (recording, e) => {
    if (audioRefs.current[recording.id]) {
      const rect = e.currentTarget.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const percentage = clickX / rect.width
      const newTime = percentage * recording.duration
      audioRefs.current[recording.id].currentTime = newTime
      setCurrentTime((prev) => ({
        ...prev,
        [recording.id]: newTime,
      }))
    }
  }

  const handleDelete = (recordingId) => {
    if (playingId === recordingId && audioRefs.current[recordingId]) {
      audioRefs.current[recordingId].pause()
      setPlayingId(null)
    }
    if (audioRefs.current[recordingId]) {
      delete audioRefs.current[recordingId]
    }
    setCurrentTime((prev) => {
      const newState = { ...prev }
      delete newState[recordingId]
      return newState
    })
    onDeleteRecording(recordingId)
  }

  return (
    <PanelContainer panelName="recording" className="bg-white border-t border-gray-200 shadow-lg max-h-80 overflow-y-auto">
      <div className="p-4">
        <p className="text-sm font-medium text-gray-700 mb-4">Voice Recording</p>

        <div className="flex items-center justify-center gap-4 mb-6">
          <button
           onClick={() => {
  onRecordToggle();
  if (isRecording && onClose) {
    onClose();
  }
}}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${isRecording ? "bg-red-500 text-white hover:bg-red-600" : "bg-purple-600 text-white hover:bg-purple-700"
              }`}
          >
            {isRecording ? (
              <>
                <MicOff className="w-5 h-5" />
                Stop Recording
              </>
            ) : (
              <>
                <Mic className="w-5 h-5" />
                Start Recording
              </>
            )}
          </button>

          {isRecording && (
            <div className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="font-mono text-sm">{formatTime(recordingTime)}</span>
            </div>
          )}
        </div>

        {audioRecordings && audioRecordings.length > 0 && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">Saved Recordings ({audioRecordings.length})</p>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {audioRecordings.map((recording) => {
                const progress =
                  recording.duration > 0 ? ((currentTime[recording.id] || 0) / recording.duration) * 100 : 0
                const isCurrentlyPlaying = playingId === recording.id

                return (
                  <div key={recording.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-800">
                          Recording {formatTime(recording.duration)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">
                          {new Date(recording.createdAt).toLocaleTimeString()}
                        </span>
                        <button
                          onClick={() => handleDelete(recording.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handlePlayPause(recording)}
                        className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-all flex-shrink-0"
                      >
                        {isCurrentlyPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                      </button>

                      <div className="flex-1">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>{formatTime(currentTime[recording.id] || 0)}</span>
                          <span>{formatTime(recording.duration)}</span>
                        </div>

                        <div
                          className="w-full h-2 bg-gray-200 rounded-full cursor-pointer"
                          onClick={(e) => handleSeek(recording, e)}
                        >
                          <div
                            className="h-full bg-purple-600 rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-600">
            💡 Tip: Click the microphone button to start recording. Play your recordings here or add them to your diary
            entry.
          </p>
        </div>
      </div>
    </PanelContainer>
  )
}
