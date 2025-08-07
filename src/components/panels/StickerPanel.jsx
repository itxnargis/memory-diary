import { stickers } from "../../lib/constants";

export function StickerPanel({ onInsertSticker }) {
  return (
    <div className="border-t border-gray-200 p-4">
      <p className="text-sm font-medium text-gray-700 mb-3">Stickers</p>
      <div className="grid grid-cols-8 gap-2 max-h-32 overflow-y-auto">
        {stickers.map((sticker, index) => (
          <button
            key={index}
            onClick={() => onInsertSticker(sticker)}
            className="text-2xl p-2 hover:bg-gray-100 rounded-lg transition-all"
          >
            {sticker}
          </button>
        ))}
      </div>
    </div>
  )
}
