import EmojiPicker from 'emoji-picker-react'

export function EmojiPanel({ onEmojiClick }) {
  return (
    <div className="border-t border-gray-200 p-4 flex justify-center">
      <EmojiPicker onEmojiClick={onEmojiClick} width="100%" />
    </div>
  )
}
