import {
  useCalendarData,
  useEntryManagement,
} from "../components/calendar/CustomHooks";
import CalendarHeader from "../components/calendar/CalendarHeader";
import CalendarGrid from "../components/calendar/CalendarGrid";
import DateEntries from "../components/calendar/DataEntries";
import EntryModal from "../components/calendar/EntryModal";
import DeleteConfirmModal from "../components/calendar/DeleteConfirmModal";
import LoadingState from "../components/calendar/LoadingState";
import BottomNavigation from "../components/BottomNav";
import { Helmet } from "react-helmet-async";

function CalendarComponent({ onClose, selectedTheme }) {
  const {
    currentDate,
    selectedDate,
    entries,
    appliedTheme,
    loading,
    showMonthDropdown,
    showYearDropdown,
    setSelectedDate,
    setEntries,
    navigateMonth,
    handleDateClick,
    handleMonthChange,
    handleYearChange,
    toggleMonthDropdown,
    toggleYearDropdown,
    closeDropdowns,
  } = useCalendarData(selectedTheme);

  const {
    showEntryModal,
    newEntry,
    entryType,
    entryDetails,
    saving,
    editingEntry,
    expandedEntry,
    deleteConfirm,
    setShowEntryModal,
    setNewEntry,
    setEntryType,
    setEntryDetails,
    setExpandedEntry,
    setDeleteConfirm,
    addEntry,
    updateEntry,
    handleEditEntry,
    handleDeleteEntry,
    handleEntryClick,
    confirmDelete,
    cancelDelete,
    closeEntryModal,
  } = useEntryManagement(selectedDate, entries, setEntries);

  if (loading) {
    return <LoadingState />;
  }

  const selectedDateEntries = entries[selectedDate.toDateString()] || [];

  return (
    <>
      <Helmet>
        <title>My Calendar | Memory Diary</title>
        <meta
          name="description"
          content="View and manage your memories in a beautiful calendar layout. Track moods, events, and special moments inside your personal Memory Diary."
        />
        <meta
          name="robots"
          content="noindex, nofollow"
        />
        <meta property="og:title" content="My Calendar | Memory Diary" />
        <meta
          property="og:description"
          content="Organize your personal memories with mood tracking and calendar view in Memory Diary."
        />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="My Calendar | Memory Diary" />
        <meta
          name="twitter:description"
          content="Track your memories and moods with an interactive calendar."
        />
      </Helmet>

      <div className="min-h-screen pb-20">
        <CalendarHeader
          onClose={onClose}
          onAddEntry={() => setShowEntryModal(true)}
        />

        <div className="px-4 py-4 flex flex-col lg:flex-row gap-6 lg:gap-10 lg:justify-center max-w-7xl mx-auto">
          <CalendarGrid
            currentDate={currentDate}
            selectedDate={selectedDate}
            entries={entries}
            onDateClick={handleDateClick}
            onMonthChange={handleMonthChange}
            onYearChange={handleYearChange}
            onPrevMonth={() => navigateMonth(-1)}
            onNextMonth={() => navigateMonth(1)}
            showMonthDropdown={showMonthDropdown}
            showYearDropdown={showYearDropdown}
            onToggleMonthDropdown={toggleMonthDropdown}
            onToggleYearDropdown={toggleYearDropdown}
            onCloseDropdowns={closeDropdowns}
          />

          <DateEntries
            selectedDate={selectedDate}
            selectedDateEntries={selectedDateEntries}
            expandedEntry={expandedEntry}
            onEntryClick={handleEntryClick}
            onEditEntry={handleEditEntry}
            onDeleteEntry={handleDeleteEntry}
          />
        </div>

        {(showMonthDropdown || showYearDropdown) && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              closeDropdowns();
            }}
          />
        )}

        <EntryModal
          showEntryModal={showEntryModal}
          editingEntry={editingEntry}
          newEntry={newEntry}
          entryType={entryType}
          entryDetails={entryDetails}
          selectedDate={selectedDate}
          saving={saving}
          onClose={closeEntryModal}
          onNewEntryChange={setNewEntry}
          onEntryTypeChange={setEntryType}
          onEntryDetailsChange={(updates) =>
            setEntryDetails((prev) => ({ ...prev, ...updates }))
          }
          onSave={editingEntry ? updateEntry : addEntry}
        />

        <DeleteConfirmModal
          deleteConfirm={deleteConfirm}
          selectedDate={selectedDate}
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
        />

        <BottomNavigation />

        <style>{`
        body {
          background: ${appliedTheme?.url
            ? `linear-gradient(rgba(254, 243, 199, 0.3), rgba(254, 215, 170, 0.3)), url(${appliedTheme.url})`
            : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
          min-height: 100vh !important;
        }

        html {
          background: ${appliedTheme?.url
            ? `linear-gradient(rgba(254, 243, 199, 0.3), rgba(254, 215, 170, 0.3)), url(${appliedTheme.url})`
            : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 2px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 2px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }

        /* Enhanced focus states */
        button:focus-visible {
          outline: 2px solid #ec4899;
          outline-offset: 2px;
        }

        input:focus, textarea:focus, select:focus {
          box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.1);
        }

        /* Loading animation */
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      </div>
    </>
  );
}

export default CalendarComponent;