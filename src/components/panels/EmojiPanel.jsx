import EmojiPicker from "emoji-picker-react"
import { Smile } from "lucide-react"
import { PanelContainer } from "../PanelContainer"

export function EmojiPanel({ onEmojiClick, isActive }) {
  return (
    <PanelContainer
      panelName="emoji"
      className="border-t border-gray-200 p-4 relative"
    >
      <div className="relative">

        {isActive && (
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 z-50">
            <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-4 w-64">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Smile className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Emotional Expression
                  </h4>
                  <p className="text-xs text-gray-500">
                    Say it with emojis
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-2">
                Add colorful emojis to bring life and emotion to your diary entries.
              </p>

              <div className="text-xs italic text-yellow-600 bg-yellow-50 p-2 rounded-lg">
                "A smile is the universal welcome."
              </div>
            </div>
          </div>
        )}

        <div className="w-full max-h-36 overflow-y-auto no-scrollbar">
          <EmojiPicker onEmojiClick={onEmojiClick} width="100%" />
        </div>
      </div>
    </PanelContainer>
  )
}
