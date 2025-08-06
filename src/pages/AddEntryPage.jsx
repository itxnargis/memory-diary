import { useState, useRef } from 'react'
import { ArrowLeft, Calendar, Image, Camera, Smile, Type, Palette, Save, ChevronLeft, ChevronRight, Sticker, PenTool, List, Mic, Hash } from 'lucide-react'
import EmojiPicker from 'emoji-picker-react'

const AddEntryPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedFont, setSelectedFont] = useState('font-sans')
  const [selectedBackground, setSelectedBackground] = useState('bg-white')
  const [showCalendar, setShowCalendar] = useState(false)
  const [showBackgrounds, setShowBackgrounds] = useState(false)
  const [showEmojis, setShowEmojis] = useState(false)
  const [showFonts, setShowFonts] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)

  const [showStickers, setShowStickers] = useState(false)
  const [showDrawingTools, setShowDrawingTools] = useState(false)
  const [showRecordingTools, setShowRecordingTools] = useState(false)
  const [isRecording, setIsRecording] = useState(false) 

  const togglePanel = (panelSetter, currentState) => {
    setShowCalendar(false)
    setShowBackgrounds(false)
    setShowEmojis(false)
    setShowFonts(false)
    setShowStickers(false)
    setShowDrawingTools(false)
    setShowRecordingTools(false)
    panelSetter(!currentState)
  }

  const months = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth)
    const firstDay = getFirstDayOfMonth(currentMonth)
    const days = []

    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    return days
  }

  const handleDateSelect = (day) => {
    if (day) {
      const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      setSelectedDate(newDate)
      setShowCalendar(false)
    }
  }

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(newMonth.getMonth() + direction)
    setCurrentMonth(newMonth)
  }

  const backgrounds = [
    { name: 'White', class: 'bg-white', color: '#ffffff' },
    { name: 'Light Blue', class: 'bg-blue-50', color: '#eff6ff' },
    { name: 'Light Pink', class: 'bg-pink-50', color: '#fdf2f8' },
    { name: 'Light Green', class: 'bg-green-50', color: '#f0fdf4' },
    { name: 'Light Purple', class: 'bg-purple-50', color: '#faf5ff' },
    { name: 'Light Yellow', class: 'bg-yellow-50', color: '#fefce8' },
    { name: 'Light Gray', class: 'bg-gray-50', color: '#f9fafb' },
    { name: 'Light Orange', class: 'bg-orange-50', color: '#fff7ed' }
  ]

  const fonts = [
    { name: 'Sans Serif', class: 'font-sans' },
    { name: 'Serif', class: 'font-serif' },
    { name: 'Mono', class: 'font-mono' },
    { name: 'Cursive', class: 'font-serif italic' }
  ]

  const stickers = ['✨', '💖', '🚀', '💡', '🌈', '🎉', '🌟', '🍀', '💯', '🔥', '👍', '❤️']

  const handleImageUpload = () => {
    fileInputRef.current?.click()
  }

  const handleCameraCapture = () => {
    cameraInputRef.current?.click()
  }

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      console.log('File selected:', file.name)
    }
  }

  const insertTextAtCursor = (textToInsert) => {
    const textarea = document.getElementById('content-textarea') 
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const newContent = content.substring(0, start) + textToInsert + content.substring(end)
    setContent(newContent)

    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + textToInsert.length, start + textToInsert.length)
    }, 0)
  }

  const onEmojiClick = (emojiData) => {
    insertTextAtCursor(emojiData.emoji)
    setShowEmojis(false)
  }

  const insertSticker = (sticker) => {
    insertTextAtCursor(sticker)
    setShowStickers(false)
  }

  const handleDrawSticker = () => {
    alert('Drawing tool activated! (Placeholder for drawing functionality)')
    setShowDrawingTools(false)
  }

  const insertBulletPoint = () => {
    const textarea = document.getElementById('content-textarea') 
    if (!textarea) return

    const start = textarea.selectionStart
    const newContent = content.substring(0, start) + '\n• ' + content.substring(start)
    setContent(newContent)
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + 3, start + 3) 
    }, 0)
  }

  const handleRecordToggle = () => {
    if (isRecording) {
      alert('Recording stopped! (Placeholder for audio recording)')
      setIsRecording(false)
    } else {
      alert('Recording started! (Placeholder for audio recording)')
      setIsRecording(true)
    }
    setShowRecordingTools(false)
  }

  const insertHashtag = () => {
    insertTextAtCursor('#')
  }

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      alert('Please add a title or content to save your entry.')
      return
    }

    const entry = {
      id:now(), 
      date: selectedDate.toISOString().split('T')[0],
      title: title.trim(),
      content: content.trim(),
      font: selectedFont,
      background: selectedBackground,
      createdAt: new Date().toISOString()
    }
    console.log('Saving entry:', entry)
    alert('Entry saved successfully!')

    setTitle('')
    setContent('')
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const isToday = (date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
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
          <div className="mt-4 bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigateMonth(-1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="font-medium text-gray-800">
                {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h3>
              <button
                onClick={() => navigateMonth(1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 p-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {generateCalendarDays().map((day, index) => {
                if (!day) return <div key={index} className="p-2" />
                const dayDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                const isSelected = dayDate.toDateString() === selectedDate.toDateString()
                const isTodayDate = dayDate.toDateString() === new Date().toDateString()
                return (
                  <button
                    key={index}
                    onClick={() => handleDateSelect(day)}
                    className={`p-2 text-sm rounded-lg transition-all hover:bg-purple-100 ${
                      isSelected
                        ? 'bg-purple-600 text-white'
                        : isTodayDate
                          ? 'bg-purple-100 text-purple-600 font-medium'
                          : 'text-gray-700 hover:text-purple-600'
                    }`}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <div className={`flex-1 p-4 ${selectedBackground}`}>
        <div className="max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Add a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full text-2xl font-bold bg-transparent border-none outline-none placeholder-gray-400 mb-6 ${selectedFont} text-gray-800`}
          />
          <textarea
            id="content-textarea"
            placeholder="Start typing here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`w-full h-96 bg-transparent border-none outline-none placeholder-gray-400 resize-none ${selectedFont} text-gray-700 leading-relaxed`}
          />
        </div>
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
            onClick={handleImageUpload}
            className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
          >
            <Image className="w-6 h-6" />
          </button>

          <button
            onClick={handleCameraCapture}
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
            onClick={() => togglePanel(setShowDrawingTools, showDrawingTools)}
            className={`p-3 rounded-xl transition-all ${showDrawingTools ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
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
          <div className="border-t border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Background Colors</p>
            <div className="grid grid-cols-4 gap-3">
              {backgrounds.map((bg) => (
                <button
                  key={bg.class}
                  onClick={() => {
                    setSelectedBackground(bg.class)
                    setShowBackgrounds(false)
                  }}
                  className={`p-3 rounded-xl border-2 transition-all ${selectedBackground === bg.class ? 'border-purple-600' : 'border-gray-200'}`}
                  style={{ backgroundColor: bg.color }}
                >
                  <span className="text-xs font-medium text-gray-700">{bg.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {showEmojis && (
          <div className="border-t border-gray-200 p-4 flex justify-center">
            <EmojiPicker onEmojiClick={onEmojiClick} width="100%" />
          </div>
        )}

        {showFonts && (
          <div className="border-t border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Font Styles</p>
            <div className="space-y-2">
              {fonts.map((font) => (
                <button
                  key={font.class}
                  onClick={() => {
                    setSelectedFont(font.class)
                    setShowFonts(false)
                  }}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedFont === font.class
                      ? 'border-purple-600 bg-purple-50 text-purple-600'
                      : 'border-gray-200 hover:bg-gray-50'
                  } ${font.class}`}
                >
                  {font.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {showStickers && (
          <div className="border-t border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Stickers</p>
            <div className="grid grid-cols-8 gap-2 max-h-32 overflow-y-auto">
              {stickers.map((sticker, index) => (
                <button
                  key={index}
                  onClick={() => insertSticker(sticker)}
                  className="text-2xl p-2 hover:bg-gray-100 rounded-lg transition-all"
                >
                  {sticker}
                </button>
              ))}
            </div>
          </div>
        )}

        {showDrawingTools && (
          <div className="border-t border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Drawing Tools</p>
            <div className="flex gap-3">
              <button
                onClick={handleDrawSticker}
                className="flex-1 p-3 rounded-lg border transition-all border-gray-200 hover:bg-gray-50 text-gray-700"
              >
                Start Drawing
              </button>
            </div>
          </div>
        )}

        {showRecordingTools && (
          <div className="border-t border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Audio Recording</p>
            <div className="flex gap-3">
              <button
                onClick={handleRecordToggle}
                className={`flex-1 p-3 rounded-lg border transition-all ${
                  isRecording ? 'bg-red-500 text-white border-red-600' : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                }`}
              >
                {isRecording ? 'Stop Recording' : 'Start Recording'}
              </button>
            </div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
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

export default AddEntryPage
