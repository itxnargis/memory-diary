import { useState, useEffect } from "react";
import apiService from "../services/api";

export const useTheme = () => {
    const [selectedTheme, setSelectedTheme] = useState(null);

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

    return {
        selectedTheme,
        setSelectedTheme,
        loadTheme,
        getMainBackgroundStyle,
    };
};