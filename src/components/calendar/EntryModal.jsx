import { X } from "lucide-react";

export default function EntryModal({
  showEntryModal,
  editingEntry,
  newEntry,
  entryType,
  entryDetails,
  selectedDate,
  saving,
  onClose,
  onNewEntryChange,
  onEntryTypeChange,
  onEntryDetailsChange,
  onSave,
}) {
  if (!showEntryModal) return null;

  return (
    <div className="fixed inset-0 bg-amber-50/80 backdrop-blur-sm flex items-center justify-center p-4 z-60 font-serif">
      <div className="bg-[#faf6eb] rounded-xl w-full max-w-3xl p-6 shadow-xl max-h-[90vh] overflow-y-auto border-2 border-sky-300">
        {/* Diary-style header with date and controls */}
        <div className="flex items-start justify-between mb-6 border-b-2 border-sky-300 pb-4">
          <div className="flex-1">
            <h5 className="text-2xl font-semibold text-sky-900 mb-2">
              {editingEntry ? "Edit Memory" : "New Memory"}
            </h5>
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 px-4 py-2 rounded-lg border border-sky-300">
                <p className="text-lg font-medium text-sky-800">
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p className="text-sm text-sky-600">
                  {selectedDate.toLocaleDateString("en-US", {
                    year: "numeric",
                  })}
                </p>
              </div>

              {/* Entry Type Selection */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-sky-800">Type:</span>
                <select
                  value={entryType}
                  onChange={(e) => onEntryTypeChange(e.target.value)}
                  className="bg-sky-50 border border-sky-300 rounded-lg px-3 py-1 text-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
                >
                  <option value="memory">Memory</option>
                  <option value="mood">Mood</option>
                  <option value="event">Event</option>
                  <option value="birthday">Birthday</option>
                  <option value="note">Note</option>
                  <option value="countdown">Countdown</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-sky-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-sky-700" />
          </button>
        </div>

        {/* Diary content area */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left column - entry content */}
          <div className="flex-1">
            <div className="mb-6">
              <textarea
                value={newEntry}
                onChange={(e) => onNewEntryChange(e.target.value)}
                placeholder={`Dear Diary, today I want to remember...`}
                className="w-full p-4 bg-sky-50 border border-sky-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-sky-400 min-h-[200px] text-sky-900 placeholder-sky-500 leading-relaxed"
                rows={8}
                autoFocus
              />
            </div>

            {/* Additional context fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {(entryType === "birthday" || entryType === "event") && (
                <div>
                  <label className="block text-sm font-medium text-sky-800 mb-2">
                    {entryType === "birthday" ? "Person's Name" : "Location"}
                  </label>
                  <input
                    type="text"
                    value={entryType === "birthday" ? entryDetails.personName : entryDetails.location}
                    onChange={(e) =>
                      onEntryDetailsChange({
                        [entryType === "birthday" ? "personName" : "location"]: e.target.value,
                      })
                    }
                    className="w-full p-3 bg-sky-50 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-300 text-sky-900"
                    placeholder={entryType === "birthday" ? "Enter person's name" : "Enter location"}
                  />
                </div>
              )}

              {entryType === "countdown" && (
                <div>
                  <label className="block text-sm font-medium text-sky-800 mb-2">Target Date</label>
                  <input
                    type="date"
                    value={entryDetails.targetDate}
                    onChange={(e) =>
                      onEntryDetailsChange({
                        targetDate: e.target.value,
                      })
                    }
                    className="w-full p-3 bg-sky-50 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-300 text-sky-900"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right column - metadata */}
          <div className="w-full md:w-64 flex-shrink-0 space-y-4">
            <div>
              <label className="block text-sm font-medium text-sky-800 mb-2">Priority</label>
              <select
                value={entryDetails.priority}
                onChange={(e) =>
                  onEntryDetailsChange({
                    priority: e.target.value,
                  })
                }
                className="w-full p-3 bg-sky-50 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-300 text-sky-900"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-sky-800 mb-2">Mood Color</label>
              <input
                type="color"
                value={entryDetails.color}
                onChange={(e) =>
                  onEntryDetailsChange({
                    color: e.target.value,
                  })
                }
                className="w-full h-12 border border-sky-300 rounded-lg cursor-pointer"
              />
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={entryDetails.reminder}
                  onChange={(e) =>
                    onEntryDetailsChange({
                      reminder: e.target.checked,
                    })
                  }
                  className="rounded border-sky-300 text-sky-600 focus:ring-sky-500"
                />
                <span className="text-sm font-medium text-sky-800">Set Reminder</span>
              </label>
            </div>

            {entryDetails.reminder && (
              <div>
                <label className="block text-sm font-medium text-sky-800 mb-2">Reminder Time</label>
                <input
                  type="datetime-local"
                  value={entryDetails.reminderTime}
                  onChange={(e) =>
                    onEntryDetailsChange({
                      reminderTime: e.target.value,
                    })
                  }
                  className="w-full p-3 bg-sky-50 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300 text-amber-900"
                />
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-8 pt-4 border-t-2 border-sky-300">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-sky-400 rounded-xl text-amber-700 hover:bg-amber-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            disabled={!newEntry.trim() || saving}
            className="flex-1 py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl hover:shadow-md transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                {editingEntry ? "Updating..." : "Saving..."}
              </>
            ) : editingEntry ? (
              "Update Memory"
            ) : (
              "Save to Diary"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}