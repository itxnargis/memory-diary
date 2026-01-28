import { ArrowLeft, Plus, BookOpenCheck } from "lucide-react";

export default function CalendarHeader({ onClose, onAddEntry }) {
  const handleBack = () => {
    if (onClose && typeof onClose === "function") {
      onClose();
    } else {
      window.history.back();
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/60">
      <div className="flex items-center justify-between p-3 px-4">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sky-600 transition-colors duration-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2">
          <BookOpenCheck className="w-5 h-5 text-sky-600" />
          <h1 className="text-lg md:text-xl font-semibold text-sky-600 tracking-tight">Memory Diary</h1>
        </div>

        <button
          onClick={onAddEntry}
          className="p-2 bg-sky-800 hover:bg-sky-900 text-white rounded-full hover:scale-105 transition-transform shadow-md"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}