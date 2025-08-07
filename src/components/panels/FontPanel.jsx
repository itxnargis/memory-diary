import { fonts } from "../../lib/constants";

export function FontPanel({ selectedFont, onSelectFont }) {
  return (
    <div className="border-t border-gray-200 p-4">
      <p className="text-sm font-medium text-gray-700 mb-3">Font Styles</p>
      <div className="space-y-2">
        {fonts.map((font) => (
          <button
            key={font.class}
            onClick={() => onSelectFont(font.class)}
            className={`w-full text-left p-3 rounded-lg border transition-all ${selectedFont === font.class
              ? 'border-purple-600 bg-purple-50 text-purple-600'
              : 'border-gray-200 hover:bg-gray-50'} ${font.class}`}
          >
            {font.name}
          </button>
        ))}
      </div>
    </div>
  )
}
