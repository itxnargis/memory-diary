
export function DrawingToolsPanel({ onDrawSticker }) {
  return (
    <div className="border-t border-gray-200 p-4">
      <p className="text-sm font-medium text-gray-700 mb-3">Drawing Tools</p>
      <div className="flex gap-3">
        <button
          onClick={onDrawSticker}
          className="flex-1 p-3 rounded-lg border transition-all border-gray-200 hover:bg-gray-50 text-gray-700"
        >
          Start Drawing
        </button>
      </div>
    </div>
  )
}
