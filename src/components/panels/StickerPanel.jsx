"use client"

import { stickers } from "../../lib/constants"
import { Sticker } from "lucide-react"

export function StickerPanel({ onInsertSticker }) {
  return (
    <div className="border-t border-gray-200 p-4 relative">
      <div className="relative group">
        <p className="text-sm font-medium text-gray-700 mb-3">Stickers</p>

        {/* Creative Hover Tooltip */}
        <div className="absolute -top-20 right-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-4 w-64">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                <Sticker className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Playful Decorations</h4>
                <p className="text-xs text-gray-500">Add some sparkle</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Decorate your memories with fun stickers! Perfect for highlighting special moments and adding personality.
            </p>
            <div className="text-xs italic text-pink-600 bg-pink-50 p-2 rounded-lg">
              "Life is like a beautiful melody, only the lyrics are messed up." - Add some stickers to fix it! ✨
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-8 gap-2 max-h-32 overflow-y-auto">
        {stickers.map((sticker, index) => (
          <button
            key={index}
            onClick={() => onInsertSticker(sticker)}
            className="text-2xl p-2 hover:bg-gray-100 rounded-lg transition-all hover:scale-110"
          >
            {sticker}
          </button>
        ))}
      </div>
    </div>
  )
}
