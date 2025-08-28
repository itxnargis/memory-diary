import EmojiPicker from "emoji-picker-react"
import { Smile } from "lucide-react"

export function EmojiPanel({ onEmojiClick }) {
  return (
    <div className="border-t border-gray-200 p-4 relative">
      <div className="relative group">
        {/* Creative Hover Tooltip */}
        <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-4 w-64">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                <Smile className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Emotional Expression</h4>
                <p className="text-xs text-gray-500">Say it with emojis</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Add colorful emojis to bring life and emotion to your diary entries. Sometimes a picture is worth a
              thousand words! 😊
            </p>
            <div className="text-xs italic text-yellow-600 bg-yellow-50 p-2 rounded-lg">
              "A smile is the universal welcome." - Max Eastman
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <EmojiPicker onEmojiClick={onEmojiClick} width="100%" />
        </div>
      </div>
    </div>
  )
}
