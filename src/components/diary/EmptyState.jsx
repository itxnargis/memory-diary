import React from "react";
import { useNavigate } from "react-router-dom";
import banner from "../../assets/empty.png";

const EmptyState = () => {
    const navigate = useNavigate();

    return (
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
                        A quiet place to write your thoughts, moments, feelings — just for
                        you.
                    </p>

                    <button
                        onClick={() => navigate("/add-entry")}
                        className="rounded-xl bg-black/90 text-white px-6 py-3 text-sm md:text-base font-medium tracking-wide active:scale-95 transition"
                    >
                        Write your first memory
                    </button>
                </div>

                <div className="absolute bottom-4 right-4 max-w-[140px] text-right">
                    <p className="text-[11px] md:text-xs text-gray-600 italic leading-snug">
                        No likes. No pressure. Just you.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default EmptyState;