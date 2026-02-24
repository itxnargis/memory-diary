import React from "react";
import { Edit3 } from "lucide-react";

const DraftBanner = ({ draftDate, onRestoreDraft }) => {
    return (
        <div className="max-w-xl sm:mx-auto mb-4 px-4 py-4">
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3 mr-2">
                    <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                        <Edit3 className="w-5 h-5 text-sky-600" />
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-800">
                            You have an unsaved draft
                        </h4>
                        <p className="text-xs text-gray-500">
                            For{" "}
                            {draftDate?.toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                            })}
                        </p>
                    </div>
                </div>
                <button
                    onClick={onRestoreDraft}
                    className="px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors shadow-sm"
                >
                    Restore
                </button>
            </div>
        </div>
    );
};

export default DraftBanner;