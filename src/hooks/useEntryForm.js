import { useState } from 'react'

export const useEntryForm = (textareaRef) => {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedFont, setSelectedFont] = useState('font-sans')
  const [selectedBackground, setSelectedBackground] = useState('bg-white')
  const [selectedTextColor, setSelectedTextColor] = useState('text-gray-800')
  const [selectedTextSize, setSelectedTextSize] = useState('text-base')
  const [showCalendar, setShowCalendar] = useState(false)
  const [showBackgrounds, setShowBackgrounds] = useState(false)
  const [showEmojis, setShowEmojis] = useState(false)
  const [showFonts, setShowFonts] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [showStickers, setShowStickers] = useState(false)
  const [showDrawingTools, setShowDrawingTools] = useState(false)
  const [showRecordingTools, setShowRecordingTools] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [drawings, setDrawings] = useState([])
  const [isDrawingMode, setIsDrawingMode] = useState(false)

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

  const handleImageUpload = (fileInputRef) => {
    fileInputRef.current?.click()
  }

  const handleCameraCapture = (cameraInputRef) => {
    cameraInputRef.current?.click()
  }

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      console.log('File selected:', file.name)
    }
  }

  const insertTextAtCursor = (textToInsert) => {
    const textarea = textareaRef.current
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
  }

  const insertSticker = (stickerPath) => {
    addDrawing(stickerPath, 50, 50);
  }

  const enterDrawingMode = () => {
    setShowCalendar(false)
    setShowBackgrounds(false)
    setShowEmojis(false)
    setShowFonts(false)
    setShowStickers(false)
    setShowDrawingTools(false)
    setShowRecordingTools(false)
    setIsDrawingMode(true)
  }

  const handleDrawSticker = () => {
    enterDrawingMode();
    setShowDrawingTools(false);
  }

  const insertBulletPoint = () => {
    const textarea = textareaRef.current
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
  }

  const insertHashtag = () => {
    insertTextAtCursor('#')
  }

  const addDrawing = (dataUrl, x = 0, y = 0) => {
    setDrawings((prevDrawings) => [...prevDrawings,
    { id: Date.now(), url: dataUrl, x, y },
    ])
  }

  const updateDrawingPosition = (id, newX, newY) => {
    setDrawings((prevDrawings) =>
      prevDrawings.map((drawing) =>
        drawing.id === id ? { ...drawing, x: newX, y: newY } : drawing
      )
    )
  }

  const handleSave = () => {
    if (!title.trim() && !content.trim() && drawings.length === 0) {
      alert('Please add a title, content, or a drawing to save your entry.')
      return
    }
    const entry = {
      id: Date.now(),
      date: selectedDate.toISOString().split('T')[0],
      title: title.trim(),
      content: content.trim(),
      font: selectedFont,
      background: selectedBackground,
      textColor: selectedTextColor,
      textSize: selectedTextSize,
      drawings: drawings.map(d => ({ url: d.url, x: d.x, y: d.y })),
      createdAt: new Date().toISOString(),
    }
    console.log('Saving entry:', entry)
    alert('Entry saved successfully!')
    setTitle('')
    setContent('')
    setDrawings([])
  }

  return {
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
    insertTextAtCursor,
    onEmojiClick,
    insertSticker,
    handleDrawSticker,
    insertBulletPoint,
    handleRecordToggle,
    insertHashtag,
    currentMonth,
    setCurrentMonth,
    handleDateSelect,
    navigateMonth,
    drawings,
    addDrawing,
    updateDrawingPosition,
    isDrawingMode,
    setIsDrawingMode,
    enterDrawingMode,
  }
}
