import React, { useEffect } from "react";
import { Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { formatDate } from "../../utils/dateUtils";

const DeleteConfirmation = ({ deleteConfirm, onConfirm, onCancel }) => {
  useEffect(() => {
    if (!deleteConfirm) return;

    const toastId = toast.custom(
      (t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex flex-col p-4 border-l-4 border-red-500`}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <Trash2 className="h-5 w-5 text-red-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                Delete Memory?
              </p>
              <p className="mt-1 text-sm text-gray-500">
                This memory will be permanently deleted.
              </p>

              {deleteConfirm.title && (
                <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600">
                  "{deleteConfirm.title}" -{" "}
                  {formatDate(deleteConfirm.date).fullDate}
                </div>
              )}

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => {
                    toast.dismiss(t.id);
                    onConfirm();
                  }}
                  className="flex-1 px-3 py-1.5 bg-red-500 text-white text-xs font-medium rounded hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    toast.dismiss(t.id);
                    onCancel();
                  }}
                  className="flex-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
            <button
              onClick={() => {
                toast.dismiss(t.id);
                onCancel();
              }}
              className="text-gray-400 hover:text-gray-500"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      ),
      {
        duration: 10000,
        position: "top-center",
      }
    );

    return () => {
      toast.dismiss(toastId);
    };
  }, [deleteConfirm, onConfirm, onCancel]);

  return null;
};

export default DeleteConfirmation;