import { BookOpen } from "lucide-react";
import { useState, useEffect } from "react";

const LoadingScreen = ({ backgroundStyle }) => {
  const [showTimeout, setShowTimeout] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTimeout(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={backgroundStyle}
    >
      <div className="text-center">
        <div className="relative mb-6">
          <BookOpen className="w-16 h-16 text-sky-700 mx-auto animate-pulse" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-sky-600 rounded-full animate-pulse"></div>
        </div>
        <p className="text-gray-600 text-lg font-medium">
          Opening your diary...
        </p>
        {showTimeout && (
          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-sm text-sky-600 hover:text-sky-800 underline"
          >
            Taking too long? Click to refresh
          </button>
        )}
      </div>
    </div>
  );
};

export default LoadingScreen;
