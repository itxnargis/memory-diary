import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image, Camera, Palette, Mic, Download, Search, Grid, List } from 'lucide-react';
import apiService from '../services/api';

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
      case 'images': return <Image className="w-5 h-5" />;
      case 'drawings': return <Palette className="w-5 h-5" />;
      case 'recordings': return <Mic className="w-5 h-5" />;
      case 'camera': return <Camera className="w-5 h-5" />;
      default: return <Image className="w-5 h-5" />;
    }
  };

  const categories = [
    { key: 'all', label: 'All Media', count: mediaItems.length },
    { key: 'images', label: 'Images', count: mediaItems.filter(item => item.type === 'image' || !item.type).length },
    { key: 'drawings', label: 'Drawings', count: mediaItems.filter(item => item.type === 'drawing').length },
    { key: 'recordings', label: 'Recordings', count: mediaItems.filter(item => item.type === 'audio').length },
    { key: 'camera', label: 'Camera', count: mediaItems.filter(item => item.metadata && item.metadata.source === 'camera').length }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: selectedTheme?.url
            ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url(${selectedTheme.url})`
            : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto"></div>
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto absolute top-0 left-1/2 transform -translate-x-1/2 opacity-30 animate-pulse"></div>
          </div>
          <div className="space-y-2">
            <p className="text-white text-xl font-medium">Loading your gallery...</p>
            <p className="text-white/80 text-sm">Gathering memories...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-amber-200/50 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
          <button
            onClick={() => navigate('/diary')}
            className="flex items-center gap-2 px-3 py-2 bg-amber-100 hover:bg-amber-200 rounded-lg text-amber-800 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium text-sm">Back to Diary</span>
          </button>

          <div className="flex items-center gap-3">
            <Image className="w-6 h-6 text-amber-700" />
            <h1 className="text-xl font-bold text-amber-900">Media Gallery</h1>
            {selectedTheme && (
              <span className="hidden sm:inline text-xs text-amber-600 bg-amber-100 px-2 py-1 rounded-full">
                {selectedTheme.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="text-sm text-amber-600 bg-amber-100 px-3 py-2 rounded-lg">
              {filteredMedia.length} items
            </div>
            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="p-2 bg-amber-100 hover:bg-amber-200 rounded-lg text-amber-700 transition-colors"
              title={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
            >
              {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 max-w-6xl mx-auto py-6">
        <div className="mb-8 space-y-6">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-500" />
            <input
              type="text"
              placeholder="Search your memories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-300 transition-all shadow-sm"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`group relative overflow-hidden px-4 py-3 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category.key
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25 border-transparent'
                    : 'bg-white/90 backdrop-blur-sm text-amber-700 hover:bg-amber-50 border-amber-200 shadow-sm'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {getCategoryIcon(category.key)}
                  <span className="font-medium">{category.label}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    selectedCategory === category.key
                      ? 'bg-white/20 text-white'
                      : 'bg-amber-100 text-amber-600'
                  }`}>
                    {category.count}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {filteredMedia.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-amber-200 max-w-md mx-auto">
              <div className="text-6xl mb-6">🖼️</div>
              <h3 className="text-amber-900 text-2xl font-bold mb-4">No Memories Found</h3>
              <p className="text-amber-700 text-lg mb-6">
                {selectedCategory === 'all'
                  ? "Your gallery is waiting for memories. Start adding media to your diary entries!"
                  : `No ${selectedCategory} found. Try exploring other categories or add some new memories.`
                }
              </p>
              <button
                onClick={() => navigate("/add-entry")}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                📝 Add New Entry
              </button>
            </div>
          </div>
        ) : (
          <div className={viewMode === 'grid'
            ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            : "space-y-4"
          }>
            {filteredMedia.map((mediaItem, index) => (
              <div key={mediaItem.id || index} className={`group transition-all duration-300 hover:scale-105 ${
                viewMode === 'list' ? 'bg-white/90 backdrop-blur-sm rounded-2xl p-4 border border-amber-200 shadow-sm hover:shadow-lg' : ''
              }`}>
                <div className={`${viewMode === 'grid'
                  ? 'bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl border border-amber-200 overflow-hidden'
                  : 'flex items-center space-x-4'
                }`}>
                  {mediaItem.type === 'audio' ? (
                    <div className={viewMode === 'grid' ? "aspect-square p-6" : "w-20 h-20 flex-shrink-0"}>
                      <div className="h-full flex flex-col items-center justify-center">
                        <div className={`${viewMode === 'grid' ? 'w-16 h-16 mb-4' : 'w-full h-full'} bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg`}>
                          <Mic className={`${viewMode === 'grid' ? 'w-8 h-8' : 'w-6 h-6'} text-white`} />
                        </div>
                        {viewMode === 'grid' && (
                          <>
                            <p className="text-amber-900 font-semibold text-center mb-2">Audio Recording</p>
                            <p className="text-amber-600 text-sm mb-4">
                              {mediaItem.metadata?.duration ? `${Math.round(mediaItem.metadata.duration)}s` : 'Audio file'}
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
                      className={`${viewMode === 'grid' ? 'aspect-square' : 'w-20 h-20 flex-shrink-0'} bg-amber-50 cursor-pointer overflow-hidden relative group`}
                      onClick={() => openImageModal(mediaItem)}
                    >
                      <img
                        src={mediaItem.url || "/placeholder.svg"}
                        alt="Memory"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        onError={(e) => {
                          e.target.src = '/placeholder-image.png';
                          e.target.alt = 'Failed to load image';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-2 left-2 right-2">
                          <p className="text-white font-medium text-sm truncate">Click to view</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={viewMode === 'grid' ? "p-4" : "flex-1 min-w-0"}>
                    <div className={`flex items-center ${viewMode === 'grid' ? 'justify-between mb-3' : 'justify-between'}`}>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                        mediaItem.type === 'drawing' ? 'bg-green-100 text-green-700' :
                        mediaItem.type === 'audio' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {mediaItem.type === 'drawing' ? '🎨 Drawing' :
                         mediaItem.type === 'audio' ? '🎵 Recording' : '🖼️ Image'}
                      </span>
                      <div className="flex space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadMedia(mediaItem);
                          }}
                          className="p-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-700 hover:text-amber-800 transition-all hover:scale-110"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className={viewMode === 'list' ? 'space-y-1' : ''}>
                      <p className="text-amber-900 font-semibold truncate">
                        {mediaItem.entryTitle || 'Untitled Entry'}
                      </p>
                      <p className="text-amber-600 text-sm">
                        {formatDate(mediaItem.entryDate)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative max-w-5xl max-h-full w-full">
            <button
              onClick={closeImageModal}
              className="absolute -top-12 right-0 text-white hover:text-amber-300 transition-colors p-2 rounded-full bg-black/30 backdrop-blur-sm"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden border border-amber-200 shadow-2xl">
              <img
                src={selectedImage.url || "/placeholder.svg"}
                alt="Full size view"
                className="w-full max-h-[70vh] object-contain bg-amber-50"
                onError={(e) => {
                  e.target.src = '/placeholder-image.png';
                  e.target.alt = 'Failed to load image';
                }}
              />
              <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-t border-amber-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-amber-900 text-xl font-bold mb-2">{selectedImage.entryTitle || 'Untitled Entry'}</p>
                    <p className="text-amber-600">{formatDate(selectedImage.entryDate)}</p>
                  </div>
                  <button
                    onClick={() => handleDownloadMedia(selectedImage)}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all hover:scale-105 flex items-center space-x-2 shadow-lg"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        body {
          background: ${
            selectedTheme?.url ? `url(${selectedTheme.url})` : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
          min-height: 100vh !important;
        }
        html {
          background: ${
            selectedTheme?.url ? `url(${selectedTheme.url})` : "linear-gradient(to br, #fef3c7, #fed7aa, #fecaca)"
          } !important;
          background-size: cover !important;
          background-position: center !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
        }
        .audio-player {
          accent-color: #f59e0b;
        }
        .audio-player::-webkit-media-controls-panel {
          background-color: #fef3c7;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default ImageGallery;