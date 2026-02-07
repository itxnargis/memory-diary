import { hashtagCategories } from "../../lib/constants"
import { useState } from "react"
import { PanelContainer } from "../PanelContainer"

export function HashtagPanel({ onInsertHashtag }) {
  const [selectedCategory, setSelectedCategory] = useState(
    hashtagCategories[0]?.category || null
  )

  const currentHashtags = selectedCategory
    ? hashtagCategories.find((cat) => cat.category === selectedCategory)?.hashtags || []
    : []

  return (
    <PanelContainer panelName="hashtag" className="bg-white/95 backdrop-blur-xl border-t border-sky-100 shadow-xl rounded-t-2xl max-h-80 overflow-y-auto no-scrollbar">
      <div className="p-4 sm:p-5">

        <div className="mb-4 px-2 sm:px-4 md:px-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
            Discover
          </p>
          <h3 className="text-base font-semibold text-gray-800">
            Trending Hashtags
          </h3>
        </div>

        <div className="flex gap-2 mb-5 overflow-x-auto no-scrollbar pb-1 px-2 sm:px-4 md:px-16">
          {hashtagCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all
                ${
                  selectedCategory === cat.category
                    ? "bg-sky-600 text-white shadow-md"
                    : "bg-sky-50 text-sky-700 hover:bg-sky-100"
                }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {selectedCategory && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 mb-3 px-2 sm:px-4 md:px-16">
              {selectedCategory}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 px-2 sm:px-4 md:px-16 pb-12">
              {currentHashtags.map((hashtag) => (
                <button
                  key={hashtag}
                  onClick={() => onInsertHashtag(hashtag)}
                  className="group p-3 rounded-xl border border-sky-100 bg-white hover:bg-sky-50 hover:border-sky-300 transition-all text-left"
                >
                  <span className="text-sm font-medium text-sky-700 group-hover:text-sky-600">
                    {hashtag}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-sky-100">
          <button
            onClick={() => onInsertHashtag("#")}
            className="w-full p-3 rounded-xl border-2 border-dashed border-sky-200 text-sky-600 font-medium
                       hover:bg-sky-50 hover:border-sky-400 transition-all"
          >
            + Create your own hashtag
          </button>
        </div>
      </div>
    </PanelContainer>
  )
}
