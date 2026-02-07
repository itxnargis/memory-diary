import { useState, useEffect, useRef } from "react"
import { Sticker, RefreshCw } from "lucide-react"

export function StickerPanel({ onInsertSticker }) {
  const [stickers, setStickers] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("trending")

  const [offset, setOffset] = useState(0)
  const offsetRef = useRef(0)

  const categories = [
    { id: "trending", name: "🔥 Trending", searchTerms: ["trending"] },
    { id: "funny", name: "😂 Funny", searchTerms: ["funny", "lol", "haha", "comedy"] },
    { id: "cute", name: "🐶 Cute", searchTerms: ["cute", "kawaii", "adorable", "sweet"] },
    { id: "love", name: "❤️ Love", searchTerms: ["love", "heart", "romance", "kiss"] },
    { id: "happy", name: "😊 Happy", searchTerms: ["happy", "joy", "excited", "smile"] },
    { id: "sad", name: "😢 Sad", searchTerms: ["sad", "cry", "depressed", "tears"] },
    { id: "angry", name: "😡 Angry", searchTerms: ["angry", "mad", "rage", "frustrated"] },
    { id: "celebrate", name: "🎉 Celebrate", searchTerms: ["celebrate", "party", "congratulations", "yay"] },
    { id: "animals", name: "🐱 Animals", searchTerms: ["animals", "pets", "dogs", "cats", "wildlife"] },
    { id: "cartoon", name: "📺 Cartoon", searchTerms: ["cartoon", "animation", "disney", "pixar"] },
    { id: "anime", name: "🎌 Anime", searchTerms: ["anime", "manga", "japanese", "kawaii"] },
    { id: "memes", name: "🤣 Memes", searchTerms: ["memes", "dank", "viral", "internet"] }
  ]

  const getRandomSearchTerm = (categoryId) => {
    const category = categories.find(c => c.id === categoryId)
    if (!category) return categoryId

    const terms = category.searchTerms
    return terms[Math.floor(Math.random() * terms.length)]
  }

  const fetchGiphyStickers = async (category, forceNew = false) => {
    setLoading(true)

    try {
      let url
      const searchTerm = getRandomSearchTerm(category)

      if (category === "trending") {
        const newOffset = forceNew ? Math.floor(Math.random() * 100) : offsetRef.current
        url = `https://api.giphy.com/v1/stickers/trending?api_key=${import.meta.env.VITE_GIPHY_API_KEY}&limit=30&offset=${newOffset}&rating=g`
        offsetRef.current = newOffset + 30
      } else {
        const newOffset = forceNew ? Math.floor(Math.random() * 50) : offsetRef.current
        url = `https://api.giphy.com/v1/stickers/search?api_key=${import.meta.env.VITE_GIPHY_API_KEY}&q=${searchTerm}&limit=30&offset=${newOffset}&rating=g`
        offsetRef.current = newOffset + 30
      }

      console.log(`Fetching: ${searchTerm} with offset ${offsetRef.current}`)
      const response = await fetch(url)
      const data = await response.json()

      if (data.data && data.data.length > 0) {
        const stickerData = data.data.map(gif => ({
          id: gif.id,
          url: gif.images.fixed_height.url,
          title: gif.title || `${searchTerm} sticker`,
          preview: gif.images.preview_gif?.url || gif.images.fixed_height_small.url
        }))
        setStickers(stickerData)
      } else {
        console.log("No results, trying different term...")
        if (category !== "trending") {
          const fallbackTerm = getRandomSearchTerm(category)
          const fallbackUrl = `https://api.giphy.com/v1/stickers/search?api_key=${import.meta.env.VITE_GIPHY_API_KEY}&q=${fallbackTerm}&limit=30&rating=g`
          const fallbackResponse = await fetch(fallbackUrl)
          const fallbackData = await fallbackResponse.json()

          if (fallbackData.data) {
            const fallbackStickers = fallbackData.data.map(gif => ({
              id: gif.id,
              url: gif.images.fixed_height.url,
              title: gif.title || `${fallbackTerm} sticker`,
              preview: gif.images.preview_gif?.url || gif.images.fixed_height_small.url
            }))
            setStickers(fallbackStickers)
          }
        }
      }
    } catch (error) {
      console.error("Error fetching GIPHY stickers:", error)
      setStickers(getFallbackStickers())
    } finally {
      setLoading(false)
    }
  }

  const getFallbackStickers = () => {
    const allFallbackStickers = [
      { id: "1", url: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif", title: "Happy Dance" },
      { id: "2", url: "https://media.giphy.com/media/26tknCqiJrBQG6DrC/giphy.gif", title: "Love Heart" },
      { id: "3", url: "https://media.giphy.com/media/xT5LMHxhOfscxPfIfm/giphy.gif", title: "Funny Cat" },
      { id: "4", url: "https://media.giphy.com/media/3o7abAHdYvZdBNnGZq/giphy.gif", title: "Celebrate" },
      { id: "5", url: "https://media.giphy.com/media/l0MYJnJQ4EiYLxvQ4/giphy.gif", title: "Cute Dog" },
      { id: "6", url: "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif", title: "Laughing" },
      { id: "7", url: "https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif", title: "Party Time" },
      { id: "8", url: "https://media.giphy.com/media/3o7TKsQ8gTp3WqXq1q/giphy.gif", title: "Wow Face" },
      { id: "9", url: "https://media.giphy.com/media/l0MYC0LajbaPoEADu/giphy.gif", title: "Excited" },
      { id: "10", url: "https://media.giphy.com/media/26ufh7EhN1Q5hFh28/giphy.gif", title: "Cool" },
      { id: "11", url: "https://media.giphy.com/media/3o6Zt6ML6BklcajjsA/giphy.gif", title: "Hi There" },
      { id: "12", url: "https://media.giphy.com/media/l41lUJ1YoZBpKcXyg/giphy.gif", title: "Bye Bye" },
      { id: "13", url: "https://media.giphy.com/media/26xBI73gWquCBBCDe/giphy.gif", title: "Wink" },
      { id: "14", url: "https://media.giphy.com/media/3o7TKsQ8gTp3WqXq1q/giphy.gif", title: "Shocked" },
      { id: "15", url: "https://media.giphy.com/media/l0MYC0LajbaPoEADu/giphy.gif", title: "Dance" },
      { id: "16", url: "https://media.giphy.com/media/26ufh7EhN1Q5hFh28/giphy.gif", title: "Thumbs Up" },
      { id: "17", url: "https://media.giphy.com/media/3o6Zt6ML6BklcajjsA/giphy.gif", title: "Hello" },
      { id: "18", url: "https://media.giphy.com/media/l41lUJ1YoZBpKcXyg/giphy.gif", title: "Goodbye" },
      { id: "19", url: "https://media.giphy.com/media/26xBI73gWquCBBCDe/giphy.gif", title: "Flirt" },
      { id: "20", url: "https://media.giphy.com/media/3o7TKsQ8gTp3WqXq1q/giphy.gif", title: "Surprised" },
      { id: "21", url: "https://media.giphy.com/media/l0MYC0LajbaPoEADu/giphy.gif", title: "Jump" },
      { id: "22", url: "https://media.giphy.com/media/26ufh7EhN1Q5hFh28/giphy.gif", title: "OK" },
      { id: "23", url: "https://media.giphy.com/media/3o6Zt6ML6BklcajjsA/giphy.gif", title: "Wave" },
      { id: "24", url: "https://media.giphy.com/media/l41lUJ1YoZBpKcXyg/giphy.gif", title: "Sleep" }
    ]

    return [...allFallbackStickers]
      .sort(() => 0.5 - Math.random())
      .slice(0, 12)
  }

  useEffect(() => {
    fetchGiphyStickers("trending", true)
  }, [])

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
    fetchGiphyStickers(categoryId, true)
  }

  const refreshStickers = () => {
    offsetRef.current = Math.floor(Math.random() * 100)
    fetchGiphyStickers(selectedCategory, true)
  }

  const handleStickerClick = (stickerUrl) => {
    onInsertSticker(stickerUrl)
  }

  return (
    <div className="border-t border-gray-200 p-4 relative">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sky-700 rounded-lg flex items-center justify-center">
              <Sticker className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-800">Random GIF Stickers</h3>
              <p className="text-xs text-gray-500">New stickers each refresh</p>
            </div>
          </div>
          <button
            onClick={refreshStickers}
            disabled={loading}
            className="flex items-center gap-1 text-xs px-3 py-1.5 bg-sky-700 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 shadow-sm hover:shadow"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Loading...' : 'New Stickers'}
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${selectedCategory === cat.id
                  ? "bg-sky-500 text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 max-h-32 overflow-y-auto no-scrollbar">
            {stickers.map((sticker) => (
              <button
                key={sticker.id}
                onClick={() => handleStickerClick(sticker.url)}
                className="group relative aspect-square rounded-lg overflow-hidden hover:scale-105 transition-transform bg-gray-100 border border-gray-200 shadow-sm hover:shadow"
                title="Click to add sticker"
              >
                <img
                  src={sticker.preview || sticker.url}
                  alt={sticker.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "https://media.giphy.com/media/3o7abAHdYvZdBNnGZq/giphy.gif"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}