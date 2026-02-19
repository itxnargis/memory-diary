import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image, Camera, Palette, Mic, Download, Search, Grid, List, X, Heart, Clock, Sparkles } from 'lucide-react';
import apiService from '../services/api';
import { Helmet } from "react-helmet-async"

const ImageGallery = () => {
  const navigate = useNavigate();
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(null);

  useEffect(() => {
    fetchAllMedia();
    loadTheme();
  }, []);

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

  const fetchAllMedia = async () => {
    try {
      setLoading(true);
      const response = await apiService.getEntries();

      const allMedia = [];
      response.entries.forEach(entry => {
        if (entry.media && entry.media.length > 0) {
          entry.media.forEach(media => {
            allMedia.push({
              ...media,
              entryId: entry._id,
              entryTitle: entry.title,
              entryDate: entry.date,
              id: media.url + entry._id
            });
          });
        }
      });

      setMediaItems(allMedia);
    } catch (error) {
      console.error('Failed to fetch media:', error);
      alert('Failed to load media. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const categorizeMedia = () => {
    let filtered = mediaItems;

    if (selectedCategory !== 'all') {
      filtered = mediaItems.filter(item => {
        switch (selectedCategory) {
          case 'images': return item.type === 'image' || !item.type;
          case 'drawings': return item.type === 'drawing';
          case 'recordings': return item.type === 'audio';
          case 'camera': return item.metadata && item.metadata.source === 'camera';
          default: return true;
        }
      });
    }

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.entryTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        new Date(item.entryDate).toLocaleDateString().includes(searchTerm)
      );
    }

    return filtered;
  };

  const handleDeleteMedia = async (mediaItem) => {
    if (!window.confirm('Are you sure you want to delete this media? This will also remove it from the diary entry.')) {
      return;
    }

    try {
      const response = await apiService.getEntries();
      const entry = response.entries.find(e => e._id === mediaItem.entryId);

      if (entry) {
        const updatedMedia = entry.media.filter(m => m.url !== mediaItem.url);
        const updatedEntry = {
          ...entry,
          media: updatedMedia
        };

        await apiService.updateEntry(mediaItem.entryId, updatedEntry);

        fetchAllMedia();
        alert('Media deleted successfully!');
      }
    } catch (error) {
      console.error('Failed to delete media:', error);
      alert('Failed to delete media. Please try again.');
    }
  };

  const handleDownloadMedia = (mediaItem) => {
    const link = document.createElement('a');
    link.href = mediaItem.url;
    link.download = `diary-media-${Date.now()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openImageModal = (mediaItem) => {
    setSelectedImage(mediaItem);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const filteredMedia = categorizeMedia();

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'images': return <Image className="w-4 h-4" />;
      case 'drawings': return <Palette className="w-4 h-4" />;
      case 'recordings': return <Mic className="w-4 h-4" />;
      case 'camera': return <Camera className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  const categories = [
    { key: 'all', label: 'All', count: mediaItems.length },
    { key: 'images', label: 'Images', count: mediaItems.filter(item => item.type === 'image' || !item.type).length },
    { key: 'drawings', label: 'Drawings', count: mediaItems.filter(item => item.type === 'drawing').length },
    { key: 'recordings', label: 'Recordings', count: mediaItems.filter(item => item.type === 'audio').length },
    { key: 'camera', label: 'Camera', count: mediaItems.filter(item => item.metadata && item.metadata.source === 'camera').length }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleBack = () => {
    window.history.back()
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: selectedTheme?.url
            ? `linear-gradient(rgba(224, 242, 254, 0.88), rgba(186, 230, 253, 0.92)), url(${selectedTheme.url})`
            : "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 30%, #bae6fd 60%, #7dd3fc 100%)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <div className="w-16 h-16 border-4 border-sky-200 border-t-sky-400 rounded-full animate-spin"></div>
            <Sparkles className="w-6 h-6 text-sky-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="text-sky-800 text-lg font-medium tracking-wide">Gathering your memories...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Gallery | Memory Diary</title>
        <meta
          name="description"
          content="View and manage your saved photos, drawings, and recordings in Memory Diary."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-screen">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-sky-600 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-sky-600 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-sky-600 rounded-full blur-3xl animate-float-slow"></div>
        </div>

        <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/75 border-b border-sky-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sky-600 transition-colors duration-200 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>


              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-sky-600 flex items-center justify-center shadow-sm">
                  <Image className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-sky-900 tracking-tight">Gallery</h1>
                  <p className="text-xs text-sky-700 hidden sm:block">Your precious moments</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-xs text-sky-800 bg-sky-50 px-3 py-2 rounded-full font-medium border border-sky-600">
                  {filteredMedia.length}
                </div>
                <button
                  onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                  className="p-2 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 transition-colors border border-sky-600"
                  title={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
                >
                  {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8 space-y-6">
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-sky-600" />
              </div>
              <input
                type="text"
                placeholder="Search memories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/90 backdrop-blur-sm border border-sky-600 rounded-2xl text-sky-700 placeholder-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-300/50 focus:border-sky-300 transition-all shadow-sm"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(category => (
                <button
                  key={category.key}
                  onClick={() => setSelectedCategory(category.key)}
                  className={`group flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${selectedCategory === category.key
                    ? 'bg-sky-600 text-white border-transparent shadow-lg'
                    : 'bg-white/70 backdrop-blur-sm text-sky-800 hover:bg-white/90 border-sky-600'
                    }`}
                >
                  {getCategoryIcon(category.key)}
                  <span className="text-sm font-medium">{category.label}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${selectedCategory === category.key
                    ? 'bg-white/20 text-white'
                    : 'bg-sky-50 text-sky-700'
                    }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {filteredMedia.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-sky-200/60 max-w-lg mx-auto">
                <div className="mb-6">
                  <div className="inline-block p-6 bg-gradient-to-br from-sky-100 to-sky-200 rounded-full">
                    <Image className="w-12 h-12 text-sky-700" />
                  </div>
                </div>
                <h3 className="text-sky-900 text-2xl font-semibold mb-3">No memories here yet</h3>
                <p className="text-sky-800 mb-8 leading-relaxed">
                  {selectedCategory === 'all'
                    ? "Start capturing your precious moments by adding media to your diary entries."
                    : `No ${selectedCategory} found. Explore other categories or create new memories.`
                  }
                </p>
                <button
                  onClick={() => navigate("/add-entry")}
                  className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Sparkles className="w-4 h-4" />
                  Create Entry
                </button>
              </div>
            </div>
          ) : (
            <div className={viewMode === 'grid'
              ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
              : "space-y-3"
            }>
              {filteredMedia.map((mediaItem, index) => (
                <div
                  key={mediaItem.id || index}
                  className={`group transition-all duration-300 ${viewMode === 'list' ? 'bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sky-600/60 hover:bg-white/80 hover:shadow-lg' : ''
                    }`}
                >
                  <div className={`${viewMode === 'grid'
                    ? 'bg-white/70 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl border border-sky-600/60 overflow-hidden transition-all duration-300 hover:scale-105'
                    : 'flex items-center gap-4'
                    }`}>
                    {mediaItem.type === 'audio' ? (
                      <div className={viewMode === 'grid' ? "aspect-square p-6" : "w-20 h-20 flex-shrink-0"}>
                        <div className="h-full flex flex-col items-center justify-center">
                          <div className={`${viewMode === 'grid' ? 'w-16 h-16 mb-3' : 'w-full h-full'} bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl flex items-center justify-center shadow-lg`}>
                            <Mic className={`${viewMode === 'grid' ? 'w-8 h-8' : 'w-6 h-6'} text-white`} />
                          </div>
                          {viewMode === 'grid' && (
                            <>
                              <p className="text-sky-900 font-medium text-sm text-center mb-2">Recording</p>
                              <p className="text-sky-700 text-xs mb-3">
                                {mediaItem.metadata?.duration ? `${Math.round(mediaItem.metadata.duration)}s` : 'Audio'}
                              </p>
                              <audio
                                controls
                                className="w-full audio-player"
                              >
                                <source src={mediaItem.url} type="audio/mpeg" />
                                Your browser does not support the audio element.
                              </audio>
                            </>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`${viewMode === 'grid' ? 'aspect-square' : 'w-20 h-20 flex-shrink-0'} bg-sky-50 cursor-pointer overflow-hidden relative`}
                        onClick={() => openImageModal(mediaItem)}
                      >
                        <img
                          src={mediaItem.url || "/placeholder.svg"}
                          alt="Memory"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          onError={(e) => {
                            e.target.src = '/placeholder-image.png';
                            e.target.alt = 'Failed to load image';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                            <Heart className="w-4 h-4 text-white opacity-80" />
                            <div className="p-1.5 rounded-full bg-white/20 backdrop-blur-sm">
                              <Download className="w-3.5 h-3.5 text-white" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className={viewMode === 'grid' ? "px-4 pb-4 pt-2" : "flex-1 min-w-0"}>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${mediaItem.type === 'drawing' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          mediaItem.type === 'audio' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                            'bg-blue-50 text-blue-700 border border-blue-200'
                          }`}>
                          {mediaItem.type === 'drawing' ? 'Drawing' :
                            mediaItem.type === 'audio' ? 'Audio' : 'Photo'}
                        </span>
                        {viewMode === 'grid' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadMedia(mediaItem);
                            }}
                            className="p-1.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 transition-all hover:scale-110 border border-sky-200"
                            title="Download"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-sky-900 font-medium text-sm truncate mb-1">
                        {mediaItem.entryTitle || 'Untitled'}
                      </p>
                      <div className="flex items-center gap-1.5 text-sky-700 text-xs">
                        <Clock className="w-3 h-3" />
                        <span>{formatDate(mediaItem.entryDate)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {selectedImage && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="relative max-w-6xl max-h-full w-full">
              <button
                onClick={closeImageModal}
                className="absolute -top-14 right-0 text-white hover:text-sky-300 transition-colors p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-sky-200 shadow-2xl">
                <img
                  src={selectedImage.url || "/placeholder.svg"}
                  alt="Full size view"
                  className="w-full max-h-[70vh] object-contain bg-gradient-to-br from-sky-50 to-sky-100"
                  onError={(e) => {
                    e.target.src = '/placeholder-image.png';
                    e.target.alt = 'Failed to load image';
                  }}
                />
                <div className="p-6 bg-gradient-to-r from-white to-sky-50/50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-sky-900 text-xl font-semibold mb-1">
                        {selectedImage.entryTitle || 'Untitled Entry'}
                      </h3>
                      <div className="flex items-center gap-2 text-sky-700 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(selectedImage.entryDate)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDownloadMedia(selectedImage)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-sky-400 to-sky-600 text-white rounded-full hover:from-sky-500 hover:to-sky-700 transition-all hover:scale-105 shadow-lg font-medium"
                    >
                      <Download className="w-4 h-4" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <style>{`
        body {
          background: ${selectedTheme?.url
            ? `linear-gradient(rgba(224, 242, 254, 0.88), rgba(186, 230, 253, 0.92)), url(${selectedTheme.url})`
            : "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 30%, #bae6fd 60%, #7dd3fc 100%)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
          min-height: 100vh !important;
        }
        html {
          background: ${selectedTheme?.url
            ? `linear-gradient(rgba(224, 242, 254, 0.88), rgba(186, 230, 253, 0.92)), url(${selectedTheme.url})`
            : "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 30%, #bae6fd 60%, #7dd3fc 100%)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
        }
        .audio-player {
          accent-color: #0ea5e9;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.6);
        }
        .audio-player::-webkit-media-controls-panel {
          background-color: rgba(224, 242, 254, 0.8);
          border-radius: 12px;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-15px) translateX(-10px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-25px) translateX(15px); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
      `}</style>
      </div>
    </>
  );
};

export default ImageGallery;