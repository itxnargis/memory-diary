import { useRef, useState, useEffect } from "react";
import {
  ArrowLeft,
  CalendarIcon,
  ChevronDown,
  ImageIcon,
  Camera,
  Smile,
  Type,
  Palette,
  Save,
  Sticker,
  PenTool,
  List,
  Mic,
  Hash,
  Heart,
  X,
  Calendar,
  Clock,
  BookOpen,
} from "lucide-react";
import { CalendarPanel } from "../components/panels/CalendarPanel";
import { BackgroundPanel } from "../components/panels/BackgroundPanel";
import { TextStylingPanel } from "../components/panels/TextStylingPanel";
import { EmojiPanel } from "../components/panels/EmojiPanel";
import { StickerPanel } from "../components/panels/StickerPanel";
import { RecordingToolsPanel } from "../components/panels/RecordingToolPanel";
import { BulletPanel } from "../components/panels/BulletPanel";
import { HashtagPanel } from "../components/panels/HashtagPanel";
import { MoodPanel } from "../components/panels/MoodPanel";
import { DrawingCanvas } from "../components/DrawingCanvas";
import { CameraCapture } from "../components/CameraCapture";
import { AudioPlayer } from "../components/AudioPlayer";
import { isToday } from "../lib/utils";
import { useEntryForm } from "../hooks/useEntryForm";
import { textColors } from "../lib/constants";
import { useNavigate, useSearchParams } from "react-router-dom";
import apiService from "../services/api";
import { MOOD_COMPONENTS } from "../components/MoodComponents";
import MobileTooltip from "../components/MobileTooltip";
import { usePanelClose } from "../hooks/usePanelClose";
import { Helmet } from "react-helmet-async";
import { useDraft } from "../hooks/useDraft";
import { AlertCircle, Trash2, Edit } from "lucide-react";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

