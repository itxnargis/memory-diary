import { bulletDesigns, numberedBullets } from "../../lib/constants"
import { useState } from "react"

export function BulletPanel({ onInsertBullet, onInsertNumberedBullet }) {
  const [activeTab, setActiveTab] = useState("symbols")

  return (
    <div className="bg-white border-t border-gray-200 shadow-lg max-h-80 overflow-y-auto">
      <div className="p-4">
        <div className="flex justify-center gap-2 mb-4">
          <button
            onClick={() => setActiveTab("symbols")}
            className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              activeTab === "symbols" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Symbols
          </button>
          <button
            onClick={() => setActiveTab("numbers")}
            className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              activeTab === "numbers" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Numbers
          </button>
        </div>

        {activeTab === "symbols" && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">Bullet Designs</p>
            <div className="grid grid-cols-2 gap-2">
              {bulletDesigns.map((bullet) => (
                <button
                  key={bullet.name}
                  onClick={() => onInsertBullet(bullet)}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-purple-50 hover:border-purple-300 transition-all text-left"
                >
                  <span className="text-xl text-purple-600">{bullet.symbol}</span>
                  <div>
                    <div className="font-medium text-sm text-gray-800">{bullet.name}</div>
                    <div className="text-xs text-gray-500">{bullet.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "numbers" && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">Numbered Lists</p>
            <div className="grid grid-cols-1 gap-2">
              {numberedBullets.map((bullet) => (
                <button
                  key={bullet.name}
                  onClick={() => onInsertNumberedBullet(bullet)}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-purple-50 hover:border-purple-300 transition-all text-left"
                >
                  <span className="text-lg text-purple-600 font-mono min-w-[60px]">
                    {bullet.format(0).slice(0, -1)}
                  </span>
                  <div>
                    <div className="font-medium text-sm text-gray-800">{bullet.name}</div>
                    <div className="text-xs text-gray-500">{bullet.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
