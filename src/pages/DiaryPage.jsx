import { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  BookOpen,
  LogOut,
  Edit3,
  Trash2,
  ChevronLeft,
  ChevronRight,
  List,
  Grid3X3,
  BookOpenCheck,
  Heart,
  Camera,
  Music,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import apiService from "../services/api";
import BottomNavigation from "../components/BottomNav";
import LoadingScreen from "../components/LoadingScreen";
import banner from "../assets/empty.png";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

const DiaryPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [entries, setEntries] = useState([]);
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedEntry, setExpandedEntry] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [viewMode, setViewMode] = useState("slides");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAllEntries, setShowAllEntries] = useState(false);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDirection, setSlideDirection] = useState("");
  const [hasDraft, setHasDraft] = useState(false);
  const [draftDate, setDraftDate] = useState(null);

  useEffect(() => {
    loadEntries();
    loadTheme();
  }, []);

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

  const loadTheme = async () => {
    try {
      const userTheme = await apiService.getUserTheme();
      if (userTheme) {
        setSelectedTheme(userTheme);
        return;
      }
    } catch (error) {
      console.error("Failed to load theme from backend:", error);
    }

    try {
      const savedTheme = localStorage.getItem("selectedTheme");
      if (savedTheme) {
        const theme = JSON.parse(savedTheme);
        setSelectedTheme(theme);
      }
    } catch (error) {
      console.error("Error parsing saved theme:", error);
    }
  };

  useEffect(() => {
    checkForDraft();
  }, []);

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

  const rotation = useMemo(() => (Math.random() - 0.5) * 10, []);

  const handleEntryClick = (entry) => {
    setExpandedEntry(expandedEntry === entry._id ? null : entry._id);
  };

  const handleEditEntry = (entry, e) => {
    e.stopPropagation();
    navigate(`/add-entry?edit=${entry._id}`);
  };

  const handleDeleteEntry = (entry, e) => {
    e.stopPropagation();
    setDeleteConfirm(entry);
  };

  const handleMoodClick = (e) => {
    e.stopPropagation();
    navigate("/mood");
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

  const getEntryBackgroundStyle = (entry) => {
    if (!entry.styling?.background) return {};
    const background = entry.styling.background;

    if (background.startsWith("/") || background.startsWith("http")) {
      return {
        backgroundImage: `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      };
    }

    return {};
  };

  const getEntryBackgroundClass = (entry) => {
    if (!entry.styling?.background) return "bg-white";
    const background = entry.styling.background;

    if (background.startsWith("bg-")) {
      return background;
    }

    if (background.startsWith("/") || background.startsWith("http")) {
      return "bg-transparent";
    }

    return "bg-white";
  };

  const getMainBackgroundStyle = () => {
    if (selectedTheme?.url) {
      return {
        backgroundImage: `linear-gradient(rgba(250, 245, 255, 0.7), rgba(243, 232, 255, 0.7)), url(${selectedTheme.url})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
      };
    }
    return {
      background:
        "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #e9d5ff 100%)",
    };
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleLogout = () => {
    logout();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "long" });
    const year = date.getFullYear();
    const weekday = date.toLocaleDateString("en-US", { weekday: "long" });

    return {
      day,
      month,
      weekday,
      year,
      fullDate: date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };
  };

  const nextSlide = () => {
    if (currentSlide < entries.length - 1) {
      setIsSliding(true);
      setSlideDirection("next");
      setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
        setTimeout(() => {
          setIsSliding(false);
          setSlideDirection("");
        }, 300);
      }, 100);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setIsSliding(true);
      setSlideDirection("prev");
      setTimeout(() => {
        setCurrentSlide(currentSlide - 1);
        setTimeout(() => {
          setIsSliding(false);
          setSlideDirection("");
        }, 300);
      }, 100);
    }
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    setShowAllEntries(mode !== "slides");
  };

  const getSlideColors = (index) => {
    const colors = [
      { bg: "#fef3c7", border: "#413391ff", shadow: "rgba(245, 158, 11, 0.3)" },
      { bg: "#fce7f3", border: "#6691c2ff", shadow: "rgba(236, 72, 153, 0.3)" },
      { bg: "#dbeafe", border: "#3b82f6", shadow: "rgba(59, 130, 246, 0.3)" },
      { bg: "#d1fae5", border: "#57a3adff", shadow: "rgba(16, 185, 129, 0.3)" },
      { bg: "#e0e7ff", border: "#6366f1", shadow: "rgba(99, 102, 241, 0.3)" },
      { bg: "#fdf2f8", border: "#512c7aff", shadow: "rgba(244, 63, 94, 0.3)" },
      { bg: "#f0f9ff", border: "#3f6679ff", shadow: "rgba(14, 165, 233, 0.3)" },
      { bg: "#ecfdf5", border: "#9983b3ff", shadow: "rgba(34, 197, 94, 0.3)" },
    ];
    return colors[index % colors.length];
  };

  const renderSlidesView = () => {
    if (entries.length === 0) return null;

    return (
      <div className="flex flex-col items-center justify-center h-full p-2">
        <div className="relative w-full max-w-full h-[400px] mx-auto overflow-hidden">
          {entries.map((entry, index) => {
            const isActive = index === currentSlide;
            const isPrev = index === currentSlide - 1;
            const isNext = index === currentSlide + 1;
            const { day, month, weekday, year } = formatDate(entry.date);
            const colors = getSlideColors(index);
            const isExpanded = expandedEntry === entry._id;

            let slideClass =
              "absolute top-0 left-1/2 -translate-x-1/2 w-[90%] max-w-[350px] h-[400px] bg-white rounded-2xl border-[3px] cursor-pointer transition-all duration-500 ease-in-out overflow-hidden font-serif shadow-xl";

            if (isActive) slideClass += " z-30 scale-100 opacity-100";
            else if (isPrev)
              slideClass +=
                " z-20 opacity-70 scale-90 -translate-x-[calc(50%+80px)] -rotate-[5deg]";
            else if (isNext)
              slideClass +=
                " z-20 opacity-70 scale-90 -translate-x-[calc(50%-80px)] rotate-[5deg]";
            else slideClass += " z-10 scale-80 opacity-0";

            return (
              <div
                key={entry._id}
                className={slideClass}
                style={{
                  backgroundColor: colors.bg,
                  borderColor: colors.border,
                  boxShadow: `0 8px 32px ${colors.shadow}`,
                }}
                onClick={() => isActive && handleEntryClick(entry)}
              >
                <div className="flex justify-between items-start pt-5 px-6 pb-3 bg-white/90">
                  <div
                    className="flex flex-col items-center p-2 rounded-lg text-white font-bold min-w-[50px] shadow-sm"
                    style={{ backgroundColor: colors.border }}
                  >
                    <span className="text-2xl leading-none">{day}</span>
                    <span className="text-xs uppercase tracking-wider">
                      {month.slice(0, 3)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {entry.mood && (
                      <div
                        className="w-4 h-4 rounded-full border-2 border-white/80 cursor-pointer transition-transform duration-200 shadow-sm hover:scale-125"
                        style={{ backgroundColor: entry.mood.color }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoodClick(e);
                        }}
                        title={entry.mood.name}
                      />
                    )}

                    {isActive && (
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => handleEditEntry(entry, e)}
                          className="p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 flex items-center justify-center hover:bg-blue-50 hover:border-blue-500 hover:text-blue-500"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={(e) => handleDeleteEntry(entry, e)}
                          className="p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 flex items-center justify-center hover:bg-red-50 hover:border-red-500 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 h-[calc(100%-140px)] flex flex-col overflow-hidden">
                  {entry.title && entry.title !== "Untitled Entry" && (
                    <h3 className="text-xl font-semibold text-sky-800 mb-4 text-center border-b border-dashed border-black/10 pb-2 flex-shrink-0">
                      {entry.title}
                    </h3>
                  )}

                  <div className="flex-grow overflow-y-auto min-h-0 no-scrollbar">
                    <div className="text-sky-600 leading-relaxed text-base text-justify hyphens-auto">
                      {isActive && isExpanded ? (
                        <div>{entry.content}</div>
                      ) : entry.content.length > 180 ? (
                        <>
                          {entry.content.substring(0, 180)}
                          {isActive && (
                            <span className="text-indigo-500 italic font-medium">
                              ... tap to read more
                            </span>
                          )}
                        </>
                      ) : (
                        entry.content
                      )}
                    </div>
                  </div>

                  {isActive &&
                    isExpanded &&
                    entry.media &&
                    entry.media.length > 0 && (
                      <div className="flex gap-2 mt-4 flex-wrap flex-shrink-0">
                        {entry.media.slice(0, 2).map((media, mediaIndex) => (
                          <div
                            key={mediaIndex}
                            className="w-16 h-16 rounded-lg overflow-hidden border-2 border-white/80 shadow-sm"
                          >
                            {media.type === "audio" ? (
                              <div className="flex flex-col items-center justify-center bg-gray-50 h-full p-1">
                                <Music size={16} />
                                <audio controls className="w-full h-5 mt-1">
                                  <source src={media.url} type="audio/webm" />
                                  <source src={media.url} type="audio/mp4" />
                                </audio>
                              </div>
                            ) : (
                              <img
                                src={media.url || "/placeholder.svg"}
                                alt={`Memory ${mediaIndex + 1}`}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                        ))}
                        {entry.media.length > 2 && (
                          <div className="flex items-center justify-center w-16 h-16 bg-gray-400/10 rounded-lg text-xs text-gray-500 border-2 border-white/80">
                            +{entry.media.length - 2} more
                          </div>
                        )}
                      </div>
                    )}
                </div>

                <div className="flex justify-between items-center px-6 py-4 bg-white/95 border-t border-black/5 flex-shrink-0">
                  <div className="text-sm text-gray-500 italic">
                    {weekday}, {year}
                  </div>
                  <Heart size={12} className="text-red-500 opacity-60" />
                </div>

                {isActive && (
                  <>
                    <div className="absolute w-16 h-7 bg-white/80 border border-black/10 z-40 bottom-7 right-10 rotate-[12deg] shadow-sm origin-center"></div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-8 mt-4 flex-shrink-0">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0 || isSliding}
            className="flex items-center justify-center w-11 h-11 bg-white/90 border-2 border-sky-200 rounded-full text-sky-500 cursor-pointer transition-all duration-300 hover:bg-sky-500 hover:text-white hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:bg-white/50"
          >
            <ChevronLeft className="text-sky-600 hover:text-white" size={20} />
          </button>

          <div className="flex gap-2">
            {entries.map((_, index) => (
              <button
                key={index}
                onClick={() => !isSliding && setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full border-none cursor-pointer transition-all duration-300 ${index === currentSlide ? "bg-sky-700 scale-125 shadow-md" : "bg-sky-200"}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === entries.length - 1 || isSliding}
            className="flex items-center justify-center w-11 h-11 bg-white/90 border-2 border-sky-200 rounded-full text-indigo-500 cursor-pointer transition-all duration-300 hover:bg-sky-500 hover:text-white hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:bg-white/50"
          >
            <ChevronRight className="text-sky-600 hover:text-white" size={20} />
          </button>
        </div>

        <div className="absolute top-4 right-4 bg-white/90 px-4 py-2 rounded-2xl text-sm font-semibold text-gray-600 border border-black/10 backdrop-blur-sm">
          {currentSlide + 1} / {entries.length}
        </div>
      </div>
    );
  };

  const renderPolaroidView = () => {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 justify-items-center">
        {entries.map((entry, index) => {
          const { day, month, year } = formatDate(entry.date);
          const colors = getSlideColors(index);

          return (
            <div
              key={entry._id}
              className="w-[200px] h-[250px] bg-white p-4 pb-12 rounded cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl hover:z-40 hover:rotate-0 hover:relative transform"
              style={{ transform: `rotate(${rotation}deg)` }}
              onClick={() => handleEntryClick(entry)}
            >
              <div
                className="w-full h-36 rounded overflow-hidden relative mb-4"
                style={{ backgroundColor: colors.bg }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  {entry.media &&
                  entry.media[0] &&
                  entry.media[0].type !== "audio" ? (
                    <img
                      src={entry.media[0].url}
                      alt="Memory"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-3 text-center text-gray-600 text-sm leading-relaxed">
                      <p>{entry.content.substring(0, 60)}...</p>
                    </div>
                  )}
                </div>

                {entry.mood && (
                  <div
                    className="absolute top-2 right-2 w-3 h-3 rounded-full border-2 border-white"
                    style={{ backgroundColor: entry.mood.color }}
                  />
                )}
              </div>

              <div className="text-center">
                <div className="text-xs text-gray-500 mb-1">
                  {month} {day}, {year}
                </div>
                <div className="text-sm font-semibold text-sky-800 mb-3">
                  {entry.title || "Untitled"}
                </div>

                <div className="flex justify-center gap-2 opacity-0 transition-opacity duration-200 hover:opacity-100">
                  <button
                    onClick={(e) => handleEditEntry(entry, e)}
                    className="p-1 bg-black/5 border border-black/10 rounded cursor-pointer transition-all duration-200 hover:bg-black/10"
                  >
                    <Edit3 size={12} />
                  </button>
                  <button
                    onClick={(e) => handleDeleteEntry(entry, e)}
                    className="p-1 bg-black/5 border border-black/10 rounded cursor-pointer transition-all duration-200 hover:bg-red-100 hover:border-red-500 hover:text-red-500"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderTimelineView = () => {
    return (
      <div className="relative py-8 max-w-[600px] mx-auto">
        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-600 opacity-70"></div>
        {entries.map((entry, index) => {
          const { day, month, year } = formatDate(entry.date);
          const colors = getSlideColors(index);

          return (
            <div
              key={entry._id}
              className="relative mb-8 md:mb-12 pl-12 md:pl-20 cursor-pointer group"
              onClick={() => handleEntryClick(entry)}
            >
              <div
                className="absolute left-2 md:left-5 top-3 md:top-4 w-4 h-4 md:w-6 md:h-6 rounded-full border-2 md:border-4 border-white shadow-[0_0_0_2px_rgba(102,126,234,0.3)]"
                style={{ backgroundColor: colors.border }}
              ></div>
              <div
                className="bg-white/90 p-4 md:p-6 rounded-xl md:rounded-2xl border-2 shadow-lg transition-all duration-300 group-hover:translate-x-1 md:group-hover:translate-x-2.5 group-hover:shadow-xl"
                style={{
                  backgroundColor: colors.bg,
                  borderColor: colors.border,
                }}
              >
                <div className="flex justify-between items-center mb-3 md:mb-4">
                  <span className="text-xs md:text-sm font-semibold text-sky-700">
                    {month} {day}, {year}
                  </span>
                  {entry.mood && (
                    <div
                      className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full border-2 border-white"
                      style={{ backgroundColor: entry.mood.color }}
                    ></div>
                  )}
                </div>
                <h3 className="text-base md:text-lg font-semibold text-sky-600 mb-2 md:mb-3">
                  {entry.title || "Untitled Memory"}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-3 md:mb-4">
                  {entry.content.substring(0, 120)}...
                </p>

                <div className="flex gap-2 justify-end opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <button
                    onClick={(e) => handleEditEntry(entry, e)}
                    className="p-1 md:p-1.5 bg-white/80 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-indigo-500 hover:text-indigo-500"
                  >
                    <Edit3 size={12} className="md:size-[14px]" />
                  </button>
                  <button
                    onClick={(e) => handleDeleteEntry(entry, e)}
                    className="p-1 md:p-1.5 bg-white/80 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-red-500 hover:text-red-500"
                  >
                    <Trash2 size={12} className="md:size-[14px]" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderGridView = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 p-4">
        {entries.map((entry, index) => {
          const { day, month, year } = formatDate(entry.date);
          const colors = getSlideColors(index);

          return (
            <div
              key={entry._id}
              className="bg-white/90 p-4 md:p-6 rounded-xl md:rounded-2xl border-2 shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative group"
              style={{
                backgroundColor: colors.bg,
                borderColor: colors.border,
              }}
              onClick={() => handleEntryClick(entry)}
            >
              <div className="flex justify-between items-center mb-3 md:mb-4">
                <div className="text-base md:text-lg font-semibold text-sky-700">
                  {month} {day}
                </div>
                {entry.mood && (
                  <div
                    className="w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: entry.mood.color }}
                  ></div>
                )}
              </div>

              <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 md:mb-3">
                {entry.title || "Untitled"}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-3 md:mb-4">
                {entry.content.substring(0, 100)}...
              </p>

              <div className="flex gap-2 justify-end opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <button
                  onClick={(e) => handleEditEntry(entry, e)}
                  className="p-1 md:p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-indigo-500 hover:text-indigo-500"
                >
                  <Edit3 size={12} className="md:size-[12px]" />
                </button>
                <button
                  onClick={(e) => handleDeleteEntry(entry, e)}
                  className="p-1 md:p-1.5 bg-white/90 border border-black/10 rounded-md cursor-pointer transition-all duration-200 hover:bg-white hover:border-red-500 hover:text-red-500"
                >
                  <Trash2 size={12} className="md:size-[12px]" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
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
        <header className="flex-shrink-0 sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/60">
          <div className="max-w-6xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sky-600 transition-colors duration-200 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                <BookOpenCheck className="w-5 h-5 text-sky-600" />
                <h1 className="text-lg md:text-xl font-semibold text-sky-600 tracking-tight">
                  Memory Diary
                </h1>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-red-600 transition-colors duration-200 shadow-sm"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline text-sm">Logout</span>
              </button>
            </div>

            {entries.length > 0 && (
              <div className="flex items-center justify-center gap-1 md:gap-2 mt-3 pb-1 overflow-x-auto no-scrollbar">
                <button
                  onClick={() => handleViewModeChange("slides")}
                  className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    viewMode === "slides"
                      ? "bg-sky-800 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                  }`}
                >
                  <BookOpen size={14} className="md:size-[16px]" />
                  <span className="hidden sm:inline">Slides</span>
                </button>
                <button
                  onClick={() => handleViewModeChange("polaroid")}
                  className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    viewMode === "polaroid"
                      ? "bg-sky-860 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                  }`}
                >
                  <Camera size={14} className="md:size-[16px]" />
                  <span className="hidden sm:inline">Photos</span>
                </button>
                <button
                  onClick={() => handleViewModeChange("timeline")}
                  className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    viewMode === "timeline"
                      ? "bg-sky-860 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                  }`}
                >
                  <List size={14} className="md:size-[16px]" />
                  <span className="hidden sm:inline">Timeline</span>
                </button>
                <button
                  onClick={() => handleViewModeChange("grid")}
                  className={`flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    viewMode === "grid"
                      ? "bg-sky-800 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-sky-600 hover:text-white"
                  }`}
                >
                  <Grid3X3 size={14} className="md:size-[16px]" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {hasDraft && (
          <div className="max-w-xl sm:mx-auto mb-4 px-4 py-4">
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3 mr-2">
                <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                  <Edit3 className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">
                    You have an unsaved draft
                  </h4>
                  <p className="text-xs text-gray-500">
                    For{" "}
                    {draftDate?.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <button
                onClick={handleRestoreDraft}
                className="px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors shadow-sm"
              >
                Restore
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 px-3 md:px-6 overflow-hidden min-h-0">
          {entries.length === 0 ? (
            <div className="flex items-center justify-center h-full overflow-hidden">
              <div className="relative w-full max-w-[360px] md:max-w-[420px]">
                <img
                  src={banner}
                  alt="memory diary"
                  className="w-full rounded-3xl object-cover max-h-[320px] md:max-h-[420px]"
                />

                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3 leading-snug">
                    This is your space.
                  </h2>

                  <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                    A quiet place to write your thoughts, moments, feelings —
                    just for you.
                  </p>

                  <button
                    onClick={() => navigate("/add-entry")}
                    className="rounded-xl bg-black/90 text-white px-6 py-3 text-sm md:text-base font-medium tracking-wide active:scale-95 transition"
                  >
                    Write your first memory
                  </button>
                </div>

                {/* BOTTOM TEXT */}
                <div className="absolute bottom-4 right-4 max-w-[140px] text-right">
                  <p className="text-[11px] md:text-xs text-gray-600 italic leading-snug">
                    No likes. No pressure. Just you.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full overflow-hidden">
              {viewMode === "slides" && renderSlidesView()}
              {viewMode === "polaroid" && renderPolaroidView()}
              {viewMode === "timeline" && renderTimelineView()}
              {viewMode === "grid" && renderGridView()}
            </div>
          )}
        </main>

        {deleteConfirm &&
          toast.custom(
            (t) => (
              <div
                className={`${
                  t.visible ? "animate-enter" : "animate-leave"
                } max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex flex-col p-4 border-l-4 border-red-500`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <Trash2 className="h-5 w-5 text-red-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Delete Memory?
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      This memory will be permanently deleted.
                    </p>

                    {deleteConfirm.title && (
                      <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600">
                        "{deleteConfirm.title}" -{" "}
                        {formatDate(deleteConfirm.date).fullDate}
                      </div>
                    )}

                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => {
                          toast.dismiss(t.id);
                          confirmDelete();
                        }}
                        className="flex-1 px-3 py-1.5 bg-red-500 text-white text-xs font-medium rounded hover:bg-red-600 transition-colors"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => {
                          toast.dismiss(t.id);
                          setDeleteConfirm(null);
                        }}
                        className="flex-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded hover:bg-gray-200 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      toast.dismiss(t.id);
                      setDeleteConfirm(null);
                    }}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ),
            {
              duration: 10000,
              position: "top-center",
            },
          )}

        <BottomNavigation />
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
    </>
  );
};

export default DiaryPage;
