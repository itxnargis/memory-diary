import { Edit3, Trash2, Gift, MapPin } from "lucide-react";
import { getMoodComponent, getMoodName } from "../../utils/moodHelpers";
import React from "react";

export default function DateEntries({
  selectedDate,
  selectedDateEntries,
  expandedEntry,
  onEntryClick,
  onEditEntry,
  onDeleteEntry,
}) {
  const moodEntry = selectedDateEntries.find((e) => e.mood);
  const headerMoodIcon = moodEntry?.mood
    ? getMoodComponent(moodEntry.mood, 28, false)
    : null;

  return (
    <div className="w-full lg:w-1/2 bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg border border-sky-100/80 overflow-hidden flex flex-col min-h-[340px]">
      {selectedDateEntries.length > 0 ? (
        <>
          <div className="flex items-center justify-between px-6 py-5 border-b border-sky-50">
            <div className="flex items-center gap-4">
              <span className="text-[44px] font-black text-sky-900 leading-none tracking-tighter">
                {selectedDate.getDate()}
              </span>
              <div className="w-px h-10 bg-sky-100 rounded-full" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-sky-800 leading-none">
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                  })}
                </span>
                <span className="text-[12px] text-sky-500 leading-none">
                  {selectedDate.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1">
              {headerMoodIcon && (
                <div className="opacity-90">
                  {React.cloneElement(headerMoodIcon, {
                    size: 60,
                  })}
                </div>
              )}
              {/* <span className="text-[10px] text-sky-300 font-medium">
                {selectedDateEntries.length}{" "}
                {selectedDateEntries.length === 1 ? "entry" : "entries"}
              </span> */}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-sky-50">
            {selectedDateEntries.map((entry, index) => {
              const isExpanded = expandedEntry === (entry._id || entry.id);
              const content = entry.text || entry.content || "";
              const isLong = content.length > 180;

              return (
                <div
                  key={entry._id || entry.id || index}
                  onClick={() => onEntryClick(entry)}
                  className="group relative px-6 py-5 cursor-pointer transition-colors duration-150 hover:bg-sky-50/40"
                >
                  <div className="absolute left-0 top-5 bottom-5 w-[2px] rounded-r-full bg-transparent" />

                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h4 className="text-[14.5px] font-semibold text-sky-900 leading-snug">
                      {entry.title && entry.title !== "Untitled Entry"
                        ? entry.title
                        : "Untitled"}
                    </h4>

                    <div className="flex gap-0.5 shrink-0 transition-opacity duration-150">
                      <button
                        onClick={(e) => onEditEntry(entry, e)}
                        className="p-2 rounded-full text-sky-600 bg-sky-100 transition-colors"
                        aria-label="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => onDeleteEntry(entry, e)}
                        className="p-2 rounded-full text-red-600 bg-red-50 transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[13px] text-sky-600 leading-[1.8] whitespace-pre-wrap break-words">
                    {isExpanded || !isLong
                      ? content
                      : `${content.substring(0, 180)}…`}
                  </p>

                  {isLong && !isExpanded && (
                    <span className="mt-1 inline-block text-[11px] text-sky-600 transition-colors font-medium">
                      read more
                    </span>
                  )}

                  {(entry.personName || entry.location) && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.personName && (
                        <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-pink-50 border border-pink-100 text-pink-400">
                          <Gift className="w-2.5 h-2.5" />
                          {entry.personName}
                        </span>
                      )}
                      {entry.location && (
                        <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-100 text-sky-400">
                          <MapPin className="w-2.5 h-2.5" />
                          {entry.location}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center flex-1 py-20 px-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-4">
            <span className="text-xl">✨</span>
          </div>
          <h4 className="text-[15px] font-semibold text-sky-800">
            No memories yet
          </h4>
          <p className="text-sky-600 text-sm mt-1">
            This day is waiting for your story
          </p>
        </div>
      )}
    </div>
  );
}
