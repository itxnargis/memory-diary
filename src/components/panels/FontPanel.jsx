"use client"

import { fonts } from "../../lib/constants"
import { Type } from "lucide-react"

export function FontPanel({ selectedFont, onSelectFont }) {
  return (
    <div className="border-t border-gray-200 p-4 relative">
      <div className="relative group">
        <p className="text-sm font-medium text-gray-700 mb-3">Font Styles</p>

        {/* Creative Hover Tooltip */}
        <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-4 w-72">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <Type className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Typography Magic</h4>
                <p className="text-xs text-gray-500">Words have power</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Choose the perfect font to match your mood and give your words the personality they deserve.
            </p>
            <div className="text-xs italic text-blue-600 bg-blue-50 p-2 rounded-lg">
              "Typography is the craft of endowing human language with a durable visual form." - Robert Bringhurst
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {fonts.map((font) => (
          <button
            key={font.class}
            onClick={() => onSelectFont(font.class)}
            className={`w-full text-left p-3 rounded-lg border transition-all ${
              selectedFont === font.class
                ? "border-purple-600 bg-purple-50 text-purple-600"
                : "border-gray-200 hover:bg-gray-50"
            } ${font.class}`}
          >
            {font.name}
          </button>
        ))}
      </div>
    </div>
  )
}
