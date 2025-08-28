"use client"

import { PenTool } from "lucide-react"

export function DrawingToolsPanel({ onDrawSticker }) {
  return (
    <div className="border-t border-gray-200 p-4 relative">
      <p className="text-sm font-medium text-gray-700 mb-3">Drawing Tools</p>
      <div className="flex gap-3">
        <div className="relative group">
          <button
            onClick={onDrawSticker}
            className="flex-1 p-3 rounded-lg border transition-all border-gray-200 hover:bg-gray-50 text-gray-700 flex items-center gap-2"
          >
            <PenTool className="w-4 h-4" />
            <span className="text-sm">Draw</span>
          </button>

          {/* Creative Hover Tooltip */}
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
            <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-4 w-64">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <PenTool className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Express Yourself</h4>
                  <p className="text-xs text-gray-500">Unleash your creativity</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                Sketch your thoughts, doodle your dreams, or illustrate your memories with our enhanced drawing tools.
              </p>
              <div className="text-xs italic text-purple-600 bg-purple-50 p-2 rounded-lg">
                "Every artist was first an amateur." - Ralph Waldo Emerson
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
