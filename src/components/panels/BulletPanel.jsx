import { bulletDesigns, numberedBullets } from "../../lib/constants"
import { useState } from "react"
import { PanelContainer } from "../PanelContainer"

export function BulletPanel({ onInsertBullet, onInsertNumberedBullet }) {
  const [activeTab, setActiveTab] = useState("symbols")

  return (
    <PanelContainer panelName="bullet" className="bg-white/95 backdrop-blur-xl border-t border-sky-100 shadow-xl rounded-t-2xl max-h-80 overflow-y-auto no-scrollbar">
      <div className="p-4 sm:p-5">

        <div className="flex justify-center gap-2 mb-5">
          {["symbols", "numbers"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                ${
                  activeTab === tab
                    ? "bg-sky-600 text-white shadow-md"
                    : "bg-sky-50 text-sky-700 hover:bg-sky-100"
                }`}
            >
              {tab === "symbols" ? "Symbols" : "Numbers"}
            </button>
          ))}
        </div>

        {activeTab === "symbols" && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 mb-3">
              Bullet Styles
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {bulletDesigns.map((bullet) => (
                <button
                  key={bullet.name}
                  onClick={() => onInsertBullet(bullet)}
                  className="group p-3 rounded-xl border border-sky-100 bg-white hover:bg-sky-50 hover:border-sky-300 transition-all text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-sky-100 text-sky-600 text-xl group-hover:bg-sky-600 group-hover:text-white transition">
                      {bullet.symbol}
                    </div>

                    <div>
                      <div className="font-medium text-sm text-gray-800">
                        {bullet.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {bullet.description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "numbers" && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 mb-3">
              Numbered Lists
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {numberedBullets.map((bullet) => (
                <button
                  key={bullet.name}
                  onClick={() => onInsertNumberedBullet(bullet)}
                  className="group p-3 rounded-xl border border-sky-100 bg-white hover:bg-sky-50 hover:border-sky-300 transition-all text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="min-w-[64px] text-center py-2 rounded-lg bg-sky-100 text-sky-600 font-mono text-sm group-hover:bg-sky-600 group-hover:text-white transition">
                      {bullet.format(0).slice(0, -1)}
                    </div>

                    <div>
                      <div className="font-medium text-sm text-gray-800">
                        {bullet.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {bullet.description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </PanelContainer>
  )
}
