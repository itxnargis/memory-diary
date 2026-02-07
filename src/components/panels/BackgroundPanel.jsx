import {
  solidBackgrounds,
  imageBackgroundCategories,
} from "../../lib/constants";
import { useState, useEffect } from "react";
import { Check, Palette } from "lucide-react";
import { PanelContainer } from "../PanelContainer";

export function BackgroundPanel({ selectedBackground, onSelectBackground }) {
  const [viewMode, setViewMode] = useState("colors");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [customColor, setCustomColor] = useState("#0369a1");

  const allImages = imageBackgroundCategories.flatMap((cat) => cat.images);

  const currentImages =
    selectedCategory === "All"
      ? allImages
      : imageBackgroundCategories.find(
          (cat) => cat.category === selectedCategory,
        )?.images || [];

  const handleCustomColorSelect = (color) => {
    setCustomColor(color);
    onSelectBackground(`custom-${color.replace("#", "")}`);
  };

  useEffect(() => {
    if (selectedBackground?.startsWith("custom-")) {
      const hex = selectedBackground.replace("custom-", "");
      setCustomColor(`#${hex}`);
    }
  }, [selectedBackground]);

  return (
   <PanelContainer panelName="background" className="border-t border-gray-100 bg-gradient-to-b from-white to-purple-50/40 p-4 rounded-t-3xl">
      <div className="flex bg-gray-100 rounded-full p-1 mb-4 max-w-xs mx-auto">
        <button
          onClick={() => {
            setViewMode("colors");
            setSelectedCategory(null);
          }}
          className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all
            ${
              viewMode === "colors"
                ? "bg-sky-700 text-white shadow"
                : "text-gray-600"
            }`}
        >
          Colors
        </button>
        <button
          onClick={() => {
            setViewMode("images");
            setSelectedCategory("All");
          }}
          className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all
            ${
              viewMode === "images"
                ? "bg-purple-600 text-white shadow"
                : "text-gray-600"
            }`}
        >
          Images
        </button>
      </div>

      {viewMode === "colors" && (
        <>
          <p className="text-sm font-semibold text-gray-700 mb-3 text-center">
            Choose a background
          </p>

          <div className="max-h-64 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-8 py-12 px-6 ">
              <button
                onClick={() =>
                  document.getElementById("customColorInput").click()
                }
                className={`relative aspect-square rounded-2xl shadow-md transition-all
                ${
                  selectedBackground?.startsWith("custom-")
                    ? "ring-2 ring-purple-600 scale-105"
                    : "hover:scale-105 hover:shadow-lg"
                }`}
              >
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{ backgroundColor: customColor }}
                />

                <div className="relative z-10 flex flex-col items-center justify-center h-full gap-1">
                  <Palette className="w-6 h-6 text-white drop-shadow" />
                  <span className="text-xs font-semibold text-white drop-shadow">
                    Custom
                  </span>
                </div>

                <input
                  id="customColorInput"
                  type="color"
                  value={customColor}
                  onChange={(e) => handleCustomColorSelect(e.target.value)}
                  className="hidden"
                />

                {selectedBackground?.startsWith("custom-") && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-white/90 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-purple-600" />
                  </div>
                )}
              </button>

              {solidBackgrounds.map((bg) => (
                <button
                  key={bg.class}
                  onClick={() => onSelectBackground(bg.class)}
                  className={`relative aspect-square rounded-2xl shadow-md transition-all
                  ${
                    selectedBackground === bg.class
                      ? "ring-2 ring-purple-600 scale-105"
                      : "hover:scale-105 hover:shadow-lg"
                  }`}
                >
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{ backgroundColor: bg.color }}
                  />

                  <div className="absolute bottom-1 left-1 right-1 text-center">
                    <span className="text-[11px] font-semibold text-gray-800 drop-shadow">
                      {bg.name}
                    </span>
                  </div>

                  {selectedBackground === bg.class && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-white/90 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-purple-600" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {viewMode === "images" && (
        <>
          <p className="text-sm font-semibold text-gray-700 mb-3">Categories</p>

          <div className="flex gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all
    ${
      selectedCategory === "All"
        ? "bg-purple-600 text-white"
        : "bg-white shadow text-gray-600"
    }`}
            >
              All
            </button>

            {imageBackgroundCategories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all
                  ${
                    selectedCategory === cat.category
                      ? "bg-purple-600 text-white"
                      : "bg-white shadow text-gray-600"
                  }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-64 overflow-y-auto no-scrollbar">
            {currentImages.map((img) => (
              <button
                key={img.path}
                onClick={() => onSelectBackground(img.path)}
                className={`relative aspect-video rounded-2xl overflow-hidden shadow-md transition-all
                  ${
                    selectedBackground === img.path
                      ? "ring-2 ring-purple-600 scale-105"
                      : "hover:scale-105 hover:shadow-lg"
                  }`}
              >
                <img
                  src={img.path}
                  alt={img.name}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                <span className="absolute bottom-2 left-2 right-2 text-center text-xs font-semibold text-white drop-shadow">
                  {img.name}
                </span>

                {selectedBackground === img.path && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-purple-600" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </PanelContainer>
  );
}
