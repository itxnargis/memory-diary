export function RecordingToolsPanel({ isRecording, onRecordToggle }) {
  return (
    <div className="border-t border-gray-200 p-4">
      <p className="text-sm font-medium text-gray-700 mb-3">Audio Recording</p>
      <div className="flex gap-3">
        <button
          onClick={onRecordToggle}
          className={`flex-1 p-3 rounded-lg border transition-all ${isRecording ? 'bg-red-500 text-white border-red-600' : 'border-gray-200 hover:bg-gray-50 text-gray-700'}`}
        >
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </button>
      </div>
    </div>
  )
}
