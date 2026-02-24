import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Toaster } from "react-hot-toast";

import { useAuth } from "../context/AuthContext";
import { useEntries } from "../hooks/useEntries";
import { useTheme } from "../hooks/useTheme";
import { useDrafts } from "../hooks/useDrafts";

import LoadingScreen from "../components/LoadingScreen";
import BottomNavigation from "../components/BottomNav";
import DiaryHeader from "../components/Diary/DiaryHeader";
import ViewModeSelector from "../components/Diary/ViewModeSelector";
import DraftBanner from "../components/diary/DiaryBanner";
import EmptyState from "../components/Diary/EmptyState";
import DeleteConfirmation from "../components/Diary/DeleteConfirmation";

import SlidesView from "../components/Diary/views/SlidesView";
import PolaroidView from "../components/Diary/views/PolaroidView";
import TimelineView from "../components/Diary/views/TimelineView";
import GridView from "../components/Diary/views/GridView";

const DiaryPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const {
    entries,
    setEntries,
    loading,
    setLoading,
    deleteConfirm,
    setDeleteConfirm,
    loadEntries,
    handleDeleteEntry,
    confirmDelete,
    cancelDelete
  } = useEntries();

  const { loadTheme, getMainBackgroundStyle } = useTheme();
  const { hasDraft, draftDate, checkForDraft, handleRestoreDraft } = useDrafts();

  const [expandedEntry, setExpandedEntry] = useState(null);
  const [viewMode, setViewMode] = useState("slides");
  const [showAllEntries, setShowAllEntries] = useState(false);

  useEffect(() => {
    loadEntries();
    loadTheme();
    checkForDraft();
  }, []);

  const handleEntryClick = (entry) => {
    setExpandedEntry(expandedEntry === entry._id ? null : entry._id);
  };

  const handleEditEntry = (entry, e) => {
    e.stopPropagation();
    navigate(`/add-entry?edit=${entry._id}`);
  };

  const handleMoodClick = (e) => {
    e.stopPropagation();
    navigate("/mood");
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleLogout = () => {
    logout();
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    setShowAllEntries(mode !== "slides");
  };

  if (loading) {
    return <LoadingScreen backgroundStyle={getMainBackgroundStyle()} />;
  }

  return (
    <>
      <Helmet>
        <title>My Diary | Memory Diary</title>
        <meta
          name="description"
          content="Read, manage, and revisit your personal memories in Memory Diary. View your entries in slides, timeline, grid, or photo style."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div
        className="h-[90vh] font-serif flex flex-col overflow-hidden"
        style={getMainBackgroundStyle()}
      >
        <DiaryHeader handleBack={handleBack} handleLogout={handleLogout} />

        {entries.length > 0 && (
          <div className="max-w-6xl mx-auto w-full px-4">
            <ViewModeSelector
              viewMode={viewMode}
              onViewModeChange={handleViewModeChange}
              entriesCount={entries.length}
            />
          </div>
        )}

        {hasDraft && (
          <DraftBanner
            draftDate={draftDate}
            onRestoreDraft={handleRestoreDraft}
          />
        )}

        <main className="flex-1 px-3 md:px-6 overflow-hidden min-h-0">
          {entries.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="h-full overflow-hidden">
              {viewMode === "slides" && (
                <SlidesView
                  entries={entries}
                  onEntryClick={handleEntryClick}
                  onEditEntry={handleEditEntry}
                  onDeleteEntry={handleDeleteEntry}
                  onMoodClick={handleMoodClick}
                  expandedEntry={expandedEntry}
                />
              )}
              {viewMode === "polaroid" && (
                <PolaroidView
                  entries={entries}
                  onEntryClick={handleEntryClick}
                  onEditEntry={handleEditEntry}
                  onDeleteEntry={handleDeleteEntry}
                />
              )}
              {viewMode === "timeline" && (
                <TimelineView
                  entries={entries}
                  onEntryClick={handleEntryClick}
                  onEditEntry={handleEditEntry}
                  onDeleteEntry={handleDeleteEntry}
                />
              )}
              {viewMode === "grid" && (
                <GridView
                  entries={entries}
                  onEntryClick={handleEntryClick}
                  onEditEntry={handleEditEntry}
                  onDeleteEntry={handleDeleteEntry}
                />
              )}
            </div>
          )}
        </main>

        <BottomNavigation />
      </div>

      <DeleteConfirmation
        deleteConfirm={deleteConfirm}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#363636",
            color: "#fff",
            borderRadius: "10px",
          },
          success: {
            icon: "🎉",
            style: {
              background: "#10b981",
            },
          },
          error: {
            icon: "❌",
            style: {
              background: "#ef4444",
            },
          },
        }}
      />
    </>
  );
};

export default DiaryPage;