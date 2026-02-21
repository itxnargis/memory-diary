import { ChevronDown } from "lucide-react";
import { monthNames, getAvailableYears, getCalendarData } from "./utils";
import { getMoodComponent } from "../../utils/moodHelpers";

export default function CalendarGrid({
  currentDate,
  selectedDate,
  entries,
  onDateClick,
  onMonthChange,
  onYearChange,
  onPrevMonth,
  onNextMonth,
  showMonthDropdown,
  showYearDropdown,
  onToggleMonthDropdown,
  onToggleYearDropdown,
  onCloseDropdowns,
}) {
  const calendarDays = getCalendarData(currentDate, selectedDate);
  const currentYear = currentDate.getFullYear();

  return (
    <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden bg-white/95">
      <div className="p-4">
        <div className="flex">
          <button
            onClick={onPrevMonth}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
          </button>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => {
                  onToggleMonthDropdown();
                  if (showYearDropdown) onCloseDropdowns("month");
                }}
                className="flex items-center gap-1 px-3 py-2 text-lg font-medium text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {monthNames[currentDate.getMonth()]}
                <ChevronDown className={`w-4 h-4 transition-transform ${showMonthDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showMonthDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto no-scrollbar">
                  {monthNames.map((month, index) => (
                    <button
                      key={month}
                      onClick={() => onMonthChange(index)}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors text-sm ${
                        index === currentDate.getMonth()
                          ? "bg-gray-100 font-medium"
                          : ""
                      }`}
                    >
                      {month}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  onToggleYearDropdown();
                  if (showMonthDropdown) onCloseDropdowns("year");
                }}
                className="flex items-center gap-1 px-3 py-2 text-lg font-medium text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {currentDate.getFullYear()}
                <ChevronDown className={`w-4 h-4 transition-transform ${showYearDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showYearDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto no-scrollbar">
                  {getAvailableYears().reverse().map((year) => (
                    <button
                      key={year}
                      onClick={() => onYearChange(year)}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors text-sm ${
                        year === currentDate.getFullYear()
                          ? "bg-gray-100 font-medium"
                          : ""
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={onNextMonth}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
          </button>
        </div>

        <div className="grid grid-cols-7 mt-4">
          {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
            <div key={index} className="p-2 text-center text-xs font-medium text-gray-600">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 place-items-center">
          {calendarDays.map((day, index) => {
            const hasEntries = entries[day.date.toDateString()]?.length > 0;
            const dayEntries = entries[day.date.toDateString()] || [];
            const moodEntry = dayEntries.find(entry => entry.mood);

            return (
              <button
                key={index}
                onClick={() => onDateClick(day.date)}
                className={`
                  relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 text-sm font-medium
                  ${
                    day.isCurrentMonth
                      ? "text-gray-800 hover:bg-sky-100"
                      : "text-gray-300"
                  }
                  ${
                    day.isToday
                      ? "bg-sky-800 text-white shadow-md scale-110"
                      : ""
                  }
                  ${
                    day.isSelected && !day.isToday
                      ? "bg-sky-100 text-gray-800 ring-2 ring-sky-600 scale-105"
                      : ""
                  }
                  ${hasEntries && !day.isSelected && !day.isToday ? "bg-gray-100" : ""}
                `}
              >
                <span>{day.date.getDate()}</span>

                {moodEntry && moodEntry.mood && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center border-2 border-white">
                    {getMoodComponent(moodEntry.mood, 16, false)}
                  </div>
                )}

                {hasEntries && !moodEntry && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-gray-600 rounded-full border-2 border-white"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}