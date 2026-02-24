import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Edit3, Trash2, Heart, Music } from "lucide-react";
import { formatDate } from "../../../utils/dateUtils";
import { getSlideColors } from "../../../utils/entryStyles";
import { useSlideNavigation } from "../../../hooks/useSlideNavigation";

const SlidesView = ({
    entries,
    onEntryClick,
    onEditEntry,
    onDeleteEntry,
    onMoodClick,
    expandedEntry
}) => {
    const { currentSlide, setCurrentSlide, isSliding, nextSlide, prevSlide } =
        useSlideNavigation(entries.length);

    if (entries.length === 0) return null;

    return (
        <div className="flex flex-col items-center justify-center h-full p-2">
            <div className="relative w-full max-w-full h-[400px] mx-auto overflow-hidden">
                {entries.map((entry, index) => {
                    const isActive = index === currentSlide;
                    const isPrev = index === currentSlide - 1;
                    const isNext = index === currentSlide + 1;
                    const { day, month, weekday, year } = formatDate(entry.date);
                    const colors = getSlideColors(index);
                    const isExpanded = expandedEntry === entry._id;

                    let slideClass =
                        "absolute top-0 left-1/2 -translate-x-1/2 w-[90%] max-w-[350px] h-[400px] bg-white rounded-2xl border-[3px] cursor-pointer transition-all duration-500 ease-in-out overflow-hidden font-serif shadow-xl";

                    if (isActive) slideClass += " z-30 scale-100 opacity-100";
                    else if (isPrev)
                        slideClass +=
                            " z-20 opacity-70 scale-90 -translate-x-[calc(50%+80px)] -rotate-[5deg]";
                    else if (isNext)
                        slideClass +=
                            " z-20 opacity-70 scale-90 -translate-x-[calc(50%-80px)] rotate-[5deg]";
                    else slideClass += " z-10 scale-80 opacity-0";

                    return (
                        <div
                            key={entry._id}
                            className={slideClass}
                            style={{
                                backgroundColor: colors.bg,
                                borderColor: colors.border,
                                boxShadow: `0 8px 32px ${colors.shadow}`,
                            }}
                            onClick={() => isActive && onEntryClick(entry)}
                        >
                            <div className="flex justify-between items-start pt-5 px-6 pb-3 bg-white/90">
                                <div
                                    className="flex flex-col items-center p-2 rounded-lg text-white font-bold min-w-[50px] shadow-sm"
                                    style={{ backgroundColor: colors.border }}
                                >
                                    <span className="text-2xl leading-none">{day}</span>
                                    <span className="text-xs uppercase tracking-wider">
                                        {month.slice(0, 3)}
                                    </span>
                                </div>

                                <div className="flex items-center gap-4">
                                    {entry.mood && (
                                        <div
                                            className="w-4 h-4 rounded-full border-2 border-white/80 cursor-pointer transition-transform duration-200 shadow-sm hover:scale-125"
                                            style={{ backgroundColor: entry.mood.color }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onMoodClick(e);
                                            }}
                                            title={entry.mood.name}
                                        />
                                    )}

                                    {isActive && (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={(e) => onEditEntry(entry, e)}
                                                className="p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 flex items-center justify-center hover:bg-blue-50 hover:border-blue-500 hover:text-blue-500"
                                            >
                                                <Edit3 size={14} />
                                            </button>
                                            <button
                                                onClick={(e) => onDeleteEntry(entry, e)}
                                                className="p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 flex items-center justify-center hover:bg-red-50 hover:border-red-500 hover:text-red-500"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="px-6 h-[calc(100%-140px)] flex flex-col overflow-hidden">
                                {entry.title && entry.title !== "Untitled Entry" && (
                                    <h3 className="text-xl font-semibold text-sky-800 mb-4 text-center border-b border-dashed border-black/10 pb-2 flex-shrink-0">
                                        {entry.title}
                                    </h3>
                                )}

                                <div className="flex-grow overflow-y-auto min-h-0 no-scrollbar">
                                    <div className="text-sky-600 leading-relaxed text-base text-justify hyphens-auto">
                                        {isActive && isExpanded ? (
                                            <div>{entry.content}</div>
                                        ) : entry.content.length > 180 ? (
                                            <>
                                                {entry.content.substring(0, 180)}
                                                {isActive && (
                                                    <span className="text-indigo-500 italic font-medium">
                                                        ... tap to read more
                                                    </span>
                                                )}
                                            </>
                                        ) : (
                                            entry.content
                                        )}
                                    </div>
                                </div>

                                {isActive &&
                                    isExpanded &&
                                    entry.media &&
                                    entry.media.length > 0 && (
                                        <div className="flex gap-2 mt-4 flex-wrap flex-shrink-0">
                                            {entry.media.slice(0, 2).map((media, mediaIndex) => (
                                                <div
                                                    key={mediaIndex}
                                                    className="w-16 h-16 rounded-lg overflow-hidden border-2 border-white/80 shadow-sm"
                                                >
                                                    {media.type === "audio" ? (
                                                        <div className="flex flex-col items-center justify-center bg-gray-50 h-full p-1">
                                                            <Music size={16} />
                                                            <audio controls className="w-full h-5 mt-1">
                                                                <source src={media.url} type="audio/webm" />
                                                                <source src={media.url} type="audio/mp4" />
                                                            </audio>
                                                        </div>
                                                    ) : (
                                                        <img
                                                            src={media.url || "/placeholder.svg"}
                                                            alt={`Memory ${mediaIndex + 1}`}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    )}
                                                </div>
                                            ))}
                                            {entry.media.length > 2 && (
                                                <div className="flex items-center justify-center w-16 h-16 bg-gray-400/10 rounded-lg text-xs text-gray-500 border-2 border-white/80">
                                                    +{entry.media.length - 2} more
                                                </div>
                                            )}
                                        </div>
                                    )}
                            </div>

                            <div className="flex justify-between items-center px-6 py-4 bg-white/95 border-t border-black/5 flex-shrink-0">
                                <div className="text-sm text-gray-500 italic">
                                    {weekday}, {year}
                                </div>
                                <Heart size={12} className="text-red-500 opacity-60" />
                            </div>

                            {isActive && (
                                <div className="absolute w-16 h-7 bg-white/80 border border-black/10 z-40 bottom-7 right-10 rotate-[12deg] shadow-sm origin-center"></div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="flex items-center gap-8 mt-4 flex-shrink-0">
                <button
                    onClick={prevSlide}
                    disabled={currentSlide === 0 || isSliding}
                    className="flex items-center justify-center w-11 h-11 bg-white/90 border-2 border-sky-200 rounded-full text-sky-500 cursor-pointer transition-all duration-300 hover:bg-sky-500 hover:text-white hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:bg-white/50"
                >
                    <ChevronLeft className="text-sky-600 hover:text-white" size={20} />
                </button>

                <div className="flex gap-2">
                    {entries.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => !isSliding && setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full border-none cursor-pointer transition-all duration-300 ${index === currentSlide ? "bg-sky-700 scale-125 shadow-md" : "bg-sky-200"
                                }`}
                        />
                    ))}
                </div>

                <button
                    onClick={nextSlide}
                    disabled={currentSlide === entries.length - 1 || isSliding}
                    className="flex items-center justify-center w-11 h-11 bg-white/90 border-2 border-sky-200 rounded-full text-indigo-500 cursor-pointer transition-all duration-300 hover:bg-sky-500 hover:text-white hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:bg-white/50"
                >
                    <ChevronRight className="text-sky-600 hover:text-white" size={20} />
                </button>
            </div>

            <div className="absolute top-4 right-4 bg-white/90 px-4 py-2 rounded-2xl text-sm font-semibold text-gray-600 border border-black/10 backdrop-blur-sm">
                {currentSlide + 1} / {entries.length}
            </div>
        </div>
    );
};

export default SlidesView;