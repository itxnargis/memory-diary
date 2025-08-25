import { useRef, useState, useEffect } from "react"
import { ArrowLeft, CalendarIcon, ChevronDown, ImageIcon, Camera, Smile, Type, Palette, Save, Sticker, PenTool, List, Mic, Hash, Heart, X, Trash2 } from 'lucide-react'
import { CalendarPanel } from "../components/panels/CalendarPanel"
import { BackgroundPanel } from "../components/panels/BackgroundPanel"
import { TextStylingPanel } from "../components/panels/TextStylingPanel"
import { EmojiPanel } from "../components/panels/EmojiPanel"
import { StickerPanel } from "../components/panels/StickerPanel"
import { RecordingToolsPanel } from "../components/panels/RecordingToolPanel"
import { BulletPanel } from "../components/panels/BulletPanel"
import { HashtagPanel } from "../components/panels/HashtagPanel"
import { MoodPanel } from "../components/panels/MoodPanel"
import { DrawingCanvas } from "../components/DrawingCanvas"
import { CameraCapture } from "../components/CameraCapture"
import { AudioPlayer } from "../components/AudioPlayer"
import { isToday } from "../lib/utils"
import { useEntryForm } from "../hooks/useEntryForm"
import { textColors } from "../lib/constants"
import { useNavigate, useSearchParams } from "react-router-dom"
import apiService from "../services/api"

