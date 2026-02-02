import { useState, useEffect } from "react";
import apiService from "../../services/api";

export function useCalendarData(selectedTheme) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [entries, setEntries] = useState({});
  const [appliedTheme, setAppliedTheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);

  useEffect(() => {
    loadTheme();
    loadAllEntries();
  }, [selectedTheme]);

  const loadTheme = async () => {
    try {
      const userTheme = await apiService.getUserTheme();
      if (userTheme) {
        setAppliedTheme(userTheme);
        return;
      }
    } catch (error) {
      console.error("Failed to load theme from backend:", error);
    }

    try {
      const savedTheme = localStorage.getItem("selectedTheme");
      if (savedTheme) {
        const theme = JSON.parse(savedTheme);
        setAppliedTheme(theme);
      } else if (selectedTheme) {
        setAppliedTheme(selectedTheme);
      } else {
        setAppliedTheme({
          id: 7,
          name: "Default Theme",
          url: "/themes/theme7.jpg",
        });
      }
    } catch (error) {
      console.error("Error loading theme:", error);
      setAppliedTheme({
        id: 7,
        name: "Default Theme",
        url: "/themes/theme7.jpg",
      });
    }
  };

  const loadAllEntries = async () => {
    setLoading(true);
    try {
      const diaryResponse = await apiService.getEntries();
      const diaryEntries = diaryResponse.entries || [];

      const combinedEntries = {};

      diaryEntries.forEach((entry) => {
        if (!entry || !entry.date) return;

        let entryDate;
        if (typeof entry.date === "string") {
          if (entry.date.includes("T")) {
            entryDate = new Date(entry.date);
          } else {
            const [year, month, day] = entry.date.split("-").map(Number);
            entryDate = new Date(year, month - 1, day);
          }
        } else if (entry.date instanceof Date) {
          entryDate = new Date(entry.date);
        } else {
          entryDate = new Date(entry.date);
        }

        const dateKey = entryDate.toDateString();

        if (!combinedEntries[dateKey]) {
          combinedEntries[dateKey] = [];
        }

        combinedEntries[dateKey].push({
          ...entry,
          _id: entry._id,
          content: entry.content || "",
          text: entry.content || "",
          mood: entry.mood || null,
          title: entry.title || "",
          timestamp: new Date(entry.createdAt || entry.date).toLocaleTimeString(
            [],
            {
              hour: "2-digit",
              minute: "2-digit",
            },
          ),
        });
      });

      console.log(
        "Loaded entries for dates:",
        Object.keys(combinedEntries).map((date) => {
          const d = new Date(date);
          return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
        }),
      );
      setEntries(combinedEntries);
    } catch (error) {
      console.error("Failed to load entries:", error);
    } finally {
      setLoading(false);
    }
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const handleMonthChange = (monthIndex) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(monthIndex);
    setCurrentDate(newDate);
    setShowMonthDropdown(false);
  };

  const handleYearChange = (year) => {
    const newDate = new Date(currentDate);
    newDate.setFullYear(year);
    setCurrentDate(newDate);
    setShowYearDropdown(false);
  };
  const closeDropdowns = (except = null) => {
    if (except !== "month") setShowMonthDropdown(false);
    if (except !== "year") setShowYearDropdown(false);
  };

  const toggleMonthDropdown = () => {
    setShowMonthDropdown((prev) => !prev);
    setShowYearDropdown(false);
  };

  const toggleYearDropdown = () => {
    setShowYearDropdown((prev) => !prev);
    setShowMonthDropdown(false);
  };

  return {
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
  };
}

export function useEntryManagement(selectedDate, entries, setEntries) {
  const [showEntryModal, setShowEntryModal] = useState(false);
  const [newEntry, setNewEntry] = useState("");
  const [entryType, setEntryType] = useState("memory");
  const [saving, setSaving] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [expandedEntry, setExpandedEntry] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [entryDetails, setEntryDetails] = useState({
    personName: "",
    location: "",
    targetDate: "",
    priority: "medium",
    reminder: false,
    reminderTime: "",
    tags: [],
    color: "#6B7280",
  });

  const addEntry = async () => {
    if (newEntry.trim()) {
      setSaving(true);
      try {
        const entry = {
          type: entryType,
          content: newEntry,
          date: selectedDate.toISOString(),
          ...entryDetails,
        };

        const response = await apiService.createEntry(entry);
        const savedEntry = response.entry;

        const dateKey = selectedDate.toDateString();
        setEntries((prev) => ({
          ...prev,
          [dateKey]: [...(prev[dateKey] || []), savedEntry],
        }));

        resetForm();
        setShowEntryModal(false);
      } catch (error) {
        console.error("Failed to save entry:", error);
        alert("Failed to save entry. Please try again.");
      } finally {
        setSaving(false);
      }
    }
  };

  const updateEntry = async () => {
    if (newEntry.trim()) {
      setSaving(true);
      try {
        const updatedEntry = {
          id: editingEntry.id,
          type: entryType,
          content: newEntry,
          date: selectedDate.toISOString(),
          ...entryDetails,
        };

        const response = await apiService.updateEntry(updatedEntry);
        const savedEntry = response.entry;

        const dateKey = selectedDate.toDateString();
        setEntries((prev) => ({
          ...prev,
          [dateKey]: prev[dateKey].map((entry) =>
            entry.id === editingEntry.id ? savedEntry : entry,
          ),
        }));

        resetForm();
        setEditingEntry(null);
        setShowEntryModal(false);
      } catch (error) {
        console.error("Failed to update entry:", error);
        alert("Failed to update entry. Please try again.");
      } finally {
        setSaving(false);
      }
    }
  };

  const handleEditEntry = (entry, e) => {
    e.stopPropagation();
    setEditingEntry(entry);
    setNewEntry(entry.content || entry.text || "");
    setEntryType(entry.type || "memory");
    setEntryDetails({
      personName: entry.personName || "",
      location: entry.location || "",
      targetDate: entry.targetDate || "",
      priority: entry.priority || "medium",
      reminder: entry.reminder || false,
      reminderTime: entry.reminderTime || "",
      tags: entry.tags || [],
      color: entry.color || "#6B7280",
    });
    setShowEntryModal(true);
  };

  const handleDeleteEntry = (entry, e) => {
    e.stopPropagation();
    setDeleteConfirm(entry);
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;

    try {
      await apiService.deleteEntry(deleteConfirm._id || deleteConfirm.id);
      const dateKey = selectedDate.toDateString();
      setEntries((prev) => ({
        ...prev,
        [dateKey]:
          prev[dateKey]?.filter(
            (entry) =>
              (entry._id || entry.id) !==
              (deleteConfirm._id || deleteConfirm.id),
          ) || [],
      }));
      setDeleteConfirm(null);
    } catch (error) {
      console.error("Failed to delete entry:", error);
      alert("Failed to delete entry. Please try again.");
    }
  };

  const handleEntryClick = (entry) => {
    setExpandedEntry(
      expandedEntry === (entry._id || entry.id) ? null : entry._id || entry.id,
    );
  };

  const resetForm = () => {
    setNewEntry("");
    setEntryType("memory");
    setEntryDetails({
      personName: "",
      location: "",
      targetDate: "",
      priority: "medium",
      reminder: false,
      reminderTime: "",
      tags: [],
      color: "#6B7280",
    });
  };

  return {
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
    cancelDelete: () => setDeleteConfirm(null),
    closeEntryModal: () => {
      setShowEntryModal(false);
      setEditingEntry(null);
      resetForm();
    },
  };
}
