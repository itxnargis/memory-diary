import { fonts, textColors, textSizes } from '../../lib/constants' 
import { useState } from 'react'
import { Check } from 'lucide-react'


export function TextStylingPanel({
  selectedFont,
  onSelectFont,
  selectedTextColor,
  onSelectTextColor,
  selectedTextSize,
  onSelectTextSize,
}) {
  const [activeTab, setActiveTab] = useState('fonts')

  return (
    <div className="border-t border-gray-200 p-4">
      <div className="flex justify-center gap-4 mb-4">
        <button
          onClick={() => setActiveTab('fonts')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'fonts' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          Fonts
        </button>
        <button
          onClick={() => setActiveTab('colors')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'colors' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          Colors
        </button>
        <button
          onClick={() => setActiveTab('sizes')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'sizes' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          Sizes
        </button>
      </div>

      {activeTab === 'fonts' && (
        <>
          <p className="text-sm font-medium text-gray-700 mb-3">Font Styles</p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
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
        </>
      )}

      {activeTab === 'colors' && (
        <>
          <p className="text-sm font-medium text-gray-700 mb-3">Text Colors</p>
          <div className="grid grid-cols-5 gap-3 max-h-48 overflow-y-auto">
            {textColors.map((color) => (
              <button
                key={color.class}
                onClick={() => onSelectTextColor(color.class)}
                className={`relative w-full aspect-square rounded-full border-2 transition-all flex items-center justify-center ${selectedTextColor === color.class ? 'border-purple-600' : 'border-gray-200 hover:border-purple-300'}`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {selectedTextColor === color.class && (
                  <Check className="w-5 h-5 text-white drop-shadow-sm" />
                )}
                <span className="sr-only">{color.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {activeTab === 'sizes' && (
        <>
          <p className="text-sm font-medium text-gray-700 mb-3">Text Sizes</p>
          <div className="grid grid-cols-3 gap-3">
            {textSizes.map((size) => (
              <button
                key={size.class}
                onClick={() => onSelectTextSize(size.class)}
                className={`p-3 rounded-lg border transition-all ${selectedTextSize === size.class
                  ? 'border-purple-600 bg-purple-50 text-purple-600'
                  : 'border-gray-200 hover:bg-gray-50'} ${size.class}`}
              >
                {size.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
