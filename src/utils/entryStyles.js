export const getEntryBackgroundStyle = (entry) => {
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

export const getEntryBackgroundClass = (entry) => {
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

export const getSlideColors = (index) => {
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