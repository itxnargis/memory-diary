// hooks/usePanelClose.js
import { useEffect } from 'react';

export function usePanelClose(panelName, setPanelState) {
  useEffect(() => {
    const handleClosePanel = (event) => {
      if (event.detail.panelName === panelName) {
        setPanelState(false);
      }
    };

    window.addEventListener(`close-panel`, handleClosePanel);
    
    return () => {
      window.removeEventListener(`close-panel`, handleClosePanel);
    };
  }, [panelName, setPanelState]);
}