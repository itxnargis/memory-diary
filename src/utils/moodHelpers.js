import React from "react";
import { MOOD_COMPONENTS } from "../components/MoodComponents";

export const getMoodComponent = (moodData, size = 24, isSelected = false) => {
  if (!moodData || !moodData.emotion) return null;

  const { emotion, style = "regular" } = moodData;

  // Get the style map (fallback to regular if style not found)
  const styleMap = MOOD_COMPONENTS[style] || MOOD_COMPONENTS.regular;

  // Get the component for the emotion (fallback to happy if emotion not found)
  const MoodComponent = styleMap[emotion] || styleMap.happy;

  if (!MoodComponent) return null;

  return React.createElement(MoodComponent, {
    size,
    isSelected,
  });
};

// Also create a function to get mood name
export const getMoodName = (moodData) => {
  if (!moodData) return null;

  const emotionNames = {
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

  const styleNames = {
    regular: "Regular",
    ghost: "Ghost",
    square: "Square",
    penguin: "Penguin",
    rabbit: "Rabbit",
    only_eyes: "Only Eyes",
    heart: "Heart",
  };

  const emotionName = emotionNames[moodData.emotion] || moodData.emotion;
  const styleName = styleNames[moodData.style] || moodData.style;

  return `${emotionName} (${styleName} style)`;
};