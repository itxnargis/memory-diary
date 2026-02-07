"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { drawingColors, brushSizes, imageBackgroundCategories } from "../lib/constants"
import { Eraser, Pencil, Check, X, Highlighter, Paintbrush, Minus, Circle } from "lucide-react"
import { PanelContainer } from "./PanelContainer"

export function DrawingCanvas({ onSave, onCancel }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawingColor, setDrawingColor] = useState(drawingColors[0].hex)
  const [brushSize, setBrushSize] = useState(brushSizes[1].size)
  const [tool, setTool] = useState("pencil")
  const [canvasBackground, setCanvasBackground] = useState({
    type: "color",
    value: "#FFFFFF",
  })

  const getContext = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
    }
    return ctx
  }, [])

  const drawBackground = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = getContext()
    if (!ctx) return

    ctx.save()
    ctx.globalCompositeOperation = "source-over"
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if (canvasBackground.type === "color") {
      ctx.fillStyle = canvasBackground.value
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    } else if (canvasBackground.type === "image") {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.src = canvasBackground.value
      img.onload = () => {
        const aspectRatio = img.width / img.height
        let drawWidth = canvas.width
        let drawHeight = canvas.height
        let offsetX = 0
        let offsetY = 0

        if (canvas.width / canvas.height > aspectRatio) {
          drawHeight = canvas.width / aspectRatio
          offsetY = (canvas.height - drawHeight) / 2
        } else {
          drawWidth = canvas.height * aspectRatio
          offsetX = (canvas.width - drawWidth) / 2
        }
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
      }
      img.onerror = () => {
        ctx.fillStyle = "#FFFFFF"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
    }
    ctx.restore()
  }, [getContext, canvasBackground])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const canvasWidth = 500
    const canvasHeight = 350

    canvas.width = canvasWidth
    canvas.height = canvasHeight
    canvas.style.width = `${canvasWidth}px`
    canvas.style.height = `${canvasHeight}px`

    drawBackground()
  }, [drawBackground])

  const getEventPos = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }

    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height

    let clientX, clientY

    if (e.touches && e.touches[0]) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
    } else {
      clientX = e.clientX
      clientY = e.clientY
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    }
  }

  const startDrawing = (e) => {
    e.preventDefault()
    setIsDrawing(true)
    const ctx = getContext()
    if (ctx) {
      const pos = getEventPos(e)
      ctx.beginPath()
      ctx.moveTo(pos.x, pos.y)
    }
  }

  const draw = (e) => {
    e.preventDefault()
    if (!isDrawing) return

    const ctx = getContext()
    if (ctx) {
      const pos = getEventPos(e)

      ctx.lineWidth = brushSize
      if (tool === "pencil") {
        ctx.globalCompositeOperation = "source-over"
        ctx.strokeStyle = drawingColor
      } else if (tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out"
        ctx.strokeStyle = "rgba(0,0,0,1)"
      } else if (tool === "marker") {
        ctx.globalCompositeOperation = "source-over"
        ctx.strokeStyle = drawingColor
        ctx.lineWidth = brushSize * 2
      } else if (tool === "highlighter") {
        ctx.globalCompositeOperation = "source-over"
        ctx.strokeStyle = "rgba(255, 255, 0, 0.8)"
        ctx.lineWidth = brushSize * 3
      } else if (tool === "brush") {
        ctx.globalCompositeOperation = "source-over"
        ctx.strokeStyle = drawingColor
        ctx.lineWidth = brushSize * 1.5
      } else if (tool === "line") {
        ctx.globalCompositeOperation = "source-over"
        ctx.strokeStyle = drawingColor
        ctx.lineWidth = brushSize
        ctx.lineCap = "butt"
        ctx.lineJoin = "miter"
      }
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
    }
  }

  const stopDrawing = (e) => {
    e.preventDefault()
    setIsDrawing(false)
    const ctx = getContext()
    if (ctx) {
      ctx.closePath()
    }
  }

  const clearCanvas = () => {
    drawBackground()
  }

  const handleSave = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const dataUrl = canvas.toDataURL("image/png")
      onSave(dataUrl)
    }
  }

  const getBackgroundImages = () => {
    const selectedImages = []
    imageBackgroundCategories.forEach((category) => {
      selectedImages.push(...category.images.slice(0, 2))
    })
    return selectedImages.slice(0, 12)
  }

  const backgroundImages = getBackgroundImages()

  return (
    <PanelContainer panelName="" className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto no-scrollbar">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800 text-center">Enhanced Drawing Canvas</h3>
        </div>

        <div className="p-16">
          <div ref={containerRef} className="flex justify-center mb-6">
            <div className="border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg bg-white">
              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="block cursor-crosshair touch-none"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  display: "block",
                }}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-center gap-3 flex-wrap">
              <button
                onClick={() => setTool("pencil")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  tool === "pencil"
                    ? "bg-purple-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Pencil className="w-4 h-4" />
                Pencil
              </button>

              <button
                onClick={() => setTool("marker")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  tool === "marker"
                    ? "bg-purple-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Paintbrush className="w-4 h-4" />
                Marker
              </button>

              <button
                onClick={() => setTool("highlighter")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  tool === "highlighter"
                    ? "bg-purple-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Highlighter className="w-4 h-4" />
                Highlighter
              </button>

              <button
                onClick={() => setTool("brush")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  tool === "brush"
                    ? "bg-purple-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Circle className="w-4 h-4" />
                Brush
              </button>

              <button
                onClick={() => setTool("line")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  tool === "line" ? "bg-purple-600 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Minus className="w-4 h-4" />
                Line
              </button>

              <button
                onClick={() => setTool("eraser")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  tool === "eraser"
                    ? "bg-purple-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Eraser className="w-4 h-4" />
                Eraser
              </button>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3 text-center">Drawing Colors</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {drawingColors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setDrawingColor(color.hex)}
                    className={`w-10 h-10 rounded-full border-3 transition-all flex items-center justify-center shadow-sm ${
                      drawingColor === color.hex
                        ? "border-purple-600 scale-110 shadow-md"
                        : "border-gray-300 hover:border-purple-400 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {drawingColor === color.hex && <Check className="w-5 h-5 text-white drop-shadow-lg" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3 text-center">Brush Size</h4>
              <div className="flex justify-center gap-3">
                {brushSizes.map((size) => (
                  <button
                    key={size.name}
                    onClick={() => setBrushSize(size.size)}
                    className={`p-4 rounded-lg transition-all flex items-center justify-center min-w-[60px] ${
                      brushSize === size.size
                        ? "bg-purple-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                    title={size.name}
                  >
                    <div
                      className="rounded-full bg-current"
                      style={{
                        width: Math.max(size.size, 4),
                        height: Math.max(size.size, 4),
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-4 text-center">Canvas Background</h4>

              <div className="mb-4">
                <h5 className="text-xs font-medium text-gray-600 mb-2 text-center">Colors</h5>
                <div className="flex flex-wrap justify-center gap-2">
                  {drawingColors.slice(0, 8).map((color) => (
                    <button
                      key={`bg-color-${color.hex}`}
                      onClick={() => setCanvasBackground({ type: "color", value: color.hex })}
                      className={`w-8 h-8 rounded border-2 transition-all ${
                        canvasBackground.type === "color" && canvasBackground.value === color.hex
                          ? "border-purple-600 scale-110 shadow-md"
                          : "border-gray-300 hover:border-purple-400"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={`Background: ${color.name}`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-medium text-gray-600 mb-2 text-center">Images</h5>
                <div className="grid grid-cols-6 gap-2 max-h-32 overflow-y-auto p-2 border rounded-lg bg-gray-50 no-scrollbar">
                  {backgroundImages.map((image) => (
                    <button
                      key={`bg-image-${image.path}`}
                      onClick={() => setCanvasBackground({ type: "image", value: image.path })}
                      className={`relative aspect-square rounded border-2 transition-all overflow-hidden ${
                        canvasBackground.type === "image" && canvasBackground.value === image.path
                          ? "border-purple-600 scale-105 shadow-md"
                          : "border-gray-300 hover:border-purple-400"
                      }`}
                      title={`Background: ${image.name}`}
                    >
                      <img
                        src={image.path || "/placeholder.svg"}
                        alt={image.name}
                        className="w-full h-full object-cover"
                      />
                      {canvasBackground.type === "image" && canvasBackground.value === image.path && (
                        <div className="absolute inset-0 bg-purple-600 bg-opacity-30 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white drop-shadow-lg" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={clearCanvas}
            className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all font-medium shadow-sm"
          >
            Clear Canvas
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-3 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-all flex items-center gap-2 font-medium shadow-sm"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all flex items-center gap-2 font-medium shadow-sm"
          >
            <Check className="w-4 h-4" />
            Save Drawing
          </button>
        </div>
      </div>
    </PanelContainer>
  )
}