export default function AddEntryPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editEntryId = searchParams.get("edit");
  const isEditMode = !!editEntryId;
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const textareaRef = useRef(null);
  const contentAreaRef = useRef(null);

  const {
    selectedDate,
    setSelectedDate,
    title,
    setTitle,
    content,
    setContent,
    selectedFont,
    setSelectedFont,
    selectedBackground,
    setSelectedBackground,
    selectedTextColor,
    setSelectedTextColor,
    selectedTextSize,
    setSelectedTextSize,
    showCalendar,
    setShowCalendar,
    showBackgrounds,
    setShowBackgrounds,
    showEmojis,
    setShowEmojis,
    showFonts,
    setShowFonts,
    showStickers,
    setShowStickers,
    showRecordingTools,
    setShowRecordingTools,
    isRecording,
    togglePanel,
    handleSave: originalHandleSave,
    handleImageUpload,
    handleCameraCapture,
    handleFileSelect,
    insertBulletPoint,
    insertNumberedBullet,
    insertHashtag,
    handleRecordToggle,
    onEmojiClick,
    currentMonth,
    handleDateSelect,
    navigateMonth,
    drawings,
    setDrawings,
    addDrawing,
    updateDrawingTransform,
    isDrawingMode,
    setIsDrawingMode,
    enterDrawingMode,
    showBulletPanel,
    setShowBulletPanel,
    showHashtagPanel,
    setShowHashtagPanel,
    audioRecordings,
    setAudioRecordings,
    recordingTime,
    showCamera,
    cameraStream,
    capturePhoto,
    closeCameraStream,
    deleteRecording,
    showMoodPanel,
    setShowMoodPanel,
    selectedMood,
    setSelectedMood,
    dailyMoods,
    handleMoodSelect,
    deleteDrawing,
    activeBullet,
    setActiveBullet,
    cameraMode,
    toggleCameraMode,
  } = useEntryForm(textareaRef);

  const {
    hasDraft,
    lastSaved,
    saveDraft,
    clearDraft,
    restoreDraft,
    hasContent: hasUnsavedContent,
  } = useDraft(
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
  );

  useEffect(() => {
    if (hasDraft && !isEditMode && !hasUnsavedContent) {
      setShowDraftPrompt(true);
    }
  }, []);

  usePanelClose("background", setShowBackgrounds);
  usePanelClose("emoji", setShowEmojis);
  usePanelClose("font", setShowFonts);
  usePanelClose("sticker", setShowStickers);
  usePanelClose("bullet", setShowBulletPanel);
  usePanelClose("hashtag", setShowHashtagPanel);
  usePanelClose("recording", setShowRecordingTools);
  usePanelClose("mood", setShowMoodPanel);
  usePanelClose("drawing", setIsDrawingMode);

  const [selectedTheme, setSelectedTheme] = useState(null);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [showStats, setShowStats] = useState(false);
  const [showDraftPrompt, setShowDraftPrompt] = useState(false);
  const [isLoadingDraft, setIsLoadingDraft] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  useEffect(() => {
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const chars = content.length;
    setWordCount(words);
    setCharCount(chars);
  }, [content]);

  const loadTheme = async () => {
    try {
      const userTheme = await apiService.getUserTheme();
      if (userTheme) {
        setSelectedTheme(userTheme);
        return;
      }
      const savedTheme = localStorage.getItem("selectedTheme");
      if (savedTheme) {
        setSelectedTheme(JSON.parse(savedTheme));
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isEditMode && editEntryId) {
      loadEntryForEdit(editEntryId);
    }
  }, [isEditMode, editEntryId]);

  const loadEntryForEdit = async (entryId) => {
    try {
      const response = await apiService.getEntries();
      const entry = response.entries.find((e) => e._id === entryId);

      if (entry) {
        const [year, month, day] = entry.date.split("-");
        const entryDate = new Date(year, month - 1, day);
        setSelectedDate(entryDate);
        setTitle(entry.title || "");
        setContent(entry.content || "");

        if (entry.styling) {
          setSelectedFont(entry.styling.font || "font-sans");
          setSelectedBackground(entry.styling.background || "bg-white");
          setSelectedTextColor(entry.styling.textColor || "text-gray-800");
          setSelectedTextSize(entry.styling.textSize || "text-base");
        }

        if (entry.mood) {
          setSelectedMood(entry.mood);
        }

        if (entry.media && entry.media.length > 0) {
          const loadedDrawings = entry.media.map((media, index) => ({
            id: Date.now() + index,
            url: media.url,
            x: media.position?.x || 100,
            y: media.position?.y || 100,
            width: media.position?.width || 200,
            height: media.position?.height || 150,
            type: media.type || "image",
            metadata: media.metadata || null,
          }));
          setDrawings(loadedDrawings);

          const audioMedia = entry.media.filter((m) => m.type === "audio");
          if (audioMedia.length > 0) {
            const loadedAudio = audioMedia.map((audio, index) => ({
              id: audio.metadata?.id || Date.now() + index,
              url: audio.url,
              duration: audio.metadata?.duration || 0,
              createdAt: new Date().toISOString(),
            }));
            setAudioRecordings(loadedAudio);
          }
        }
      }
    } catch (error) {
      console.error("Failed to load entry for editing:", error);
      toast.error("Failed to load entry for editing. Please try again.", {
        duration: 4000,
        icon: "⚠️",
        style: {
          borderRadius: "10px",
          background: "#ef4444",
          color: "#fff",
        },
      });
      navigate("/diary");
    }
  };

  const handleSave = async () => {
    const hasAnyContent =
      title.trim() ||
      content.trim() ||
      drawings.length > 0 ||
      audioRecordings.length > 0 ||
      selectedMood;

    if (!hasAnyContent) {
      toast.error("Please add some content to save your entry.", {
        icon: "📝",
        duration: 3000,
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      return;
    }

    const saveToast = toast.loading(
      isEditMode ? "Updating entry..." : "Saving entry...",
    );

    try {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const day = String(selectedDate.getDate()).padStart(2, "0");
      const dateStr = `${year}-${month}-${day}`;

      const entryData = {
        date: dateStr,
        title: title.trim(),
        content: content.trim(),
        mood: selectedMood,
        styling: {
          font: selectedFont,
          textColor: selectedTextColor,
          textSize: selectedTextSize,
          background: selectedBackground,
        },
        media: drawings.map((d) => ({
          type: d.type || "image",
          url: d.url,
          position: {
            x: d.x,
            y: d.y,
            width: d.width,
            height: d.height,
          },
          metadata: d.metadata,
        })),
        tags: [],
      };

      if (isEditMode && editEntryId) {
        await apiService.updateEntry(editEntryId, entryData);
        toast.success("Entry updated successfully! ✨", {
          id: saveToast,
          duration: 3000,
          icon: "✅",
          style: {
            borderRadius: "10px",
            background: "#10b981",
            color: "#fff",
          },
        });
      } else {
        await apiService.createEntry(entryData);
        toast.success("Entry saved successfully! 🌟", {
          id: saveToast,
          duration: 3000,
          icon: "🎉",
          style: {
            borderRadius: "10px",
            background: "#10b981",
            color: "#fff",
          },
        });
      }

      clearDraft();

      setTimeout(() => {
        navigate("/diary");
      }, 500);
    } catch (error) {
      toast.error("Failed to save entry. Please try again.", {
        id: saveToast,
        duration: 4000,
        icon: "❌",
        style: {
          borderRadius: "10px",
          background: "#ef4444",
          color: "#fff",
        },
      });
    }
  };
  const handleBack = () => {
    if (hasUnsavedContent) {
      toast(
        (t) => (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">You have unsaved changes</p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  saveDraft();
                  toast.dismiss(t.id);
                  toast.success("Draft saved! 📝", {
                    duration: 2000,
                    icon: "💾",
                  });
                  navigate("/diary");
                }}
                className="px-3 py-1.5 text-xs bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                Save Draft
              </button>
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  navigate("/diary");
                }}
                className="px-3 py-1.5 text-xs bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Discard
              </button>
              <button
                onClick={() => toast.dismiss(t.id)}
                className="px-3 py-1.5 text-xs bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ),
        {
          duration: 10000,
          position: "top-center",
          style: {
            background: "#fff",
            color: "#333",
            padding: "16px",
            borderRadius: "12px",
            boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)",
          },
        },
      );
    } else {
      navigate("/diary");
    }
  };

  const handleRestoreDraft = () => {
    setIsLoadingDraft(true);
    const draft = restoreDraft();

    if (draft) {
      setSelectedDate(draft.selectedDate);
      setTitle(draft.title);
      setContent(draft.content);
      setSelectedMood(draft.selectedMood);
      setDrawings(draft.drawings);
      setAudioRecordings(draft.audioRecordings);
      setSelectedFont(draft.selectedFont);
      setSelectedTextColor(draft.selectedTextColor);
      setSelectedTextSize(draft.selectedTextSize);
      setSelectedBackground(draft.selectedBackground);

      setShowDraftPrompt(false);
      toast.success("Draft restored successfully! ✨", {
        duration: 3000,
        icon: "📋",
        style: {
          borderRadius: "10px",
          background: "#10b981",
          color: "#fff",
        },
      });
    }

    setIsLoadingDraft(false);
  };

  const handleDeleteDraft = () => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Delete draft permanently?</p>
          <p className="text-xs text-gray-500">This action cannot be undone.</p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                clearDraft();
                setShowDraftPrompt(false);
                toast.dismiss(t.id);
                toast.success("Draft deleted", {
                  icon: "🗑️",
                  duration: 2000,
                });
              }}
              className="px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1.5 text-xs bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        duration: 8000,
        position: "top-center",
        style: {
          background: "#fff",
          padding: "16px",
          borderRadius: "12px",
        },
      },
    );
  };

  useEffect(() => {
    const restoreDraftParam = searchParams.get("restoreDraft");
    if (restoreDraftParam === "true" && !isEditMode) {
      handleRestoreDraft();
    }
  }, [searchParams, isEditMode]);

  const getBackgroundStyle = (selectedBackground) => {
    if (selectedBackground.startsWith("/")) {
      return {
        backgroundImage: `url(${selectedBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    }
    if (selectedBackground.startsWith("custom-")) {
      const color = "#" + selectedBackground.replace("custom-", "");
      return {
        backgroundColor: color,
      };
    }
    return {};
  };

  const backgroundStyle = getBackgroundStyle(selectedBackground);
  const isImageOrCustom =
    selectedBackground.startsWith("/") ||
    selectedBackground.startsWith("custom-");

  const [activeInteraction, setActiveInteraction] = useState("none");
  const activeDrawingId = useRef(null);
  const initialPointerPos = useRef({ x: 0, y: 0 });
  const initialDrawingState = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleDrawingPointerDown = (e, drawing) => {
    e.stopPropagation();
    e.preventDefault();

    if (e.target.closest('button[title="Delete"]')) {
      return;
    }

    activeDrawingId.current = drawing.id;
    initialPointerPos.current = { x: e.clientX, y: e.clientY };
    initialDrawingState.current = {
      x: drawing.x,
      y: drawing.y,
      width: drawing.width,
      height: drawing.height,
    };

    if (
      e.target.dataset.handle === "br" ||
      e.target.closest('[data-handle="br"]')
    ) {
      setActiveInteraction("resizing");
    } else {
      setActiveInteraction("dragging");
    }

    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handleContentAreaPointerMove = (e) => {
    if (activeInteraction === "none" || activeDrawingId.current === null)
      return;

    const currentDrawing = drawings.find(
      (d) => d.id === activeDrawingId.current,
    );
    if (!currentDrawing) return;

    const deltaX = e.clientX - initialPointerPos.current.x;
    const deltaY = e.clientY - initialPointerPos.current.y;

    if (activeInteraction === "dragging") {
      const newX = Math.max(0, initialDrawingState.current.x + deltaX);
      const newY = Math.max(0, initialDrawingState.current.y + deltaY);
      updateDrawingTransform(activeDrawingId.current, newX, newY);
    } else if (activeInteraction === "resizing") {
      const newWidth = Math.max(50, initialDrawingState.current.width + deltaX);
      const newHeight = Math.max(
        50,
        initialDrawingState.current.height + deltaY,
      );
      updateDrawingTransform(
        activeDrawingId.current,
        undefined,
        undefined,
        newWidth,
        newHeight,
      );
    }

    initialPointerPos.current = { x: e.clientX, y: e.clientY };
    initialDrawingState.current = {
      x: currentDrawing.x,
      y: currentDrawing.y,
      width: currentDrawing.width,
      height: currentDrawing.height,
    };
  };

  const handleContentAreaPointerUp = () => {
    setActiveInteraction("none");
    activeDrawingId.current = null;
  };

  const getHexColorFromClass = (tailwindClass) => {
    const color = textColors.find((c) => c.class === tailwindClass);
    return color ? color.hex : "#e5e7eb";
  };

  const dynamicAccentColor = getHexColorFromClass(selectedTextColor);

  const getMoodDisplay = () => {
    if (!selectedMood) return null;

    const { emotion, style } = selectedMood;

    const MoodComponent = MOOD_COMPONENTS?.[style]?.[emotion];

    if (MoodComponent) {
      return (
        <div className="w-6 h-6">
          <MoodComponent size={24} isSelected={true} />
        </div>
      );
    }

    const emojiMap = {
      happy: "😊",
      sad: "😢",
      super_happy: "😄",
      heart_happy: "😍",
      mood_off: "😐",
      worried: "😟",
      angry: "😡",
      shocked: "😱",
    };

    return <span className="text-lg">{emojiMap[emotion] || "😊"}</span>;
  };

  const getMainBackgroundStyle = () => {
    if (selectedTheme?.url) {
      return {
        backgroundImage: `linear-gradient(rgba(250,245,255,0.7), rgba(243,232,255,0.7)), url(${selectedTheme.url})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      };
    }
    return {
      background:
        "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #e9d5ff 100%)",
      minHeight: "100vh",
    };
  };

  const getPageTitle = () => {
    const baseTitle = "Mindful Journal - Your Personal Diary";
    const action = isEditMode ? "Edit Entry" : "New Entry";
    const dateStr = selectedDate.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    return `${action} for ${dateStr} | ${baseTitle}`;
  };

  const getPageDescription = () => {
    if (isEditMode) {
      return "Edit your journal entry. Reflect on your thoughts, add images, record voice notes, and capture your mood for this special day.";
    }
    return "Create a new journal entry. Write your thoughts, add images, record voice notes, express your mood, and preserve your memories in your personal diary.";
  };

  return (
    <>
      <Helmet>
        <title>{getPageTitle()}</title>
        <meta name="description" content={getPageDescription()} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div
        className={`min-h-[90vh] lg:min-h-[80vh] flex flex-col transition-all duration-300 ${selectedBackground.startsWith("/") ? "" : selectedBackground}`}
        style={{ ...backgroundStyle, overflow: "visible" }}
      >
        <header className="relative shadow-md bg-white/30 backdrop-blur-sm sticky top-0 z-50">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sky-700 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
              aria-label="Go back to diary"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back</span>
            </button>

            <h1 className="text-xl font-semibold text-sky-700 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              <span>{isEditMode ? "Edit Entry" : "New Entry"}</span>
            </h1>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-green-600 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
              aria-label={isEditMode ? "Update entry" : "Save entry"}
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isEditMode ? "Update" : "Save"}
              </span>
            </button>
          </div>
          <div
            className="h-0.5 w-full"
            style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }}
          />
        </header>

        {showDraftPrompt && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all animate-slideUp">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Unsaved Draft Found
                    </h3>
                    <p className="text-sm text-gray-500">
                      Last saved: {lastSaved?.toLocaleTimeString()} on{" "}
                      {lastSaved?.toLocaleDateString()}
                    </p>
                    <p className="text-xs text-amber-600 mt-1 bg-amber-50 p-2 rounded-lg">
                      📝 Draft for:{" "}
                      {draftDate?.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 text-sm">
                  You have an unsaved draft from your last session. What would
                  you like to do?
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleRestoreDraft}
                    disabled={isLoadingDraft}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-all disabled:opacity-50 font-medium text-sm"
                  >
                    <Edit className="w-4 h-4" />
                    {isLoadingDraft ? "Restoring..." : "Restore Draft"}
                  </button>

                  <button
                    onClick={() => {
                      clearDraft();
                      setShowDraftPrompt(false);
                    }}
                    className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all font-medium text-sm"
                  >
                    Start Fresh
                  </button>
                </div>

                <button
                  onClick={() => setShowDraftPrompt(false)}
                  className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* {hasUnsavedContent && (
  <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50 animate-slideUp">
    <div className="bg-gray-800/90 text-white px-4 py-2 rounded-full text-sm shadow-lg flex items-center gap-2 backdrop-blur-sm">
      <Clock1 className="w-4 h-4" />
      <span>
        {lastSaved 
          ? `Draft saved` 
          : 'Auto-saving...'}
      </span>
    </div>
  </div>
)} */}

        {/* {hasUnsavedContent && (
  <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50">
    <div className="bg-sky-600 text-white px-4 py-2 rounded-full text-sm shadow-lg flex items-center gap-2">
      <Clock1 className="w-4 h-4" />
      <span>{lastSaved ? 'Draft saved' : 'Auto-saving...'}</span>
    </div>
  </div>
)} */}

        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between gap-4 max-w-2xl mx-auto">
            <MobileTooltip
              tooltip={
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Time Capsule
                      </h4>
                      <p className="text-xs text-gray-500">
                        Capture this moment
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Select any date to record your thoughts, memories, and
                    experiences. Your personal time machine awaits!
                  </p>
                  <div className="text-xs italic text-indigo-600 bg-indigo-50 p-2 rounded-lg">
                    "Yesterday is history, tomorrow is a mystery, today is a
                    gift." - Eleanor Roosevelt
                  </div>
                </div>
              }
            >
              <div className="relative group flex-1">
                <button
                  onClick={() => togglePanel(setShowCalendar, showCalendar)}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all group w-full hover:bg-white/50"
                  aria-expanded={showCalendar}
                  aria-label="Select date"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold bg-gradient-to-br from-sky-500 to-sky-700">
                    <CalendarIcon className="w-5 h-5" />
                  </div>
                  <div className="text-left flex-1">
                    <div
                      className={`text-sm font-semibold ${selectedTextColor} ${selectedFont}`}
                    >
                      {selectedDate.toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div
                      className={`text-xs text-gray-500 ${selectedFont} flex items-center gap-2`}
                    >
                      {selectedDate.getFullYear()}
                      {isToday(selectedDate) && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-sky-100 text-sky-700">
                          Today
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform text-sky-700 ${showCalendar ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </MobileTooltip>

            <MobileTooltip
              tooltip={
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Emotional Journey
                      </h4>
                      <p className="text-xs text-gray-500">
                        Track your feelings
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Document your emotional landscape. Understanding your moods
                    helps you grow and reflect on your journey.
                  </p>
                  <div className="text-xs italic text-rose-600 bg-rose-50 p-2 rounded-lg">
                    "The best way to take care of the future is to take care of
                    the present moment." - Thich Nhat Hanh
                  </div>
                </div>
              }
            >
              <div className="relative group flex-1">
                <button
                  onClick={() => togglePanel(setShowMoodPanel, showMoodPanel)}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all group w-full hover:bg-white/50"
                  aria-expanded={showMoodPanel}
                  aria-label="Select mood"
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold transition-all ${
                      selectedMood
                        ? ""
                        : "bg-gradient-to-br from-sky-500 to-sky-700"
                    }`}
                    style={
                      selectedMood
                        ? { backgroundColor: selectedMood.color }
                        : {}
                    }
                  >
                    {selectedMood ? (
                      getMoodDisplay()
                    ) : (
                      <Heart className="w-5 h-5" />
                    )}
                  </div>

                  <div className="text-left flex-1">
                    <div
                      className={`text-sm font-semibold ${selectedTextColor} ${selectedFont}`}
                    >
                      {selectedMood ? selectedMood.name : "Select Mood"}
                    </div>
                    <div className={`text-xs text-gray-500 ${selectedFont}`}>
                      {selectedMood
                        ? `${selectedMood.style} style`
                        : "How are you feeling?"}
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform text-sky-700 ${showMoodPanel ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </MobileTooltip>
          </div>

          {showCalendar && (
            <div className="mt-4 p-4 rounded-xl border border-gray-200 bg-white/50 backdrop-blur-sm max-w-2xl mx-auto animate-slideDown">
              <CalendarPanel
                selectedDate={selectedDate}
                currentMonth={currentMonth}
                onDateSelect={handleDateSelect}
                onMonthNavigate={navigateMonth}
                selectedTextColor={selectedTextColor}
                dailyMoods={dailyMoods}
              />
            </div>
          )}

          {showMoodPanel && (
            <div className="mt-4 animate-slideDown">
              <MoodPanel
                selectedMood={selectedMood}
                onSelectMood={handleMoodSelect}
              />
            </div>
          )}
        </div>

        <div
          ref={contentAreaRef}
          className="flex-1 p-4 relative"
          onPointerMove={handleContentAreaPointerMove}
          onPointerUp={handleContentAreaPointerUp}
          style={{ overflow: "visible", zIndex: 1 }}
        >
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Add a title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full text-2xl font-bold bg-transparent border-none outline-none placeholder-gray-800 focus:placeholder-gray-600 transition-all ${selectedFont} ${selectedTextColor} ${selectedTextSize}`}
                aria-label="Entry title"
                maxLength={200}
              />
              {title && (
                <span className="absolute right-0 top-0 text-xs text-gray-400">
                  {title.length}/200
                </span>
              )}
            </div>

            <div className="relative">
              <textarea
                id="content-textarea"
                ref={textareaRef}
                placeholder="Start typing here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && activeBullet) {
                    const textarea = textareaRef.current;
                    const cursorPos = textarea.selectionStart;

                    const beforeCursor = content.slice(0, cursorPos);
                    const lines = beforeCursor.split("\n");
                    const currentLine = lines[lines.length - 1];

                    if (currentLine.trim() === activeBullet.symbol) {
                      e.preventDefault();

                      const updatedContent =
                        content.slice(0, cursorPos) +
                        "\n" +
                        content.slice(cursorPos);

                      setContent(updatedContent);
                      setActiveBullet(null);

                      requestAnimationFrame(() => {
                        textarea.selectionStart = textarea.selectionEnd =
                          cursorPos + 1;
                      });

                      return;
                    }

                    e.preventDefault();

                    const bulletText = `\n${activeBullet.symbol} `;
                    const updatedContent =
                      content.slice(0, cursorPos) +
                      bulletText +
                      content.slice(cursorPos);

                    setContent(updatedContent);

                    requestAnimationFrame(() => {
                      textarea.selectionStart = textarea.selectionEnd =
                        cursorPos + bulletText.length;
                    });
                  }
                }}
                className={`w-full h-120 lg:h-90 bg-transparent border-none outline-none placeholder-gray-800 focus:placeholder-gray-600 transition-all resize-none no-scrollbar ${selectedFont} ${selectedTextColor} ${selectedTextSize} leading-relaxed`}
                aria-label="Entry content"
                maxLength={10000}
              />

              {content && (
                <button
                  onClick={() => setShowStats(!showStats)}
                  className="absolute bottom-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-lg text-xs text-gray-600 hover:bg-white transition-all shadow-sm"
                  aria-label="Toggle writing statistics"
                >
                  <Clock className="w-4 h-4" />
                </button>
              )}

              {showStats && content && (
                <div className="absolute bottom-12 right-2 p-3 bg-white rounded-lg shadow-lg text-xs border border-gray-100 animate-fadeIn">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-gray-500">Words</span>
                      <p className="font-semibold text-gray-800">{wordCount}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Characters</span>
                      <p className="font-semibold text-gray-800">{charCount}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Reading time</span>
                      <p className="font-semibold text-gray-800">
                        {Math.max(1, Math.ceil(wordCount / 200))} min
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {drawings.map((drawing) => (
            <div
              key={drawing.id}
              className="absolute z-20 group"
              style={{
                left: drawing.x,
                top: drawing.y,
                width: drawing.width,
                height: drawing.height,
                touchAction: "none",
              }}
              onPointerDown={(e) => handleDrawingPointerDown(e, drawing)}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  deleteDrawing(drawing.id);
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity z-30 flex items-center justify-center hover:bg-red-600 active:bg-red-700 shadow-lg"
                title="Delete"
                aria-label="Delete drawing"
              >
                <X className="w-3 h-3" />
              </button>

              {drawing.type === "audio" ? (
                <AudioPlayer
                  audioUrl={drawing.url}
                  duration={drawing.metadata?.duration || 0}
                  onDelete={() => deleteRecording(drawing.metadata?.id)}
                  className="w-full h-full cursor-grab"
                />
              ) : (
                <img
                  src={drawing.url || "/placeholder.svg"}
                  alt="User drawing"
                  className="w-full h-full object-contain cursor-grab rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                  style={{
                    pointerEvents:
                      activeInteraction === "resizing" ? "none" : "auto",
                  }}
                  onError={(e) => {
                    console.error("Failed to load image:", drawing.url);
                    e.target.style.border = "2px dashed #ccc";
                    e.target.style.display = "flex";
                    e.target.style.alignItems = "center";
                    e.target.style.justifyContent = "center";
                    e.target.innerHTML = "Failed to load image";
                  }}
                  loading="lazy"
                />
              )}

              <div
                data-handle="br"
                className="absolute bottom-1 right-1 w-6 h-6 bg-sky-600 rounded-full cursor-nwse-resize opacity-70 hover:opacity-100 transition-opacity flex items-center justify-center shadow-md"
                style={{
                  pointerEvents:
                    activeInteraction === "dragging" ? "none" : "auto",
                }}
                aria-label="Resize handle"
              >
                <div className="w-3 h-3 border-2 border-white rounded-sm transform rotate-45"></div>
              </div>
            </div>
          ))}

          {showCamera && cameraStream && (
            <CameraCapture
              stream={cameraStream}
              onCapture={capturePhoto}
              onClose={closeCameraStream}
              onToggleCamera={toggleCameraMode}
              cameraMode={cameraMode}
            />
          )}

          {isDrawingMode && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30 animate-fadeIn">
              <DrawingCanvas
                onSave={(dataUrl) => {
                  addDrawing(dataUrl, 0, 0, 150, 100);
                  setIsDrawingMode(false);
                }}
                onCancel={() => setIsDrawingMode(false)}
              />
            </div>
          )}
        </div>

        <div
          className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg pointer-events-auto border-t border-gray-200"
          style={{ zIndex: 9998 }}
        >
          <div
            className="h-0.5 w-full"
            style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }}
          />
          <div className="relative max-w-2xl mx-auto overflow-visible">
            <div className="overflow-x-auto overflow-y-visible no-scrollbar">
              <div className="flex items-center gap-1 sm:gap-3 px-2 sm:px-4 py-3">
                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Palette className="w-4 h-4 text-sky-700" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Backgrounds
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Set the perfect backdrop for your thoughts
                      </p>
                      <div className="text-xs italic text-sky-700">
                        "Color your world" ✨
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() =>
                      togglePanel(setShowBackgrounds, showBackgrounds)
                    }
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      showBackgrounds
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Toggle background panel"
                    aria-expanded={showBackgrounds}
                  >
                    <Palette className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <ImageIcon className="w-4 h-4 text-blue-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Add Images
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Upload photos to preserve your memories
                      </p>
                      <div className="text-xs italic text-blue-600">
                        "A picture is worth 1000 words" 📸
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() => handleImageUpload(fileInputRef)}
                    className="p-2 sm:p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all hover:scale-105"
                    aria-label="Upload image"
                  >
                    <ImageIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Camera className="w-4 h-4 text-green-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Camera (Switchable)
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Capture moments with front or back camera
                      </p>
                      <div className="text-xs italic text-green-600">
                        "Capture from any angle" 📷
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={handleCameraCapture}
                    className="p-2 sm:p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all hover:scale-105"
                    aria-label="Open camera"
                  >
                    <Camera className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Smile className="w-4 h-4 text-yellow-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Emojis
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Express emotions with colorful emojis
                      </p>
                      <div className="text-xs italic text-yellow-600">
                        "Smile and the world smiles with you" 😊
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() => togglePanel(setShowEmojis, showEmojis)}
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      showEmojis
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Toggle emoji panel"
                    aria-expanded={showEmojis}
                  >
                    <Smile className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Type className="w-4 h-4 text-indigo-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Typography
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Style your text with beautiful fonts
                      </p>
                      <div className="text-xs italic text-indigo-600">
                        "Words have power" ✍️
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() => togglePanel(setShowFonts, showFonts)}
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      showFonts
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Toggle typography panel"
                    aria-expanded={showFonts}
                  >
                    <Type className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Sticker className="w-4 h-4 text-pink-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Stickers
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Decorate with fun stickers and symbols
                      </p>
                      <div className="text-xs italic text-pink-600">
                        "Add some sparkle" ✨
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() => togglePanel(setShowStickers, showStickers)}
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      showStickers
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Toggle sticker panel"
                    aria-expanded={showStickers}
                  >
                    <Sticker className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <PenTool className="w-4 h-4 text-sky-700" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Drawing
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Sketch, doodle, and illustrate your thoughts
                      </p>
                      <div className="text-xs italic text-sky-700">
                        "Every artist was first an amateur" 🎨
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={enterDrawingMode}
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      isDrawingMode
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Open drawing canvas"
                    aria-expanded={isDrawingMode}
                  >
                    <PenTool className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <List className="w-4 h-4 text-teal-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Lists
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Organize thoughts with bullet points
                      </p>
                      <div className="text-xs italic text-teal-600">
                        "Organization is key" 📝
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() =>
                      togglePanel(setShowBulletPanel, showBulletPanel)
                    }
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      showBulletPanel
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Toggle bullet list panel"
                    aria-expanded={showBulletPanel}
                  >
                    <List className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Mic className="w-4 h-4 text-red-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Voice Notes
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Record your thoughts and feelings
                      </p>
                      <div className="text-xs italic text-red-600">
                        "Your voice matters" 🎤
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() =>
                      togglePanel(setShowRecordingTools, showRecordingTools)
                    }
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      showRecordingTools || isRecording
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Toggle recording panel"
                    aria-expanded={showRecordingTools}
                  >
                    <Mic className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>

                <MobileTooltip
                  tooltip={
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Hash className="w-4 h-4 text-cyan-600" />
                        <h4 className="font-semibold text-gray-800 text-sm">
                          Hashtags
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">
                        Tag and categorize your entries
                      </p>
                      <div className="text-xs italic text-cyan-600">
                        "Tag your memories" #diary
                      </div>
                    </div>
                  }
                >
                  <button
                    onClick={() =>
                      togglePanel(setShowHashtagPanel, showHashtagPanel)
                    }
                    className={`p-2 sm:p-3 rounded-xl transition-all ${
                      showHashtagPanel
                        ? "bg-sky-100 text-sky-700 scale-110"
                        : "text-gray-600 hover:bg-gray-100 hover:scale-105"
                    }`}
                    aria-label="Toggle hashtag panel"
                    aria-expanded={showHashtagPanel}
                  >
                    <Hash className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </MobileTooltip>
              </div>
            </div>
          </div>

          {showBackgrounds && (
            <div className="animate-slideUp">
              <BackgroundPanel
                selectedBackground={selectedBackground}
                onSelectBackground={(bgValue) => {
                  setSelectedBackground(bgValue);
                  setShowBackgrounds(false);
                }}
              />
            </div>
          )}

          {showEmojis && (
            <div className="animate-slideUp">
              <EmojiPanel
                onEmojiClick={(emojiData) => {
                  onEmojiClick(emojiData);
                  setShowEmojis(false);
                }}
              />
            </div>
          )}

          {showFonts && (
            <div className="animate-slideUp">
              <TextStylingPanel
                selectedFont={selectedFont}
                onSelectFont={(fontClass) => {
                  setSelectedFont(fontClass);
                }}
                selectedTextColor={selectedTextColor}
                onSelectTextColor={(colorClass) => {
                  setSelectedTextColor(colorClass);
                }}
                selectedTextSize={selectedTextSize}
                onSelectTextSize={(sizeClass) => {
                  setSelectedTextSize(sizeClass);
                }}
              />
            </div>
          )}

          {showStickers && (
            <div className="animate-slideUp">
              <StickerPanel
                onInsertSticker={(stickerPath) => {
                  addDrawing(stickerPath, 50, 50, 100, 100, "image");
                  setShowStickers(false);
                }}
              />
            </div>
          )}

          {showBulletPanel && (
            <div className="animate-slideUp">
              <BulletPanel
                onInsertBullet={(bullet) => {
                  insertBulletPoint(bullet);
                  setActiveBullet(bullet);
                  setShowBulletPanel(false);
                }}
                onInsertNumberedBullet={(bullet) => {
                  insertNumberedBullet(bullet);
                  setShowBulletPanel(false);
                }}
              />
            </div>
          )}

          {showHashtagPanel && (
            <div className="animate-slideUp">
              <HashtagPanel
                onInsertHashtag={(hashtag) => {
                  insertHashtag(hashtag);
                  setShowHashtagPanel(false);
                }}
              />
            </div>
          )}

          {showRecordingTools && (
            <div className="animate-slideUp">
              <RecordingToolsPanel
                isRecording={isRecording}
                onRecordToggle={handleRecordToggle}
                recordingTime={recordingTime}
                audioRecordings={audioRecordings}
                onDeleteRecording={deleteRecording}
                onClose={() => setShowRecordingTools(false)}
              />
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          aria-label="File upload input"
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileSelect}
          className="hidden"
          aria-label="Camera capture input"
        />
      </div>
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

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.2s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
