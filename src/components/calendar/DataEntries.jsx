import { Edit3, Trash2, Gift, MapPin } from "lucide-react";
import { getMoodComponent, getMoodName } from "../../utils/moodHelpers";
import { getMoodByEmoji } from "../../lib/constants";

export default function DateEntries({
  selectedDate,
  selectedDateEntries,
  expandedEntry,
  onEntryClick,
  onEditEntry,
  onDeleteEntry,
}) {

  return (
    <div className="w-full lg:w-1/2 bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-sky-200/60 overflow-hidden my-16">
      <div className="flex flex-col">
        <div className="rounded-2xl overflow-hidden">
          {selectedDateEntries.length > 0 ? (
            <div className="flex flex-row">
              {/* Date Sidebar */}
              <div className="w-20 sm:w-24 md:w-28 flex flex-col items-center justify-center border-r border-sky-700 p-3">
                <div className="text-4xl font-bold text-sky-800 leading-none">
                  {selectedDate.getDate()}
                </div>
                <div className="text-sm text-sky-600 mt-1">
                  {selectedDate.toLocaleDateString("en-US", { weekday: "short" })}
                </div>
                <div className="text-[11px] text-sky-500">
                  {selectedDate.toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </div>
                {(() => {
                  const moodEntry = selectedDateEntries.find(entry => entry.mood);
                  if (moodEntry?.mood) {
                    const moodComponent = getMoodComponent(moodEntry.mood, 24, false);
                    if (moodComponent) {
                      return (
                        <div className="mt-2">
                          {moodComponent}
                        </div>
                      );
                    }
                  }
                  return null;
                })()}
                <div className="mt-2 text-[10px] font-large text-gray-700 px-2 py-0.5 rounded-full">
                  {selectedDateEntries.length}{" "}
                  {selectedDateEntries.length === 1 ? "note" : "notes"}
                </div>
              </div>

              {/* Entries Section */}
              <div className="flex-1 p-4 space-y-4 max-h-96 overflow-y-auto">
                {selectedDateEntries.map((entry, index) => {
                  const isExpanded = expandedEntry === (entry._id || entry.id);
                  const moodComponent = entry.mood
                    ? getMoodComponent(entry.mood, 18, false)
                    : null;

                  return (
                    <div
                      key={entry._id || entry.id || index}
                      className="p-4 rounded-xl transition cursor-pointer group"
                      onClick={() => onEntryClick(entry)}
                    >
                      {/* Title & Actions */}
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold text-sky-800">
                          {entry.title && entry.title !== "Untitled Entry"
                            ? entry.title
                            : "Untitled"}
                        </h4>
                        <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                          <button
                            onClick={(e) => onEditEntry(entry, e)}
                            className="p-1 text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => onDeleteEntry(entry, e)}
                            className="p-1 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-full"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-md font-normal text-sky-700 leading-relaxed">
                        {isExpanded
                          ? entry.text || entry.content
                          : (entry.text || entry.content || "").length > 100
                            ? `${(entry.text || entry.content).substring(0, 100)}...`
                            : entry.text || entry.content}
                      </p>

                      {moodComponent && (
                        <div className="mt-3 flex items-center gap-2">
                          {moodComponent}
                          <span className="text-sm text-gray-600">
                            {entry.mood?.name || getMoodName(entry.mood)}
                          </span>
                        </div>
                      )}


                      {/* Extras (Mood, Location, Person) */}
                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        {entry.mood?.name && (() => {
                          const MoodComponent = getMoodComponent(entry.mood.id);
                          return MoodComponent ? (
                            <span className="flex items-center gap-1 px-2 py-1 rounded-full border border-gray-200 shadow-sm bg-white">
                              <MoodComponent size={16} />
                              {entry.mood.name}
                            </span>
                          ) : null;
                        })()}
                        {entry.personName && (
                          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                            <Gift className="w-3 h-3" />
                            {entry.personName}
                          </span>
                        )}
                        {entry.location && (
                          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                            <MapPin className="w-3 h-3" />
                            {entry.location}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            // Empty state
            <div className="text-center py-12">
              <h4 className="text-lg font-medium text-sky-800">No memories yet</h4>
              <p className="text-sky-600 text-sm">This day is waiting for your story ✨</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}