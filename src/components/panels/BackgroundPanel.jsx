import { solidBackgrounds, imageBackgroundCategories } from '../../lib/constants'
import { useState } from 'react'
import { Check } from 'lucide-react'

export function BackgroundPanel({ selectedBackground, onSelectBackground }) {
  const [viewMode, setViewMode] = useState('colors')
  const [selectedCategory, setSelectedCategory] = useState(imageBackgroundCategories[0]?.category || null)

  const currentImages = selectedCategory
    ? imageBackgroundCategories.find(cat => cat.category === selectedCategory)?.images || []
    : []

  return (
    <div className="border-t border-gray-200 p-4">
      <div className="flex justify-center gap-4 mb-4">
        <button
          onClick={() => { setViewMode('colors'); setSelectedCategory(null); }}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${viewMode === 'colors' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          Colors
        </button>
        <button
          onClick={() => { setViewMode('images'); setSelectedCategory(imageBackgroundCategories[0]?.category || null); }}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${viewMode === 'images' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          Images
        </button>
      </div>

      {viewMode === 'colors' && (
        <>
          <p className="text-sm font-medium text-gray-700 mb-3">Solid Colors</p>
          <div className="grid grid-cols-4 gap-3">
            {solidBackgrounds.map((bg) => (
              <button
                key={bg.class}
                onClick={() => onSelectBackground(bg.class)}
                className={`relative p-3 rounded-xl border-2 transition-all flex flex-col items-center justify-center ${selectedBackground === bg.class ? 'border-purple-600 ring-2 ring-purple-500 ring-opacity-50' : 'border-gray-200 hover:border-purple-300'}`}
                style={{ backgroundColor: bg.color }}
                title={bg.name}
              >
                <div
                  className="w-full h-16 rounded-lg mb-2"
                  style={{ backgroundColor: bg.color }}
                />
                <span className="text-xs font-medium text-gray-700 truncate w-full text-center">{bg.name}</span>
                {selectedBackground === bg.class && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </>
      )}

      {viewMode === 'images' && (
        <>
          <p className="text-sm font-medium text-gray-700 mb-3">Image Categories</p>
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {imageBackgroundCategories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedCategory === cat.category ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {selectedCategory && (
            <>
              <p className="text-sm font-medium text-gray-700 mb-3">{selectedCategory} Images</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-48 overflow-y-auto">
                {currentImages.map((img) => (
                  <button
                    key={img.path}
                    onClick={() => onSelectBackground(img.path)}
                    className={`relative w-full aspect-video rounded-lg overflow-hidden border-2 transition-all group ${selectedBackground === img.path ? 'border-purple-600 ring-2 ring-purple-500 ring-opacity-50' : 'border-gray-200 hover:border-purple-300'}`}
                  >
                    <img
                      src={img.path || "/placeholder.svg"}
                      alt={img.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs font-medium text-center p-1">{img.name}</span>
                    </div>
                    {selectedBackground === img.path && (
                      <div className="absolute inset-0 flex items-center justify-center bg-purple-600 bg-opacity-50">
                        <Check className="w-8 h-8 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}