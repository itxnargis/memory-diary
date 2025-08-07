import { useRef } from 'react'
import { ArrowLeft, Calendar, Image, Camera, Smile, Type, Palette, Save, Sticker, PenTool, List, Mic, Hash } from 'lucide-react'
import { CalendarPanel } from '../components/panels/CalendarPanel'
import { BackgroundPanel } from '../components/panels/BackgroundPanel'
import { TextStylingPanel } from '../components/panels/TextStylingPanel'
import { EmojiPanel } from '../components/panels/EmojiPanel'
import { StickerPanel } from '../components/panels/StickerPanel'
import { DrawingToolsPanel } from '../components/panels/DrawingToolPanel'
import { RecordingToolsPanel } from '../components/panels/RecordingToolPanel'
import { DrawingCanvas } from '../components/DrawingCanvas'
import { formatDate, isToday } from '../lib/utils'
import { useEntryForm } from '../hooks/useEntryForm'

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
    insertHashtag,
    handleRecordToggle,
    onEmojiClick,
    handleDrawSticker,
    currentMonth,
    handleDateSelect,
    navigateMonth,
    drawings,
    addDrawing,
    updateDrawingPosition,
    isDrawingMode,
    setIsDrawingMode,
    enterDrawingMode,
  } = useEntryForm(textareaRef)

  const isImageUrl = selectedBackground.startsWith('/')
  const backgroundStyle = isImageUrl
    ? { backgroundImage: `url(${selectedBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {}

  const currentDraggingDrawingId = useRef(null)
  const dragOffset = useRef(null)

  const handleDragStart = (e, id, initialX, initialY) => {
    currentDraggingDrawingId.current = id
    const imgRect = (e.target).getBoundingClientRect()
    dragOffset.current = {
      x: e.clientX - imgRect.left,
      y: e.clientY - imgRect.top,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e) => {
    if (currentDraggingDrawingId.current !== null && dragOffset.current && contentAreaRef.current) {
      const contentRect = contentAreaRef.current.getBoundingClientRect()
      const newX = e.clientX - contentRect.left - dragOffset.current.x
      const newY = e.clientY - contentRect.top - dragOffset.current.y
      updateDrawingPosition(currentDraggingDrawingId.current, newX, newY)
    }
  }

  const handleDragEnd = () => {
    currentDraggingDrawingId.current = null
    dragOffset.current = null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <h1 className="text-xl font-semibold text-gray-800">New Entry</h1>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
        </div>
      </header>
      <div className="p-4 bg-white border-b border-gray-100">
        <button
          onClick={() => togglePanel(setShowCalendar, showCalendar)}
          className="flex items-center gap-3 w-full p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
        >
          <Calendar className="w-5 h-5 text-purple-600" />
          <div className="text-left">
            <p className="text-sm text-gray-500">Selected Date</p>
            <p className="font-medium text-gray-800">
              {formatDate(selectedDate)}
              {isToday(selectedDate) && <span className="text-purple-600 ml-2">(Today)</span>}
            </p>
          </div>
        </button>
        {showCalendar && (
          <CalendarPanel
            selectedDate={selectedDate}
            currentMonth={currentMonth}
            onDateSelect={handleDateSelect}
            onMonthNavigate={navigateMonth}
          />
        )}
      </div>
      <div
        ref={contentAreaRef}
        className={`flex-1 p-4 relative ${isImageUrl ? '' : selectedBackground}`}
        style={backgroundStyle}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
      >
        <div className="max-w-2xl mx-auto relative z-10">
          {' '}
          <input
            type="text"
            placeholder="Add a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full text-2xl font-bold bg-transparent border-none outline-none placeholder-gray-400 mb-6 ${selectedFont} ${selectedTextColor} ${selectedTextSize}`}
          />
          <textarea
            id="content-textarea"
            ref={textareaRef}
            placeholder="Start typing here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`w-full h-96 bg-transparent border-none outline-none placeholder-gray-400 resize-none ${selectedFont} ${selectedTextColor} ${selectedTextSize} leading-relaxed`}
          />
        </div>
        {drawings.map((drawing) => (
          <img
            key={drawing.id}
            src={drawing.url || "/placeholder.svg"}
            alt="User drawing"
            className="absolute cursor-grab touch-none z-20"
            style={{ left: drawing.x, top: drawing.y }}
            onPointerDown={(e) => handleDragStart(e, drawing.id, drawing.x, drawing.y)}
          />
        ))}
        {isDrawingMode && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30">
            <DrawingCanvas
              onSave={(dataUrl) => {
                addDrawing(dataUrl)
                setIsDrawingMode(false)
              }}
              onCancel={() => setIsDrawingMode(false)}
            />
          </div>
        )}
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around p-4 max-w-2xl mx-auto overflow-x-auto">
          <button
            onClick={() => togglePanel(setShowBackgrounds, showBackgrounds)}
            className={`p-3 rounded-xl transition-all ${showBackgrounds ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Palette className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleImageUpload(fileInputRef)}
            className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
          >
            <Image className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleCameraCapture(cameraInputRef)}
            className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
          >
            <Camera className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowEmojis, showEmojis)}
            className={`p-3 rounded-xl transition-all ${showEmojis ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Smile className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowFonts, showFonts)}
            className={`p-3 rounded-xl transition-all ${showFonts ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Type className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowStickers, showStickers)}
            className={`p-3 rounded-xl transition-all ${showStickers ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Sticker className="w-6 h-6" />
          </button>
          <button
            onClick={enterDrawingMode}
            className={`p-3 rounded-xl transition-all ${isDrawingMode ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <PenTool className="w-6 h-6" />
          </button>
          <button
            onClick={insertBulletPoint}
            className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
          >
            <List className="w-6 h-6" />
          </button>
          <button
            onClick={() => togglePanel(setShowRecordingTools, showRecordingTools)}
            className={`p-3 rounded-xl transition-all ${showRecordingTools || isRecording ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Mic className="w-6 h-6" />
          </button>
          <button
            onClick={insertHashtag}
            className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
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
              addDrawing(stickerPath, 50, 50)
              setShowStickers(false)
            }}
          />
        )}
        {showDrawingTools && !isDrawingMode && (
          <DrawingToolsPanel
            onDrawSticker={handleDrawSticker}
          />
        )}
        {showRecordingTools && (
          <RecordingToolsPanel
            isRecording={isRecording}
            onRecordToggle={() => {
              handleRecordToggle()
              setShowRecordingTools(false)
            }}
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
