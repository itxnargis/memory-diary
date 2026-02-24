import React, { useMemo } from "react";
import { Edit3, Trash2 } from "lucide-react";
import { formatDate } from "../../../utils/dateUtils";
import { getSlideColors } from "../../../utils/entryStyles";

const PolaroidView = ({ entries, onEntryClick, onEditEntry, onDeleteEntry }) => {
    const rotation = useMemo(() => (Math.random() - 0.5) * 10, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 justify-items-center">
            {entries.map((entry, index) => {
                const { day, month, year } = formatDate(entry.date);
                const colors = getSlideColors(index);

                return (
                    <div
                        key={entry._id}
                        className="w-[200px] h-[250px] bg-white p-4 pb-12 rounded cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl hover:z-40 hover:rotate-0 hover:relative transform"
                        style={{ transform: `rotate(${rotation}deg)` }}
                        onClick={() => onEntryClick(entry)}
                    >
                        <div
                            className="w-full h-36 rounded overflow-hidden relative mb-4"
                            style={{ backgroundColor: colors.bg }}
                        >
                            <div className="w-full h-full flex items-center justify-center">
                                {entry.media &&
                                    entry.media[0] &&
                                    entry.media[0].type !== "audio" ? (
                                    <img
                                        src={entry.media[0].url}
                                        alt="Memory"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="p-3 text-center text-gray-600 text-sm leading-relaxed">
                                        <p>{entry.content.substring(0, 60)}...</p>
                                    </div>
                                )}
                            </div>

                            {entry.mood && (
                                <div
                                    className="absolute top-2 right-2 w-3 h-3 rounded-full border-2 border-white"
                                    style={{ backgroundColor: entry.mood.color }}
                                />
                            )}
                        </div>

                        <div className="text-center">
                            <div className="text-xs text-gray-500 mb-1">
                                {month} {day}, {year}
                            </div>
                            <div className="text-sm font-semibold text-sky-800 mb-3">
                                {entry.title || "Untitled"}
                            </div>

                            <div className="flex justify-center gap-2 opacity-0 transition-opacity duration-200 hover:opacity-100">
                                <button
                                    onClick={(e) => onEditEntry(entry, e)}
                                    className="p-1 bg-black/5 border border-black/10 rounded cursor-pointer transition-all duration-200 hover:bg-black/10"
                                >
                                    <Edit3 size={12} />
                                </button>
                                <button
                                    onClick={(e) => onDeleteEntry(entry, e)}
                                    className="p-1 bg-black/5 border border-black/10 rounded cursor-pointer transition-all duration-200 hover:bg-red-100 hover:border-red-500 hover:text-red-500"
                                >
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default PolaroidView;