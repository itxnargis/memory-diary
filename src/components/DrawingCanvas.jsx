import { useRef, useEffect, useState, useCallback } from 'react'
import { drawingColors, brushSizes } from '../lib/constants'
import { Eraser, Pencil, Check, X } from 'lucide-react'

export function DrawingCanvas({ onSave, onCancel }) {
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawingColor, setDrawingColor] = useState(drawingColors[0].hex)
  const [brushSize, setBrushSize] = useState(brushSizes[1].size)
  const [tool, setTool] = useState('pencil')

  const getContext = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
    }
    return ctx
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const parent = canvas.parentElement
    if (parent) {
      canvas.width = parent.clientWidth * window.devicePixelRatio
      canvas.height = parent.clientHeight * window.devicePixelRatio
      canvas.style.width = `${parent.clientWidth}px`
      canvas.style.height = `${parent.clientHeight}px`
    }

    const ctx = getContext()
    if (ctx) {
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio)
    }
  }, [getContext])

  const startDrawing = (e) => {
    setIsDrawing(true)
    const ctx = getContext()
    if (ctx) {
      ctx.beginPath()
      ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
    }
  }

  const draw = (e) => {
    if (!isDrawing) return
    const ctx = getContext()
    if (ctx) {
      ctx.lineWidth = brushSize
      ctx.strokeStyle = tool === 'pencil' ? drawingColor : '#FFFFFF'
      ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
      ctx.stroke()
    }
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    const ctx = getContext()
    if (ctx) {
      ctx.closePath()
    }
  }

  const clearCanvas = () => {
    const ctx = getContext()
    const canvas = canvasRef.current
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio)
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio)
    }
  }

  const handleSave = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const dataUrl = canvas.toDataURL('image/png')
      onSave(dataUrl)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 bg-gray-800 rounded-lg shadow-xl">
      <div className="flex-grow w-full max-w-3xl bg-white rounded-lg overflow-hidden relative">
        <canvas
          ref={canvasRef}
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={stopDrawing}
          onPointerLeave={stopDrawing}
          className="w-full h-full touch-none"
        />
      </div>
      <div className="mt-4 w-full max-w-3xl bg-white p-3 rounded-lg shadow-md flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setTool('pencil')}
          className={`p-2 rounded-full transition-all ${tool === 'pencil' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          title="Pencil"
        >
          <Pencil className="w-5 h-5" />
        </button>
        <button
          onClick={() => setTool('eraser')}
          className={`p-2 rounded-full transition-all ${tool === 'eraser' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          title="Eraser"
        >
          <Eraser className="w-5 h-5" />
        </button>

        <div className="flex gap-2 overflow-x-auto py-1">
          {drawingColors.map((color) => (
            <button
              key={color.hex}
              onClick={() => setDrawingColor(color.hex)}
              className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${drawingColor === color.hex ? 'border-purple-600' : 'border-gray-300 hover:border-purple-300'}`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            >
              {drawingColor === color.hex && <Check className="w-4 h-4 text-white drop-shadow-sm" />}
              <span className="sr-only">{color.name}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {brushSizes.map((size) => (
            <button
              key={size.name}
              onClick={() => setBrushSize(size.size)}
              className={`p-2 rounded-full transition-all ${brushSize === size.size ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              title={size.name}
            >
              <div className="rounded-full bg-current" style={{ width: size.size, height: size.size }} />
              <span className="sr-only">{size.name}</span>
            </button>
          ))}
        </div>

        <button
          onClick={clearCanvas}
          className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all"
        >
          Clear
        </button>
        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-all"
        >
          <Check className="w-4 h-4 inline-block mr-2" />Done
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-gray-300 text-gray-800 hover:bg-gray-400 transition-all"
        >
          <X className="w-4 h-4 inline-block mr-2" />Cancel
        </button>
      </div>
    </div>
  )
}
