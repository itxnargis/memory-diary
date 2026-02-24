import { useState } from "react";

export const useSlideNavigation = (entriesLength) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isSliding, setIsSliding] = useState(false);
    const [slideDirection, setSlideDirection] = useState("");

    const nextSlide = () => {
        if (currentSlide < entriesLength - 1) {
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

    return {
        currentSlide,
        setCurrentSlide,
        isSliding,
        slideDirection,
        nextSlide,
        prevSlide,
    };
};