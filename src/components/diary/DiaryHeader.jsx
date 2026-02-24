import React from "react";
import { ArrowLeft, LogOut, BookOpenCheck } from "lucide-react";

const DiaryHeader = ({ handleBack, handleLogout }) => {
    return (
        <header className="flex-shrink-0 sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/60">
            <div className="max-w-6xl mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sky-600 transition-colors duration-200 shadow-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </button>

                    <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                        <BookOpenCheck className="w-5 h-5 text-sky-600" />
                        <h1 className="text-lg md:text-xl font-semibold text-sky-600 tracking-tight">
                            Memory Diary
                        </h1>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-red-600 transition-colors duration-200 shadow-sm"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="hidden sm:inline text-sm">Logout</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default DiaryHeader;