import { fonts, textColors, textSizes } from "../../lib/constants";
import { useState } from "react";
import { Check } from "lucide-react";
import { PanelContainer } from "../PanelContainer";

export function TextStylingPanel({
  selectedFont,
  onSelectFont,
  selectedTextColor,
  onSelectTextColor,
  selectedTextSize,
  onSelectTextSize,
}) {
  const [activeTab, setActiveTab] = useState("fonts");

  return (
    <PanelContainer panelName="font" className="border-t border-gray-200 bg-white p-4 rounded-t-2xl">
      <div className="flex items-center justify-center mb-5">
        <div className="flex bg-sky-50 p-1 rounded-full">
          {["fonts", "colors", "sizes"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all
                ${
                  activeTab === tab
                    ? "bg-sky-600 text-white shadow"
                    : "text-sky-700 hover:bg-sky-100"
                }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "fonts" && (
        <div>
          <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide px-8">
            Font Style
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 space-y-2 max-h-52 overflow-y-auto px-6 no-scrollbar">
            {fonts.map((font) => (
              <button
                key={font.class}
                onClick={() => onSelectFont(font.class)}
                className={`w-full p-3 rounded-xl border transition-all text-left
                  ${
                    selectedFont === font.class
                      ? "border-sky-600 bg-sky-50 text-sky-700"
                      : "border-gray-200 hover:bg-gray-50"
                  } ${font.class}`}
              >
                {font.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === "colors" && (
        <div>
          <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide px-24">
            Text Color
          </p>

          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-3 max-h-52 overflow-y-auto no-scrollbar px-2 sm:px-4 md:px-16">
            {textColors.map((color) => (
              <button
                key={color.class}
                onClick={() => onSelectTextColor(color.class)}
                className={`relative w-full aspect-square rounded-full border-2 transition-all
                  ${
                    selectedTextColor === color.class
                      ? "border-sky-600 scale-105"
                      : "border-gray-200 hover:border-sky-300"
                  }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {selectedTextColor === color.class && (
                  <Check className="w-4 h-4 text-white absolute inset-0 m-auto drop-shadow" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === "sizes" && (
        <div>
          <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide px-2 sm:px-4 md:px-16">
            Text Size
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 px-2 sm:px-4 md:px-16 pb-12">
            {textSizes.map((size) => (
              <button
                key={size.class}
                onClick={() => onSelectTextSize(size.class)}
                className={`p-3 rounded-xl border transition-all text-center
                  ${
                    selectedTextSize === size.class
                      ? "border-sky-600 bg-sky-50 text-sky-700"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
              >
                <span className={`${size.class}`}>{size.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </PanelContainer>
  );
}
