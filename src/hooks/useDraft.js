import { useState, useEffect, useRef, useCallback } from "react";

const DRAFT_STORAGE_KEY = "journal_draft";
const DRAFT_EXPIRY_DAYS = 7;
export const useDraft = (
  selectedDate,
  title,
  content,
  selectedMood,
  drawings,
  audioRecordings,
  selectedFont,
  selectedTextColor,
  selectedTextSize,
  selectedBackground,
) => {
  const [hasDraft, setHasDraft] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [draftDate, setDraftDate] = useState(null);
  const saveTimeoutRef = useRef(null);

  useEffect(() => {
    checkForDraft();
    cleanExpiredDrafts();
  }, []);

  useEffect(() => {
    if (hasContent()) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(() => {
        saveDraft();
      }, 1000);
    }

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [
    title,
    content,
    selectedMood,
    drawings,
    audioRecordings,
    selectedDate,
    selectedFont,
    selectedTextColor,
    selectedTextSize,
    selectedBackground,
  ]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (hasContent()) {
        saveDraft(true);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [
    title,
    content,
    selectedMood,
    drawings,
    audioRecordings,
    selectedDate,
    selectedFont,
    selectedTextColor,
    selectedTextSize,
    selectedBackground,
  ]);

  const hasContent = useCallback(() => {
    return (
      title?.trim() ||
      content?.trim() ||
      drawings?.length > 0 ||
      audioRecordings?.length > 0 ||
      selectedMood
    );
  }, [title, content, drawings, audioRecordings, selectedMood]);

  const saveDraft = useCallback(
    (isSync = false) => {
      if (!hasContent()) return;

      const draftData = {
        selectedDate: selectedDate.toISOString(),
        title,
        content,
        selectedMood,
        drawings,
        audioRecordings,
        selectedFont,
        selectedTextColor,
        selectedTextSize,
        selectedBackground,
        lastSaved: new Date().toISOString(),
        version: "1.0",
      };

      if (isSync) {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData));
      } else {
        try {
          localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData));
          setLastSaved(new Date());
          setHasDraft(true);
          setDraftDate(new Date(draftData.selectedDate));
          console.log("✅ Draft saved at", new Date().toLocaleTimeString());
        } catch (error) {
          console.error("Failed to save draft:", error);
        }
      }
    },
    [
      selectedDate,
      title,
      content,
      selectedMood,
      drawings,
      audioRecordings,
      selectedFont,
      selectedTextColor,
      selectedTextSize,
      selectedBackground,
      hasContent,
    ],
  );

  const checkForDraft = useCallback(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) {
        const draft = JSON.parse(savedDraft);
        setHasDraft(true);
        setLastSaved(new Date(draft.lastSaved));
        setDraftDate(new Date(draft.selectedDate));
      }
    } catch (error) {
      console.error("Failed to check draft:", error);
    }
  }, []);

  const cleanExpiredDrafts = useCallback(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) {
        const draft = JSON.parse(savedDraft);
        const draftAge =
          (new Date() - new Date(draft.lastSaved)) / (1000 * 60 * 60 * 24);

        if (draftAge > DRAFT_EXPIRY_DAYS) {
          localStorage.removeItem(DRAFT_STORAGE_KEY);
          setHasDraft(false);
          setLastSaved(null);
          setDraftDate(null);
          console.log("🧹 Expired draft cleaned up");
        }
      }
    } catch (error) {
      console.error("Failed to clean expired drafts:", error);
    }
  }, []);

  const loadDraft = useCallback(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) {
        const draft = JSON.parse(savedDraft);
        return draft;
      }
    } catch (error) {
      console.error("Failed to load draft:", error);
    }
    return null;
  }, []);

  const clearDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setHasDraft(false);
    setLastSaved(null);
    setDraftDate(null);
    console.log("🗑️ Draft cleared");
  }, []);

  const restoreDraft = useCallback(() => {
    const draft = loadDraft();
    if (draft) {
      return {
        selectedDate: new Date(draft.selectedDate),
        title: draft.title || "",
        content: draft.content || "",
        selectedMood: draft.selectedMood || null,
        drawings: draft.drawings || [],
        audioRecordings: draft.audioRecordings || [],
        selectedFont: draft.selectedFont || "font-sans",
        selectedTextColor: draft.selectedTextColor || "text-gray-800",
        selectedTextSize: draft.selectedTextSize || "text-base",
        selectedBackground: draft.selectedBackground || "bg-white",
      };
    }
    return null;
  }, [loadDraft]);

  const hasDraftForDate = useCallback(
    (date) => {
      if (!draftDate || !date) return false;

      const draftDateStr = draftDate.toDateString();
      const checkDateStr = date.toDateString();
      return draftDateStr === checkDateStr;
    },
    [draftDate],
  );

  return {
    hasDraft,
    lastSaved,
    draftDate,
    saveDraft,
    clearDraft,
    restoreDraft,
    loadDraft,
    hasContent: hasContent(),
    hasDraftForDate,
  };
};
