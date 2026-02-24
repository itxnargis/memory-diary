import React from "react";
import { Edit3, Trash2 } from "lucide-react";
import { formatDate } from "../../../utils/dateUtils";
import { getSlideColors } from "../../../utils/entryStyles";

const GridView = ({ entries, onEntryClick, onEditEntry, onDeleteEntry }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 p-4">
            {entries.map((entry, index) => {
                const { day, month, year } = formatDate(entry.date);
                const colors = getSlideColors(index);

                return (
                    <div
                        key={entry._id}
                        className="bg-white/90 p-4 md:p-6 rounded-xl md:rounded-2xl border-2 shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative group"
                        style={{
                            backgroundColor: colors.bg,
                            borderColor: colors.border,
                        }}
                        onClick={() => onEntryClick(entry)}
                    >
                        <div className="flex justify-between items-center mb-3 md:mb-4">
                            <div className="text-base md:text-lg font-semibold text-sky-700">
                                {month} {day}
                            </div>
                            {entry.mood && (
                                <div
                                    className="w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-white shadow-sm"
                                    style={{ backgroundColor: entry.mood.color }}
                                ></div>
                            )}
                        </div>

                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 md:mb-3">
                            {entry.title || "Untitled"}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-3 md:mb-4">
                            {entry.content.substring(0, 100)}...
                        </p>

                        <div className="flex gap-2 justify-end opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                            <button
                                onClick={(e) => onEditEntry(entry, e)}
                                className="p-1 md:p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-indigo-500 hover:text-indigo-500"
                            >
                                <Edit3 size={12} className="md:size-[12px]" />
                            </button>
                            <button
                                onClick={(e) => onDeleteEntry(entry, e)}
                                className="p-1 md:p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-red-500 hover:text-red-500"
                            >
                                <Trash2 size={12} className="md:size-[12px]" />
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default GridView;