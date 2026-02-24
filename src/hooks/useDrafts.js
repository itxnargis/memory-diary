import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useDrafts = () => {
    const navigate = useNavigate();
    const [hasDraft, setHasDraft] = useState(false);
    const [draftDate, setDraftDate] = useState(null);

    const checkForDraft = () => {
        try {
            const savedDraft = localStorage.getItem("journal_draft");
            if (savedDraft) {
                const draft = JSON.parse(savedDraft);
                setHasDraft(true);
                setDraftDate(new Date(draft.selectedDate));
            }
        } catch (error) {
            console.error("Failed to check draft:", error);
        }
    };

    const handleRestoreDraft = () => {
        navigate("/add-entry?restoreDraft=true");
    };

    return {
        hasDraft,
        draftDate,
        checkForDraft,
        handleRestoreDraft,
    };
};