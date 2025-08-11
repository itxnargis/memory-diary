import { hashtagCategories } from "../../lib/constants"
import { useState } from "react"

export function HashtagPanel({ onInsertHashtag }) {
  const [selectedCategory, setSelectedCategory] = useState(hashtagCategories[0]?.category || null)

  const currentHashtags = selectedCategory
    ? hashtagCategories.find((cat) => cat.category === selectedCategory)?.hashtags || []
    : []

  return (
    <div className="bg-white border-t border-gray-200 shadow-lg max-h-80 overflow-y-auto">
      <div className="p-4">
        <p className="text-sm font-medium text-gray-700 mb-3">Popular Hashtags</p>

        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {hashtagCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                selectedCategory === cat.category
                  ? "bg-purple-100 text-purple-600"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {selectedCategory && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">{selectedCategory}</p>
            <div className="grid grid-cols-2 gap-2">
              {currentHashtags.map((hashtag) => (
                <button
                  key={hashtag}
                  onClick={() => onInsertHashtag(hashtag)}
                  className="p-2 rounded-lg border border-gray-200 hover:bg-purple-50 hover:border-purple-300 transition-all text-left text-sm font-medium text-purple-600"
                >
                  {hashtag}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={() => onInsertHashtag("#")}
            className="w-full p-3 rounded-lg border-2 border-dashed border-gray-300 hover:border-purple-400 hover:bg-purple-50 transition-all text-gray-600 hover:text-purple-600 font-medium"
          >
            + Add Custom Hashtag
          </button>
        </div>
      </div>
    </div>
  )
}
