// components/PanelContainer.jsx
import { ChevronUp } from 'lucide-react';

export function PanelContainer({ 
  children, 
  panelName, 
  onClose: customOnClose,
  className = ""
}) {
  const handleClose = () => {
    if (customOnClose) {
      customOnClose();
    } else {
      // Dispatch event that the hook will catch
      window.dispatchEvent(new CustomEvent('close-panel', { 
        detail: { panelName } 
      }));
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={handleClose}
        className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        title="Close panel"
      >
        <ChevronUp className="w-5 h-5 text-gray-600" />
      </button>
      {children}
    </div>
  );
}