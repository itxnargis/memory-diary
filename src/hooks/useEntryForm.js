import { useState, useRef } from "react";
import { bulletDesigns } from "../lib/constants";
import { useAuth } from "../context/AuthContext";
import apiService from "../services/api";

export const useEntryForm = (textareaRef) => {
  const { token } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedFont, setSelectedFont] = useState("font-sans");
  const [selectedBackground, setSelectedBackground] = useState("bg-white");
  const [selectedTextColor, setSelectedTextColor] = useState("text-gray-800");
  const [selectedTextSize, setSelectedTextSize] = useState("text-base");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showBackgrounds, setShowBackgrounds] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const [showFonts, setShowFonts] = useState(false);
  const [showStickers, setShowStickers] = useState(false);
  const [showDrawingTools, setShowDrawingTools] = useState(false);
  const [showRecordingTools, setShowRecordingTools] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [drawings, setDrawings] = useState([]);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [audioRecordings, setAudioRecordings] = useState([]);

  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);

  const [showBulletPanel, setShowBulletPanel] = useState(false);
  const [showHashtagPanel, setShowHashtagPanel] = useState(false);
  const [bulletCounter, setBulletCounter] = useState(0);
  const [activeBullet, setActiveBullet] = useState(null);

  const [showMoodPanel, setShowMoodPanel] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);
  const [dailyMoods, setDailyMoods] = useState({});

  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const recordingInterval = useRef(null);
  const recordingStartTime = useRef(null);

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [cameraMode, setCameraMode] = useState("environment");

  const EMOTION_NAMES = {
    happy: "Happy",
    sad: "Sad",
    super_happy: "Super Happy",
    heart_happy: "Heart-Happy",
    mood_off: "Mood Off",
    worried: "Worried",
    angry: "Angry",
    shocked: "Shocked",
    mixed: "Mixed Mood",
  };

  const MOOD_COLORS = {
    happy: { color: "#FFE066", bgColor: "#FFFBF0" },
    sad: { color: "#A8DADC", bgColor: "#F0F9FA" },
    super_happy: { color: "#FFD93D", bgColor: "#FFFDF0" },
    heart_happy: { color: "#FFB3E6", bgColor: "#FFF5FB" },
    mood_off: { color: "#D3D3D3", bgColor: "#F9FAFB" },
    worried: { color: "#F4E4BC", bgColor: "#FFFDF7" },
    angry: { color: "#FF6B6B", bgColor: "#FFF5F5" },
    shocked: { color: "#FFA07A", bgColor: "#FFF8F5" },
    mixed: { color: "#DDA0DD", bgColor: "#FBF8FF" },
  };

  const loadMoodsForMonth = async (month) => {
    try {
      const year = month.getFullYear();
      const monthNum = month.getMonth();
      const startDate = new Date(year, monthNum, 1).toISOString().split("T")[0];
      const endDate = new Date(year, monthNum + 1, 0)
        .toISOString()
        .split("T")[0];

      const entries = await apiService.getEntries({
        startDate,
        endDate,
        limit: 100,
      });

      const moodData = {};
      entries.entries.forEach((entry) => {
        if (entry.mood) {
          const entryDate = new Date(entry.date);
          const dateKey = `${entryDate.getFullYear()}-${String(entryDate.getMonth() + 1).padStart(2, "0")}-${String(entryDate.getDate()).padStart(2, "0")}`;
          moodData[dateKey] = entry.mood;
        }
      });

      setDailyMoods(moodData);
    } catch (error) {
      console.error("Failed to load moods:", error);
    }
  };

  const loadMoodForDate = async (date) => {
    try {
      const dateStr = date.toISOString().split("T")[0];
      const entries = await apiService.getEntries({
        startDate: dateStr,
        endDate: dateStr,
      });

      if (entries.entries.length > 0) {
        const entry = entries.entries[0];
        if (entry.mood) {
          const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
          setDailyMoods((prev) => ({
            ...prev,
            [dateKey]: entry.mood,
          }));
          setSelectedMood(entry.mood);
        }
      }
    } catch (error) {
      console.error("Failed to load mood for date:", error);
    }
  };

  const loadUserTheme = async () => {
    try {
      const userTheme = await apiService.getUserTheme();
      if (userTheme?.url) {
        setSelectedBackground(userTheme.url);
      }
    } catch (error) {
      console.error("Failed to load user theme:", error);
      try {
        const savedTheme = localStorage.getItem("selectedTheme");
        if (savedTheme) {
          const theme = JSON.parse(savedTheme);
          if (theme?.url) {
            setSelectedBackground(theme.url);
          }
        }
      } catch (e) {
        console.error("Error loading theme from localStorage:", e);
      }
    }
  };

  useState(() => {
    loadUserTheme();
    loadMoodsForMonth(currentMonth);
  }, []);

  const togglePanel = (panelSetter, currentState) => {
    setShowCalendar(false);
    setShowBackgrounds(false);
    setShowEmojis(false);
    setShowFonts(false);
    setShowStickers(false);
    setShowDrawingTools(false);
    setShowRecordingTools(false);
    setShowBulletPanel(false);
    setShowHashtagPanel(false);
    setShowMoodPanel(false);
    setIsDrawingMode(false);
    setShowCamera(false);
    panelSetter(!currentState);
  };

  const handleDateSelect = async (day) => {
    if (day) {
      const newDate = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day,
      );
      setSelectedDate(newDate);

      const dateKey = `${newDate.getFullYear()}-${String(newDate.getMonth() + 1).padStart(2, "0")}-${String(newDate.getDate()).padStart(2, "0")}`;
      const existingMood = dailyMoods[dateKey];

      if (existingMood) {
        setSelectedMood(existingMood);
      } else {
        setSelectedMood(null);
      }

      try {
        const savedDraft = localStorage.getItem("journal_draft");
        if (savedDraft) {
          const draft = JSON.parse(savedDraft);
          const draftDate = new Date(draft.selectedDate);

          if (draftDate.toDateString() === newDate.toDateString()) {
            if (
              window.confirm(
                "You have a draft for this date. Would you like to restore it?",
              )
            ) {
              setTitle(draft.title || "");
              setContent(draft.content || "");
              if (draft.selectedMood) setSelectedMood(draft.selectedMood);
              if (draft.drawings) setDrawings(draft.drawings);
              if (draft.audioRecordings)
                setAudioRecordings(draft.audioRecordings);
              if (draft.selectedFont) setSelectedFont(draft.selectedFont);
              if (draft.selectedTextColor)
                setSelectedTextColor(draft.selectedTextColor);
              if (draft.selectedTextSize)
                setSelectedTextSize(draft.selectedTextSize);
              if (draft.selectedBackground)
                setSelectedBackground(draft.selectedBackground);

              setShowCalendar(false);
              return;
            }
          }
        }
      } catch (error) {
        console.error("Failed to check draft:", error);
      }

      try {
        const entries = await apiService.getEntries({
          startDate: dateKey,
          endDate: dateKey,
        });

        if (entries.entries.length > 0) {
          const entry = entries.entries[0];
          if (
            window.confirm(
              "An entry exists for this date. Would you like to load it for editing?",
            )
          ) {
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
        }
      } catch (error) {
        console.error("Failed to load entry for date:", error);
      }

      setShowCalendar(false);
    }
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
    loadMoodsForMonth(newMonth);
  };

  const handleMoodSelect = async (mood) => {
    const completeMood = {
      emotion: mood.emotion,
      style: mood.style || "regular",
      name: mood.name || EMOTION_NAMES[mood.emotion] || mood.emotion,
      color: mood.color || MOOD_COLORS[mood.emotion]?.color || "#FFE066",
      bgColor: mood.bgColor || MOOD_COLORS[mood.emotion]?.bgColor || "#FFFBF0",
    };

    setSelectedMood(completeMood);

    setShowMoodPanel(false);
  };

  const handleSave = async () => {
    if (
      !title.trim() &&
      !content.trim() &&
      drawings.length === 0 &&
      uploadedImages.length === 0 &&
      audioRecordings.length === 0 &&
      !selectedMood
    ) {
      alert("Please add some content to save your entry.");
      return;
    }

    try {
      const entryData = {
        date: selectedDate.toISOString().split("T")[0],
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

      const existingEntries = await apiService.getEntries({
        startDate: entryData.date,
        endDate: entryData.date,
      });

      if (existingEntries.entries.length > 0) {
        await apiService.updateEntry(existingEntries.entries[0]._id, entryData);
        alert("Entry updated successfully!");
      } else {
        await apiService.createEntry(entryData);
        alert("Entry saved successfully!");
      }

      setTitle("");
      setContent("");
      setDrawings([]);
      setUploadedImages([]);
      setAudioRecordings([]);
      setBulletCounter(0);
      setRecordingTime(0);
    } catch (error) {
      console.error("Failed to save entry:", error);
      alert("Failed to save entry. Please try again.");
    }
  };

  const handleImageUpload = (fileInputRef) => {
    fileInputRef.current?.click();
  };

  const handleCameraCapture = async (mode = null) => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }

    try {
      const facingMode = mode || cameraMode;
      const constraints = {
        video: { facingMode },
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      setCameraStream(stream);
      setShowCamera(true);

      setShowCalendar(false);
      setShowBackgrounds(false);
      setShowEmojis(false);
      setShowFonts(false);
      setShowStickers(false);
      setShowDrawingTools(false);
      setShowRecordingTools(false);
      setShowBulletPanel(false);
      setShowHashtagPanel(false);
      setShowMoodPanel(false);
      setIsDrawingMode(false);
    } catch (error) {
      console.error("Error accessing camera:", error);
      alert(
        "Unable to access camera. Please check your permissions or try uploading an image instead.",
      );
    }
  };

  const toggleCameraMode = async () => {
    const newMode = cameraMode === "environment" ? "user" : "environment";
    setCameraMode(newMode);

    if (cameraStream && showCamera) {
      await handleCameraCapture(newMode);
    }
  };

  const capturePhoto = (videoElement) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;

    context.drawImage(videoElement, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);

    addDrawing(dataUrl, 100, 100, 200, 150, "image");

    setUploadedImages((prev) => [
      ...prev,
      {
        id: Date.now(),
        url: dataUrl,
        name: `camera-capture-${Date.now()}.jpg`,
        type: "image/jpeg",
        size: dataUrl.length,
      },
    ]);

    closeCameraStream();
  };

  const closeCameraStream = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
    setShowCamera(false);
  };

  const handleFileSelect = async (event) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        try {
          console.log("Uploading image:", file.name);
          const uploadResponse = await apiService.uploadImage(file);
          console.log("Upload response:", uploadResponse);

          let imageUrl;
          if (uploadResponse.url.startsWith("http")) {
            imageUrl = uploadResponse.url;
          } else {
            const baseUrl =
              import.meta.env.VITE_API_URL?.replace("/api", "") ||
              "http://localhost:5001";
            imageUrl = uploadResponse.url.startsWith("/")
              ? `${baseUrl}${uploadResponse.url}`
              : `${baseUrl}/${uploadResponse.url}`;
          }

          console.log("Final image URL:", imageUrl);

          addDrawing(imageUrl, 100, 100, 200, 150, "image");

          setUploadedImages((prev) => [
            ...prev,
            {
              id: Date.now(),
              url: imageUrl,
              name: file.name,
              type: file.type,
              size: file.size,
            },
          ]);

          console.log("Image added to drawings successfully");
        } catch (error) {
          console.error("Failed to upload image:", error);
          const reader = new FileReader();
          reader.onload = (e) => {
            const imageUrl = e.target.result;
            console.log("Using local file URL as fallback:", imageUrl);
            addDrawing(imageUrl, 100, 100, 200, 150, "image");
            setUploadedImages((prev) => [
              ...prev,
              {
                id: Date.now(),
                url: imageUrl,
                name: file.name,
                type: file.type,
                size: file.size,
              },
            ]);
          };
          reader.readAsDataURL(file);
        }
      } else {
        alert("Please select an image file.");
      }
    }
    event.target.value = "";
  };

  const insertTextAtCursor = (textToInsert) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newContent =
      content.substring(0, start) + textToInsert + content.substring(end);
    setContent(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + textToInsert.length,
        start + textToInsert.length,
      );
    }, 0);
  };

  const onEmojiClick = (emojiData) => {
    insertTextAtCursor(emojiData.emoji);
  };

  const insertSticker = (stickerPath) => {
    addDrawing(stickerPath, 50, 50);
  };

  const enterDrawingMode = () => {
    setShowCalendar(false);
    setShowBackgrounds(false);
    setShowEmojis(false);
    setShowFonts(false);
    setShowStickers(false);
    setShowDrawingTools(false);
    setShowRecordingTools(false);
    setShowBulletPanel(false);
    setShowHashtagPanel(false);
    setShowMoodPanel(false);
    setShowCamera(false);
    setIsDrawingMode(true);
  };

  const handleDrawSticker = () => {
    enterDrawingMode();
  };
  const insertBulletPoint = (bulletDesign = bulletDesigns[0]) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const bulletText = `${bulletDesign.symbol} `;
    const newContent =
      content.substring(0, start) + bulletText + content.substring(end);

    setContent(newContent);
    setActiveBullet(bulletDesign);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + bulletText.length,
        start + bulletText.length,
      );
    });
  };

  const insertNumberedBullet = (numberedBullet) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const bulletText = `\n${numberedBullet.format(bulletCounter)}`;

    const newContent =
      content.substring(0, start) + bulletText + content.substring(start);
    setContent(newContent);
    setBulletCounter(bulletCounter + 1);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + bulletText.length,
        start + bulletText.length,
      );
    }, 0);
  };

  const addAudioRecording = (audioUrl, duration) => {
    const audioId = Date.now();

    console.log("Adding audio recording:", { audioUrl, duration, audioId });

    addDrawing(audioUrl, 100, 200, 300, 80, "audio", { duration, id: audioId });

    setAudioRecordings((prev) => [
      ...prev,
      {
        id: audioId,
        url: audioUrl,
        duration: duration,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const handleRecordToggle = async () => {
    if (isRecording) {
      if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
      }
      setIsRecording(false);
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
        recordingInterval.current = null;
      }
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            sampleRate: 44100,
          },
        });

        const options = { mimeType: "audio/webm" };
        if (!MediaRecorder.isTypeSupported(options.mimeType)) {
          options.mimeType = "audio/mp4";
          if (!MediaRecorder.isTypeSupported(options.mimeType)) {
            options.mimeType = "";
          }
        }

        const recorder = new MediaRecorder(stream, options);
        const audioChunks = [];

        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunks.push(event.data);
            console.log("Audio chunk received:", event.data.size);
          }
        };

        recorder.onstop = () => {
          console.log("Recording stopped, processing audio...");
          const audioBlob = new Blob(audioChunks, {
            type: recorder.mimeType || "audio/webm",
          });
          const audioUrl = URL.createObjectURL(audioBlob);
          const finalDuration = recordingTime;

          console.log("Audio blob created:", {
            size: audioBlob.size,
            type: audioBlob.type,
            url: audioUrl,
            duration: finalDuration,
          });

          const testAudio = new Audio(audioUrl);
          testAudio.oncanplay = () => {
            console.log("Audio URL is valid and can be played");
            addAudioRecording(audioUrl, finalDuration);
          };
          testAudio.onerror = (e) => {
            console.error("Audio URL test failed:", e);
            alert("Recording failed. Please try again.");
          };

          stream.getTracks().forEach((track) => track.stop());
          setRecordingTime(0);
        };

        recorder.onerror = (event) => {
          console.error("Recording error:", event);
          alert("Recording error occurred. Please try again.");
        };

        recorder.start(100);
        setMediaRecorder(recorder);
        setIsRecording(true);
        recordingStartTime.current = Date.now();
        setRecordingTime(0);

        console.log("Recording started...");

        recordingInterval.current = setInterval(() => {
          const elapsed = Math.floor(
            (Date.now() - recordingStartTime.current) / 1000,
          );
          setRecordingTime(elapsed);
        }, 1000);
      } catch (error) {
        console.error("Error accessing microphone:", error);
        alert(
          "Unable to access microphone. Please check your permissions and try again.",
        );
      }
    }
  };

  const deleteRecording = (recordingId) => {
    setAudioRecordings((prev) => {
      const recording = prev.find((r) => r.id === recordingId);
      if (recording && recording.url) {
        URL.revokeObjectURL(recording.url);
      }
      return prev.filter((r) => r.id !== recordingId);
    });

    setDrawings((prevDrawings) =>
      prevDrawings.filter(
        (drawing) =>
          !(drawing.type === "audio" && drawing.metadata?.id === recordingId),
      ),
    );
  };

  const insertHashtag = (hashtag = "#") => {
    insertTextAtCursor(hashtag + " ");
  };

  const addDrawing = (
    dataUrl,
    x = 0,
    y = 0,
    width = 150,
    height = 100,
    type = "image",
    metadata = null,
  ) => {
    setDrawings((prevDrawings) => [
      ...prevDrawings,
      {
        id: Date.now(),
        url: dataUrl,
        x,
        y,
        width,
        height,
        type,
        metadata,
      },
    ]);
  };

  const updateDrawingTransform = (id, newX, newY, newWidth, newHeight) => {
    setDrawings((prevDrawings) =>
      prevDrawings.map((drawing) =>
        drawing.id === id
          ? {
              ...drawing,
              x: newX !== undefined ? newX : drawing.x,
              y: newY !== undefined ? newY : drawing.y,
              width: newWidth !== undefined ? newWidth : drawing.width,
              height: newHeight !== undefined ? newHeight : drawing.height,
            }
          : drawing,
      ),
    );
  };

  const deleteDrawing = (drawingId) => {
    setDrawings((prevDrawings) => {
      const drawingToDelete = prevDrawings.find((d) => d.id === drawingId);

      if (
        drawingToDelete &&
        drawingToDelete.url &&
        drawingToDelete.url.startsWith("blob:")
      ) {
        URL.revokeObjectURL(drawingToDelete.url);
      }

      return prevDrawings.filter((drawing) => drawing.id !== drawingId);
    });

    setUploadedImages((prev) => prev.filter((img) => img.id !== drawingId));

    setAudioRecordings((prev) => {
      const audioToDelete = prev.find((a) => a.id === drawingId);
      if (
        audioToDelete &&
        audioToDelete.url &&
        audioToDelete.url.startsWith("blob:")
      ) {
        URL.revokeObjectURL(audioToDelete.url);
      }
      return prev.filter((audio) => audio.id !== drawingId);
    });
  };

  return {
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
    showDrawingTools,
    setShowDrawingTools,
    showRecordingTools,
    setShowRecordingTools,
    isRecording,
    togglePanel,
    handleSave,
    handleImageUpload,
    handleCameraCapture,
    handleFileSelect,
    insertTextAtCursor,
    onEmojiClick,
    insertSticker,
    handleDrawSticker,
    insertBulletPoint,
    activeBullet,
    setActiveBullet,
    insertNumberedBullet,
    handleRecordToggle,
    insertHashtag,
    currentMonth,
    setCurrentMonth,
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
    bulletCounter,
    setBulletCounter,
    uploadedImages,
    audioRecordings,
    setAudioRecordings,
    recordingTime,
    showCamera,
    setShowCamera,
    cameraStream,
    capturePhoto,
    closeCameraStream,
    deleteRecording,
    deleteDrawing,
    showMoodPanel,
    setShowMoodPanel,
    selectedMood,
    setSelectedMood,
    dailyMoods,
    handleMoodSelect,
    loadMoodsForMonth,
    loadMoodForDate,
    cameraMode,
    setCameraMode,
    toggleCameraMode,
  };
};
