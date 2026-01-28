import { Trash2 } from "lucide-react";
import { formatDate } from "./utils";

export default function DeleteConfirmModal({
  deleteConfirm,
  selectedDate,
  onCancel,
  onConfirm,
}) {
  if (!deleteConfirm) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-60 p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 max-w-sm w-full shadow-xl border border-gray-200">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-medium text-gray-800 mb-2">Delete Memory?</h3>
          <p className="text-gray-600 mb-6">
            This precious memory will be gone forever. Are you sure?
          </p>

          {deleteConfirm.title && deleteConfirm.title !== "Untitled Entry" && (
            <div className="bg-gray-50 rounded-xl p-3 mb-6 border border-gray-200">
              <p className="font-medium text-gray-800">"{deleteConfirm.title}"</p>
              <p className="text-sm text-gray-600 mt-1">
                {formatDate(deleteConfirm.date || selectedDate.toISOString()).fullDate}
              </p>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors font-medium border border-gray-300"
            >
              Keep
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}