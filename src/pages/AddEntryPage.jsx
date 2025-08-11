import { useRef, useState } from "react"
import {
  ArrowLeft,
  CalendarIcon,
  ChevronDown,
  ImageIcon,
  Camera,
  Smile,
  Type,
  Palette,
  Save,
  Sticker,
  PenTool,
  List,
  Mic,
  Hash,
} from "lucide-react"
import { CalendarPanel } from "../components/panels/CalendarPanel"
import { BackgroundPanel } from "../components/panels/BackgroundPanel"
import { TextStylingPanel } from "../components/panels/TextStylingPanel"
import { EmojiPanel } from "../components/panels/EmojiPanel"
import { StickerPanel } from "../components/panels/StickerPanel"
import { RecordingToolsPanel } from "../components/panels/RecordingToolPanel"
import { BulletPanel } from "../components/panels/BulletPanel"
import { HashtagPanel } from "../components/panels/HashtagPanel"
import { DrawingCanvas } from "../components/DrawingCanvas"
import { CameraCapture } from "../components/CameraCapture"
import { AudioPlayer } from "../components/AudioPlayer"
import { isToday } from "../lib/utils"
import { useEntryForm } from "../hooks/useEntryForm"
import { textColors } from "../lib/constants"

export default function AddEntryPage() {
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const textareaRef = useRef(null)
  const contentAreaRef = useRef(null)

  const {
    selectedDate,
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
    showDrawingTools,
    setShowDrawingTools,
    showRecordingTools,
    setShowRecordingTools,
    isRecording,
    togglePanel,
    handleSave,
    handleImageUpload,
    handleCameraCapture,
    handleFileSelect,
    insertBulletPoint,
    insertNumberedBullet,
    insertHashtag,
    handleRecordToggle,
    onEmojiClick,
    handleDrawSticker,
    currentMonth,
    handleDateSelect,
    navigateMonth,
    drawings,
    addDrawing,
    updateDrawingTransform,
    isDrawingMode,
    setIsDrawingMode,
    enterDrawingMode,
    showBulletPanel,
    setShowBulletPanel,
    showHashtagPanel,
    setShowHashtagPanel,
    uploadedImages,
    audioRecordings,
    recordingTime,
    showCamera,
    cameraStream,
    capturePhoto,
    closeCameraStream,
    deleteRecording,
  } = useEntryForm(textareaRef)

  const isImageUrl = selectedBackground.startsWith("/")
  const backgroundStyle = isImageUrl
    ? { backgroundImage: `url(${selectedBackground})`, backgroundSize: "cover", backgroundPosition: "center" }
    : {}

  const [activeInteraction, setActiveInteraction] = useState("none")
  const activeDrawingId = useRef(null)
  const initialPointerPos = useRef({ x: 0, y: 0 })
  const initialDrawingState = useRef({ x: 0, y: 0, width: 0, height: 0 })

  const handleDrawingPointerDown = (e, drawing) => {
    e.stopPropagation()
    activeDrawingId.current = drawing.id
    initialPointerPos.current = { x: e.clientX, y: e.clientY }
    initialDrawingState.current = { x: drawing.x, y: drawing.y, width: drawing.width, height: drawing.height }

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

  return (
    <div className={`min-h-screen flex flex-col ${isImageUrl ? "" : selectedBackground}`} style={backgroundStyle}>
      <header className="shadow-md">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <h1 className={`text-xl font-semibold ${selectedTextColor}`}>New Entry</h1>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
        </div>
        <div className="h-0.5 w-full" style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }} />
      </header>

      <div className="p-4 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <button
          onClick={() => togglePanel(setShowCalendar, showCalendar)}
          className="flex items-center justify-between w-full p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: dynamicAccentColor }}
            >
              {selectedDate.getDate()}
            </div>
            <div className="text-left">
              <div className={`text-lg font-semibold ${selectedTextColor} ${selectedFont}`}>
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className={`text-sm text-gray-500 ${selectedFont}`}>
                {selectedDate.getFullYear()}
                {isToday(selectedDate) && (
                  <span
                    className="ml-2 px-2 py-1 rounded-full text-xs font-medium"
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
          </div>
          <div className="flex items-center gap-2">
            <CalendarIcon
              className="w-5 h-5 group-hover:scale-110 transition-all"
              style={{ color: dynamicAccentColor }}
            />
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showCalendar ? "rotate-180" : ""}`}
              style={{ color: dynamicAccentColor }}
            />
          </div>
        </button>

        {showCalendar && (
          <div className="mt-4 p-4 bg-white rounded-xl border border-gray-200">
            <CalendarPanel
              selectedDate={selectedDate}
              currentMonth={currentMonth}
              onDateSelect={handleDateSelect}
              onMonthNavigate={navigateMonth}
              selectedTextColor={selectedTextColor}
            />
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

      <div className="fixed bottom-0 left-0 right-0 shadow-lg">
        <div className="h-0.5 w-full" style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }} />
        <div className="flex items-center justify-around p-4 max-w-2xl mx-auto overflow-x-auto">
          <button
            onClick={() => togglePanel(setShowBackgrounds, showBackgrounds)}
            className={`p-3 rounded-xl transition-all ${showBackgrounds ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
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
            className={`p-3 rounded-xl transition-all ${showEmojis ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Smile className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowFonts, showFonts)}
            className={`p-3 rounded-xl transition-all ${showFonts ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Type className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowStickers, showStickers)}
            className={`p-3 rounded-xl transition-all ${showStickers ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Sticker className="w-6 h-6" />
          </button>
          <button
            onClick={enterDrawingMode}
            className={`p-3 rounded-xl transition-all ${isDrawingMode ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <PenTool className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowBulletPanel, showBulletPanel)}
            className={`p-3 rounded-xl transition-all ${showBulletPanel ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <List className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowRecordingTools, showRecordingTools)}
            className={`p-3 rounded-xl transition-all ${showRecordingTools || isRecording ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Mic className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowHashtagPanel, showHashtagPanel)}
            className={`p-3 rounded-xl transition-all ${showHashtagPanel ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"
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
