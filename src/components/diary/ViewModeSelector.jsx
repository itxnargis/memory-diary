import React from "react";
import { BookOpen, Camera, List, Grid3X3 } from "lucide-react";

const ViewModeSelector = ({ viewMode, onViewModeChange, entriesCount }) => {
    if (entriesCount === 0) return null;

    return (
        <div className="flex items-center justify-center gap-1 md:gap-2 mt-3 pb-1 overflow-x-auto no-scrollbar">
            <button
                onClick={() => onViewModeChange("slides")}
                className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${viewMode === "slides"
                        ? "bg-sky-800 text-white"
                        : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                    }`}
            >
                <BookOpen size={14} className="md:size-[16px]" />
                <span className="hidden sm:inline">Slides</span>
            </button>
            <button
                onClick={() => onViewModeChange("polaroid")}
                className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${viewMode === "polaroid"
                        ? "bg-sky-860 text-white"
                        : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                    }`}
            >
                <Camera size={14} className="md:size-[16px]" />
                <span className="hidden sm:inline">Photos</span>
            </button>
            <button
                onClick={() => onViewModeChange("timeline")}
                className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${viewMode === "timeline"
                        ? "bg-sky-860 text-white"
                        : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                    }`}
            >
                <List size={14} className="md:size-[16px]" />
                <span className="hidden sm:inline">Timeline</span>
            </button>
            <button
                onClick={() => onViewModeChange("grid")}
                className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${viewMode === "grid"
                        ? "bg-sky-800 text-white"
                        : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                    }`}
            >
                <Grid3X3 size={14} className="md:size-[16px]" />
                <span className="hidden sm:inline">Grid</span>
            </button>
        </div>
    );
};

export default ViewModeSelector;