import { useState } from "react";
import apiService from "../services/api";
import toast from "react-hot-toast";

export const useEntries = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const loadEntries = async () => {
        setLoading(true);
        try {
            const response = await apiService.getEntries();
            setEntries(response.entries || []);
        } catch (error) {
            console.error("Failed to load entries:", error);
        }
        setLoading(false);
    };

    const handleDeleteEntry = (entry, e) => {
        e.stopPropagation();
        setDeleteConfirm(entry);
    };

    const confirmDelete = async () => {
        if (!deleteConfirm) return;

        const deleteToast = toast.loading("Deleting entry...");

        try {
            await apiService.deleteEntry(deleteConfirm._id);
            setEntries(entries.filter((entry) => entry._id !== deleteConfirm._id));
            setDeleteConfirm(null);
            toast.success("Entry deleted successfully! 🗑️", {
                id: deleteToast,
                duration: 500,
                icon: "✅",
                style: {
                    borderRadius: "10px",
                    background: "#10b981",
                    color: "#fff",
                },
            });
        } catch (error) {
            console.error("Failed to delete entry:", error);
            toast.error("Failed to delete entry. Please try again.", {
                id: deleteToast,
                duration: 500,
                icon: "❌",
                style: {
                    borderRadius: "10px",
                    background: "#ef4444",
                    color: "#fff",
                },
            });
        }
    };

    const cancelDelete = () => {
        setDeleteConfirm(null);
    };

    return {
        entries,
        setEntries,
        loading,
        setLoading,
        deleteConfirm,
        setDeleteConfirm,
        loadEntries,
        handleDeleteEntry,
        confirmDelete,
        cancelDelete,
    };
};