export default function AddEntryPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editEntryId = searchParams.get("edit")
  const isEditMode = !!editEntryId

  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const textareaRef = useRef(null)
  const contentAreaRef = useRef(null)

  const {
    selectedDate,
    setSelectedDate,
    title,
    setTitle,
    content,
    setContent,
    selectedFont,
    setSelectedFont,
    selectedBackground,
    setSelectedBackground,
    selectedTextColor,
    setSelectedTextColor,
    selectedTextSize,
    setSelectedTextSize,
    showCalendar,
    setShowCalendar,
    showBackgrounds,
    setShowBackgrounds,
    showEmojis,
    setShowEmojis,
    showFonts,
    setShowFonts,
    showStickers,
    setShowStickers,
    showRecordingTools,
    setShowRecordingTools,
    isRecording,
    togglePanel,
    handleSave: originalHandleSave,
    handleImageUpload,
    handleCameraCapture,
    handleFileSelect,
    insertBulletPoint,
    insertNumberedBullet,
    insertHashtag,
    handleRecordToggle,
    onEmojiClick,
    currentMonth,
    handleDateSelect,
    navigateMonth,
    drawings,
    setDrawings,
    addDrawing,
    updateDrawingTransform,
    isDrawingMode,
    setIsDrawingMode,
    enterDrawingMode,
    showBulletPanel,
    setShowBulletPanel,
    showHashtagPanel,
    setShowHashtagPanel,
    audioRecordings,
    setAudioRecordings,
    recordingTime,
    showCamera,
    cameraStream,
    capturePhoto,
    closeCameraStream,
    deleteRecording,
    showMoodPanel,
    setShowMoodPanel,
    selectedMood,
    setSelectedMood,
    dailyMoods,
    handleMoodSelect,
    deleteDrawing
  } = useEntryForm(textareaRef)

  useEffect(() => {
    if (isEditMode && editEntryId) {
      loadEntryForEdit(editEntryId)
    }
  }, [isEditMode, editEntryId])

  const loadEntryForEdit = async (entryId) => {
    try {
      const response = await apiService.getEntries()
      const entry = response.entries.find((e) => e._id === entryId)

      if (entry) {
        const [year, month, day] = entry.date.split('-');
      const entryDate = new Date(year, month - 1, day);
      setSelectedDate(entryDate);
        setTitle(entry.title || "")
        setContent(entry.content || "")

        if (entry.styling) {
          setSelectedFont(entry.styling.font || "font-sans")
          setSelectedBackground(entry.styling.background || "bg-white")
          setSelectedTextColor(entry.styling.textColor || "text-gray-800")
          setSelectedTextSize(entry.styling.textSize || "text-base")
        }

        if (entry.mood) {
          setSelectedMood(entry.mood)
        }

        if (entry.media && entry.media.length > 0) {
          const loadedDrawings = entry.media.map((media, index) => ({
            id: Date.now() + index,
            url: media.url,
            x: media.position?.x || 100,
            y: media.position?.y || 100,
            width: media.position?.width || 200,
            height: media.position?.height || 150,
            type: media.type || "image",
            metadata: media.metadata || null,
          }))
          setDrawings(loadedDrawings)

          const audioMedia = entry.media.filter((m) => m.type === "audio")
          if (audioMedia.length > 0) {
            const loadedAudio = audioMedia.map((audio, index) => ({
              id: audio.metadata?.id || Date.now() + index,
              url: audio.url,
              duration: audio.metadata?.duration || 0,
              createdAt: new Date().toISOString(),
            }))
            setAudioRecordings(loadedAudio)
          }
        }
      }
    } catch (error) {
      console.error("Failed to load entry for editing:", error)
      alert("Failed to load entry for editing. Please try again.")
      navigate("/diary")
    }
  }

  const handleSave = async () => {
    if (!title.trim() && !content.trim() && drawings.length === 0 && audioRecordings.length === 0 && !selectedMood) {
      alert("Please add some content to save your entry.")
      return
    }

    try {

       const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

      const entryData = {
        date: dateStr,
        title: title.trim(),
        content: content.trim(),
        mood: selectedMood,
        styling: {
          font: selectedFont,
          textColor: selectedTextColor,
          textSize: selectedTextSize,
          background: selectedBackground,
        },
        media: drawings.map((d) => ({
          type: d.type || "image",
          url: d.url,
          position: {
            x: d.x,
            y: d.y,
            width: d.width,
            height: d.height,
          },
          metadata: d.metadata,
        })),
        tags: [],
      }

      if (isEditMode && editEntryId) {
        await apiService.updateEntry(editEntryId, entryData)
        alert("Entry updated successfully!")
      } else {
        await apiService.createEntry(entryData)
        alert("Entry saved successfully!")
      }

      navigate("/diary")
    } catch (error) {
      console.error("Failed to save entry:", error)
      alert("Failed to save entry. Please try again.")
    }
  }

  const handleBack = () => {
    navigate("/diary")
  }

  const isImageUrl = selectedBackground.startsWith("/")
  const backgroundStyle = isImageUrl
    ? {
        backgroundImage: `url(${selectedBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : {}

  const [activeInteraction, setActiveInteraction] = useState("none")
  const activeDrawingId = useRef(null)
  const initialPointerPos = useRef({ x: 0, y: 0 })
  const initialDrawingState = useRef({ x: 0, y: 0, width: 0, height: 0 })

  const handleDrawingPointerDown = (e, drawing) => {
    e.stopPropagation()
    activeDrawingId.current = drawing.id
    initialPointerPos.current = { x: e.clientX, y: e.clientY }
    initialDrawingState.current = {
      x: drawing.x,
      y: drawing.y,
      width: drawing.width,
      height: drawing.height,
    }

    if (e.target.dataset.handle === "br") {
      setActiveInteraction("resizing")
    } else {
      setActiveInteraction("dragging")
    }

    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleContentAreaPointerMove = (e) => {
    if (activeInteraction === "none" || activeDrawingId.current === null) return

    const currentDrawing = drawings.find((d) => d.id === activeDrawingId.current)
    if (!currentDrawing) return

    const deltaX = e.clientX - initialPointerPos.current.x
    const deltaY = e.clientY - initialPointerPos.current.y

    if (activeInteraction === "dragging") {
      const newX = initialDrawingState.current.x + deltaX
      const newY = initialDrawingState.current.y + deltaY
      updateDrawingTransform(activeDrawingId.current, newX, newY)
    } else if (activeInteraction === "resizing") {
      const newWidth = Math.max(50, initialDrawingState.current.width + deltaX)
      const newHeight = Math.max(50, initialDrawingState.current.height + deltaY)
      updateDrawingTransform(activeDrawingId.current, undefined, undefined, newWidth, newHeight)
    }
  }

  const handleContentAreaPointerUp = () => {
    setActiveInteraction("none")
    activeDrawingId.current = null
  }

  const getHexColorFromClass = (tailwindClass) => {
    const color = textColors.find((c) => c.class === tailwindClass)
    return color ? color.hex : "#e5e7eb"
  }

  const dynamicAccentColor = getHexColorFromClass(selectedTextColor)

  const getMoodDisplay = () => {
    if (!selectedMood) return null

    const moodComponents = {
      happy: () => (
        <svg width="24" height="24" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#FFE066" stroke="#FFA500" strokeWidth="3" />
          <circle cx="35" cy="40" r="6" fill="#333" />
          <circle cx="65" cy="40" r="6" fill="#333" />
          <path d="M 30 60 Q 50 80 70 60" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      ),
      sad: () => (
        <svg width="24" height="24" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#87CEEB" stroke="#4682B4" strokeWidth="3" />
          <circle cx="35" cy="42" r="4" fill="#333" />
          <circle cx="65" cy="42" r="4" fill="#333" />
          <ellipse cx="28" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
          <ellipse cx="72" cy="55" rx="2" ry="8" fill="#87CEEB" opacity="0.8" />
          <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      ),
      heart_eyes: () => (
        <svg width="24" height="24" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#FFB3E6" stroke="#FF69B4" strokeWidth="3" />
          <path
            d="M 35 35 C 30 30, 20 30, 20 40 C 20 45, 35 55, 35 55 C 35 55, 50 45, 50 40 C 50 30, 40 30, 35 35 Z"
            fill="#FF1493"
          />
          <path
            d="M 65 35 C 60 30, 50 30, 50 40 C 50 45, 65 55, 65 55 C 65 55, 80 45, 80 40 C 80 30, 70 30, 65 35 Z"
            fill="#FF1493"
          />
          <path d="M 30 65 Q 50 80 70 65" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      ),
      shocked: () => (
        <svg width="24" height="24" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#FFA07A" stroke="#FF6347" strokeWidth="3" />
          <circle cx="35" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
          <circle cx="65" cy="40" r="8" fill="#FFF" stroke="#333" strokeWidth="2" />
          <circle cx="35" cy="40" r="5" fill="#333" />
          <circle cx="65" cy="40" r="5" fill="#333" />
          <ellipse cx="50" cy="70" rx="6" ry="10" fill="#333" />
        </svg>
      ),
      cry: () => (
        <svg width="24" height="24" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#B0E0E6" stroke="#4682B4" strokeWidth="3" />
          <path d="M 25 40 Q 35 35 45 40" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 55 40 Q 65 35 75 40" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="25" cy="50" rx="2" ry="12" fill="#87CEEB" />
          <ellipse cx="75" cy="50" rx="2" ry="12" fill="#87CEEB" />
          <path d="M 35 70 Q 50 55 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      ),
      angry: () => (
        <svg width="24" height="24" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#FF6B6B" stroke="#DC143C" strokeWidth="3" />
          <path d="M 20 30 L 45 35" stroke="#333" strokeWidth="4" strokeLinecap="round" />
          <path d="M 80 30 L 55 35" stroke="#333" strokeWidth="4" strokeLinecap="round" />
          <circle cx="35" cy="42" r="4" fill="#333" />
          <circle cx="65" cy="42" r="4" fill="#333" />
          <path d="M 35 70 Q 50 60 65 70" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      ),
    }

    const MoodComponent = moodComponents[selectedMood.id]
    return MoodComponent ? <MoodComponent /> : null
  }

  return (
    <div
      className={`min-h-screen flex flex-col bg-pink-700 ${isImageUrl ? "" : selectedBackground}`}
      style={backgroundStyle}
    >
      <header className="shadow-md">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-all"
          >
            <ArrowLeft className={`w-5 h-5 ${selectedTextColor}`} />
            <span className={selectedTextColor}>Back</span>
          </button>

          <h1 className={`text-xl font-semibold ${selectedTextColor}`}>{isEditMode ? "Edit Entry" : "New Entry"}</h1>

          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all ${selectedTextColor}`}
          >
            <Save className="w-4 h-4" />
            <span>{isEditMode ? "Update" : "Save"}</span>
          </button>
        </div>
        <div className="h-0.5 w-full" style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }} />
      </header>

      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => togglePanel(setShowCalendar, showCalendar)}
            className="flex items-center gap-3 p-3 rounded-xl transition-all group flex-1"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: dynamicAccentColor }}
            >
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div className="text-left flex-1">
              <div className={`text-sm font-semibold ${selectedTextColor} ${selectedFont}`}>
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </div>
              <div className={`text-xs text-gray-500 ${selectedFont}`}>
                {selectedDate.getFullYear()}
                {isToday(selectedDate) && (
                  <span
                    className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${dynamicAccentColor}20`,
                      color: dynamicAccentColor,
                    }}
                  >
                    Today
                  </span>
                )}
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showCalendar ? "rotate-180" : ""}`}
              style={{ color: dynamicAccentColor }}
            />
          </button>

          <button
            onClick={() => togglePanel(setShowMoodPanel, showMoodPanel)}
            className="flex items-center gap-3 p-3 rounded-xl transition-all group flex-1"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: selectedMood ? selectedMood.color : dynamicAccentColor }}
            >
              {selectedMood ? getMoodDisplay() : <Heart className="w-5 h-5" />}
            </div>
            <div className="text-left flex-1">
              <div className={`text-sm font-semibold ${selectedTextColor} ${selectedFont}`}>
                {selectedMood ? selectedMood.name : "Select Mood"}
              </div>
              <div className={`text-xs text-gray-500 ${selectedFont}`}>
                {selectedMood ? "Feeling great!" : "How are you feeling?"}
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showMoodPanel ? "rotate-180" : ""}`}
              style={{ color: dynamicAccentColor }}
            />
          </button>
        </div>

        {showCalendar && (
          <div className="mt-4 p-4 rounded-xl border border-gray-200">
            <CalendarPanel
              selectedDate={selectedDate}
              currentMonth={currentMonth}
              onDateSelect={handleDateSelect}
              onMonthNavigate={navigateMonth}
              selectedTextColor={selectedTextColor}
              dailyMoods={dailyMoods}
            />
          </div>
        )}

        {showMoodPanel && (
          <div className="mt-4">
            <MoodPanel selectedMood={selectedMood} onSelectMood={handleMoodSelect} />
          </div>
        )}
      </div>

      <div
        ref={contentAreaRef}
        className="flex-1 p-4 relative overflow-hidden"
        onPointerMove={handleContentAreaPointerMove}
        onPointerUp={handleContentAreaPointerUp}
      >
        <div className="max-w-2xl mx-auto relative z-10">
          <input
            type="text"
            placeholder="Add a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full text-2xl font-bold bg-transparent border-none outline-none placeholder-current mb-6 ${selectedFont} ${selectedTextColor} ${selectedTextSize}`}
          />

          <textarea
            id="content-textarea"
            ref={textareaRef}
            placeholder="Start typing here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`w-full h-96 bg-transparent border-none outline-none placeholder-current resize-none ${selectedFont} ${selectedTextColor} ${selectedTextSize} leading-relaxed`}
          />
        </div>

        {drawings.map((drawing) => (
          <div
            key={drawing.id}
            className="absolute z-20 group"
            style={{
              left: drawing.x,
              top: drawing.y,
              width: drawing.width,
              height: drawing.height,
              touchAction: "none",
            }}
            onPointerDown={(e) => handleDrawingPointerDown(e, drawing)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation()
                deleteDrawing(drawing.id)
              }}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-30 flex items-center justify-center hover:bg-red-600"
              title="Delete image"
            >
              <X className="w-3 h-3" />
            </button>

            {drawing.type === "audio" ? (
              <AudioPlayer
                audioUrl={drawing.url}
                duration={drawing.metadata?.duration || 0}
                onDelete={() => deleteRecording(drawing.metadata?.id)}
                className="w-full h-full cursor-grab"
              />
            ) : (
              <img
                src={drawing.url || "/placeholder.svg"}
                alt="User drawing"
                className="w-full h-full object-contain cursor-grab rounded-lg shadow-sm"
                style={{ pointerEvents: activeInteraction === "resizing" ? "none" : "auto" }}
                onError={(e) => {
                  console.error("Failed to load image:", drawing.url)
                  e.target.style.border = "2px dashed #ccc"
                  e.target.style.display = "flex"
                  e.target.style.alignItems = "center"
                  e.target.style.justifyContent = "center"
                  e.target.innerHTML = "Failed to load image"
                }}
                onLoad={() => {
                  console.log("Image loaded successfully:", drawing.url)
                }}
              />
            )}
            <div
              data-handle="br"
              className="absolute -bottom-2 -right-2 w-4 h-4 bg-purple-600 rounded-full cursor-nwse-resize opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ pointerEvents: activeInteraction === "dragging" ? "none" : "auto" }}
            />
          </div>
        ))}

        {showCamera && cameraStream && (
          <CameraCapture stream={cameraStream} onCapture={capturePhoto} onClose={closeCameraStream} />
        )}

        {isDrawingMode && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30">
            <DrawingCanvas
              onSave={(dataUrl) => {
                addDrawing(dataUrl, 0, 0, 150, 100)
                setIsDrawingMode(false)
              }}
              onCancel={() => setIsDrawingMode(false)}
            />
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 shadow-lg z-50 pointer-events-auto">
        <div className="h-0.5 w-full" style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }} />
        <div className="flex items-center justify-around p-4 max-w-2xl mx-auto overflow-x-auto">
          <button
            onClick={() => togglePanel(setShowBackgrounds, showBackgrounds)}
            className={`p-3 rounded-xl transition-all ${
              showBackgrounds ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Palette className="w-6 h-6" />
          </button>

          <button
            onClick={() => handleImageUpload(fileInputRef)}
            className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
          >
            <ImageIcon className="w-6 h-6" />
          </button>

          <button
            onClick={handleCameraCapture}
            className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
          >
            <Camera className="w-6 h-6" />
          </button>

          <button
            onClick={() => togglePanel(setShowEmojis, showEmojis)}
            className={`p-3 rounded-xl transition-all ${
              showEmojis ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Smile className="w-6 h-6" />
          </button>

          <button
            onClick={() => togglePanel(setShowFonts, showFonts)}
            className={`p-3 rounded-xl transition-all ${
              showFonts ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Type className="w-6 h-6" />
          </button>

          <button
            onClick={() => togglePanel(setShowStickers, showStickers)}
            className={`p-3 rounded-xl transition-all ${
              showStickers ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Sticker className="w-6 h-6" />
          </button>

          <button
            onClick={enterDrawingMode}
            className={`p-3 rounded-xl transition-all ${
              isDrawingMode ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <PenTool className="w-6 h-6" />
          </button>

          <button
            onClick={() => togglePanel(setShowBulletPanel, showBulletPanel)}
            className={`p-3 rounded-xl transition-all ${
              showBulletPanel ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <List className="w-6 h-6" />
          </button>

          <button
            onClick={() => togglePanel(setShowRecordingTools, showRecordingTools)}
            className={`p-3 rounded-xl transition-all ${
              showRecordingTools || isRecording ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Mic className="w-6 h-6" />
          </button>

          <button
            onClick={() => togglePanel(setShowHashtagPanel, showHashtagPanel)}
            className={`p-3 rounded-xl transition-all ${
              showHashtagPanel ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Hash className="w-6 h-6" />
          </button>
        </div>

        {showBackgrounds && (
          <BackgroundPanel
            selectedBackground={selectedBackground}
            onSelectBackground={(bgValue) => {
              setSelectedBackground(bgValue)
              setShowBackgrounds(false)
            }}
          />
        )}

        {showEmojis && (
          <EmojiPanel
            onEmojiClick={(emojiData) => {
              onEmojiClick(emojiData)
              setShowEmojis(false)
            }}
          />
        )}

        {showFonts && (
          <TextStylingPanel
            selectedFont={selectedFont}
            onSelectFont={(fontClass) => {
              setSelectedFont(fontClass)
            }}
            selectedTextColor={selectedTextColor}
            onSelectTextColor={(colorClass) => {
              setSelectedTextColor(colorClass)
            }}
            selectedTextSize={selectedTextSize}
            onSelectTextSize={(sizeClass) => {
              setSelectedTextSize(sizeClass)
            }}
          />
        )}

        {showStickers && (
          <StickerPanel
            onInsertSticker={(stickerPath) => {
              addDrawing(stickerPath, 50, 50, 100, 100)
              setShowStickers(false)
            }}
          />
        )}

        {showBulletPanel && (
          <BulletPanel
            onInsertBullet={(bullet) => {
              insertBulletPoint(bullet)
              setShowBulletPanel(false)
            }}
            onInsertNumberedBullet={(bullet) => {
              insertNumberedBullet(bullet)
              setShowBulletPanel(false)
            }}
          />
        )}

        {showHashtagPanel && (
          <HashtagPanel
            onInsertHashtag={(hashtag) => {
              insertHashtag(hashtag)
              setShowHashtagPanel(false)
            }}
          />
        )}

        {showRecordingTools && (
          <RecordingToolsPanel
            isRecording={isRecording}
            onRecordToggle={handleRecordToggle}
            recordingTime={recordingTime}
            audioRecordings={audioRecordings}
            onDeleteRecording={deleteRecording}
          />
        )}
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  )
}
