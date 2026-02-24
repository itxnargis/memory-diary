import React from "react";
import { Edit3, Trash2 } from "lucide-react";
import { formatDate } from "../../../utils/dateUtils";
import { getSlideColors } from "../../../utils/entryStyles";

const TimelineView = ({ entries, onEntryClick, onEditEntry, onDeleteEntry }) => {
    return (
        <div className="relative py-8 max-w-[600px] mx-auto">
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-600 opacity-70"></div>
            {entries.map((entry, index) => {
                const { day, month, year } = formatDate(entry.date);
                const colors = getSlideColors(index);

                return (
                    <div
                        key={entry._id}
                        className="relative mb-8 md:mb-12 pl-12 md:pl-20 cursor-pointer group"
                        onClick={() => onEntryClick(entry)}
                    >
                        <div
                            className="absolute left-2 md:left-5 top-3 md:top-4 w-4 h-4 md:w-6 md:h-6 rounded-full border-2 md:border-4 border-white shadow-[0_0_0_2px_rgba(102,126,234,0.3)]"
                            style={{ backgroundColor: colors.border }}
                        ></div>
                        <div
                            className="bg-white/90 p-4 md:p-6 rounded-xl md:rounded-2xl border-2 shadow-lg transition-all duration-300 group-hover:translate-x-1 md:group-hover:translate-x-2.5 group-hover:shadow-xl"
                            style={{
                                backgroundColor: colors.bg,
                                borderColor: colors.border,
                            }}
                        >
                            <div className="flex justify-between items-center mb-3 md:mb-4">
                                <span className="text-xs md:text-sm font-semibold text-sky-700">
                                    {month} {day}, {year}
                                </span>
                                {entry.mood && (
                                    <div
                                        className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full border-2 border-white"
                                        style={{ backgroundColor: entry.mood.color }}
                                    ></div>
                                )}
                            </div>
                            <h3 className="text-base md:text-lg font-semibold text-sky-600 mb-2 md:mb-3">
                                {entry.title || "Untitled Memory"}
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-3 md:mb-4">
                                {entry.content.substring(0, 120)}...
                            </p>

                            <div className="flex gap-2 justify-end opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                <button
                                    onClick={(e) => onEditEntry(entry, e)}
                                    className="p-1 md:p-1.5 bg-white/80 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-indigo-500 hover:text-indigo-500"
                                >
                                    <Edit3 size={12} className="md:size-[14px]" />
                                </button>
                                <button
                                    onClick={(e) => onDeleteEntry(entry, e)}
                                    className="p-1 md:p-1.5 bg-white/80 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-red-500 hover:text-red-500"
                                >
                                    <Trash2 size={12} className="md:size-[14px]" />
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default TimelineView;