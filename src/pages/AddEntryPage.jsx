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

  usePanelClose('background', setShowBackgrounds);
  usePanelClose('emoji', setShowEmojis);
  usePanelClose('font', setShowFonts);
  usePanelClose('sticker', setShowStickers);
  usePanelClose('bullet', setShowBulletPanel);
  usePanelClose('hashtag', setShowHashtagPanel);
  usePanelClose('recording', setShowRecordingTools);
  usePanelClose('mood', setShowMoodPanel);
  usePanelClose('drawing', setIsDrawingMode)

  const [selectedTheme, setSelectedTheme] = useState(null);

  useEffect(() => {
    loadTheme();
  }, []);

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
      alert("Failed to load entry for editing. Please try again.");
      navigate("/diary");
    }
  };

  const handleSave = async () => {
    if (
      !title.trim() &&
      !content.trim() &&
      drawings.length === 0 &&
      audioRecordings.length === 0 &&
      !selectedMood
    ) {
      alert("Please add some content to save your entry.");
      return;
    }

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
      } else {
        await apiService.createEntry(entryData);
      }

      navigate("/diary");
    } catch (error) {
      console.error("Failed to save entry:", error);
      alert("Failed to save entry. Please try again.");
    }
  };

  const handleBack = () => {
    navigate("/diary");
  };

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

  return (
    <div
      className={`min-h-[90vh] lg:min-h-[80vh] flex flex-col ${selectedBackground.startsWith("/") ? "" : selectedBackground}`}
      style={{ ...backgroundStyle, overflow: "visible" }}
    >
      <header
        className="relative shadow-md"
      // style={{
      //   backgroundColor: "rgba(255,255,255,0.25)", // translucent light overlay
      //   backdropFilter: "blur(8px)",
      //   WebkitBackdropFilter: "blur(8px)",
      // }}
      >
        <div className="flex items-center justify-between p-4">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sky-700 transition-colors duration-200 shadow-sm"
          >
            <ArrowLeft className={`w-5 h-5`} />
            <span>Back</span>
          </button>

          <h1 className={`text-xl font-semibold text-sky-700`}>
            {isEditMode ? "Edit Entry" : "New Entry"}
          </h1>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-green-600 transition-colors duration-200 shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>{isEditMode ? "Update" : "Save"}</span>
          </button>
        </div>
        <div
          className="h-0.5 w-full"
          style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }}
        />
      </header>

      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between gap-4">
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
                    <p className="text-xs text-gray-500">Capture this moment</p>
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
            <div className="relative group">
              <button
                onClick={() => togglePanel(setShowCalendar, showCalendar)}
                className="flex items-center gap-3 p-3 rounded-xl transition-all group flex-1"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold bg-sky-700">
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
                  <div className={`text-xs text-gray-500 ${selectedFont}`}>
                    {selectedDate.getFullYear()}
                    {isToday(selectedDate) && (
                      <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium text-sky-700">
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
                    <p className="text-xs text-gray-500">Track your feelings</p>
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
            <div className="relative group">
              <button
                onClick={() => togglePanel(setShowMoodPanel, showMoodPanel)}
                className="flex items-center gap-3 p-3 rounded-xl transition-all group flex-1"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold ${selectedMood ? "" : "bg-sky-700"
                    }`}
                  style={
                    selectedMood ? { backgroundColor: selectedMood.color } : {}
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
          <div className="mt-4 p-4 rounded-xl border border-gray-200">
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
          <div className="mt-4">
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
          <input
            type="text"
            placeholder="Add a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full text-2xl font-bold bg-transparent border-none outline-none placeholder-current mb-6 ${selectedFont} ${selectedTextColor} ${selectedTextSize}`}
          />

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
            className={`w-full h-120 lg:h-90 bg-transparent border-none outline-none placeholder-current resize-none no-scrollbar ${selectedFont} ${selectedTextColor} ${selectedTextSize} leading-relaxed`}
          />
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
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity z-30 flex items-center justify-center hover:bg-red-600 active:bg-red-700"
              title="Delete"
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
                className="w-full h-full object-contain cursor-grab rounded-lg shadow-sm"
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
                onLoad={() => {
                  console.log("Image loaded successfully:", drawing.url);
                }}
              />
            )}

            <div
              data-handle="br"
              className="absolute bottom-1 right-1 w-6 h-6 bg-sky-600 rounded-full cursor-nwse-resize opacity-70 hover:opacity-100 transition-opacity flex items-center justify-center"
              style={{
                pointerEvents:
                  activeInteraction === "dragging" ? "none" : "auto",
              }}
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
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30">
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
        className="fixed bottom-0 left-0 right-0 bg-white shadow-lg pointer-events-auto"
        style={{ zIndex: 9998 }}
      >
        <div
          className="h-0.5 w-full"
          style={{ backgroundColor: dynamicAccentColor, opacity: 0.4 }}
        />
        <div className="flex items-center gap-3 px-4 py-3 max-w-2xl mx-auto overflow-x-auto no-scrollbar relative">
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
              onClick={() => togglePanel(setShowBackgrounds, showBackgrounds)}
              className={`p-3 rounded-xl transition-all ${showBackgrounds
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Palette className="w-6 h-6" />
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
              className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
            >
              <ImageIcon className="w-6 h-6" />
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
              className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
            >
              <Camera className="w-6 h-6" />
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
              className={`p-3 rounded-xl transition-all ${showEmojis
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Smile className="w-6 h-6" />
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
              className={`p-3 rounded-xl transition-all ${showFonts
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Type className="w-6 h-6" />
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
              className={`p-3 rounded-xl transition-all ${showStickers
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Sticker className="w-6 h-6" />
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
              className={`p-3 rounded-xl transition-all ${isDrawingMode
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <PenTool className="w-6 h-6" />
            </button>
          </MobileTooltip>

          <MobileTooltip
            tooltip={
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <List className="w-4 h-4 text-teal-600" />
                  <h4 className="font-semibold text-gray-800 text-sm">Lists</h4>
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
              onClick={() => togglePanel(setShowBulletPanel, showBulletPanel)}
              className={`p-3 rounded-xl transition-all ${showBulletPanel
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <List className="w-6 h-6" />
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
              className={`p-3 rounded-xl transition-all ${showRecordingTools || isRecording
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Mic className="w-6 h-6" />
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
              onClick={() => togglePanel(setShowHashtagPanel, showHashtagPanel)}
              className={`p-3 rounded-xl transition-all ${showHashtagPanel
                ? "bg-sky-100 text-sky-700"
                : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Hash className="w-6 h-6 " />
            </button>
          </MobileTooltip>
        </div>

        {showBackgrounds && (
          <BackgroundPanel
            selectedBackground={selectedBackground}
            onSelectBackground={(bgValue) => {
              setSelectedBackground(bgValue);
              setShowBackgrounds(false);
            }}
          />
        )}

        {showEmojis && (
          <EmojiPanel
            onEmojiClick={(emojiData) => {
              onEmojiClick(emojiData);
              setShowEmojis(false);
            }}
          />
        )}

        {showFonts && (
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
        )}

        {showStickers && (
          <StickerPanel
            onInsertSticker={(stickerPath) => {
              addDrawing(stickerPath, 50, 50, 100, 100, "image");
              setShowStickers(false);
            }}
          />
        )}

        {showBulletPanel && (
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
        )}

        {showHashtagPanel && (
          <HashtagPanel
            onInsertHashtag={(hashtag) => {
              insertHashtag(hashtag);
              setShowHashtagPanel(false);
            }}
          />
        )}

        {showRecordingTools && (
          <RecordingToolsPanel
            isRecording={isRecording}
            onRecordToggle={handleRecordToggle}
            recordingTime={recordingTime}
            audioRecordings={audioRecordings}
            onDeleteRecording={deleteRecording}
            onClose={() => setShowRecordingTools(false)}
          />
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}
