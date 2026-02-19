import { useRef, useState, useEffect } from "react"

const MobileTooltip = ({
  children,
  tooltip,
  className = "",
  tooltipClassName = "",
  position = "top"
}) => {
  const [showTooltip, setShowTooltip] = useState(false)
  const [touchStartTime, setTouchStartTime] = useState(null)
  const timeoutRef = useRef(null)
  const longPressTimeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (longPressTimeoutRef.current) clearTimeout(longPressTimeoutRef.current)
    }
  }, [])

  const handleTouchStart = () => {
    setTouchStartTime(Date.now())

    longPressTimeoutRef.current = setTimeout(() => {
      setShowTooltip(true)

      timeoutRef.current = setTimeout(() => {
        setShowTooltip(false)
      }, 4000)
    }, 500)
  }

  const handleTouchEnd = () => {
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current)
    }
  }

  const handleTouchMove = () => {
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current)
    }
  }

  const hideTooltip = () => {
    setShowTooltip(false)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }

  const getPositionClasses = () => {
    switch (position) {
      case "bottom":
        return "top-full left-1/2 transform -translate-x-1/2 mt-3"
      case "left":
        return "right-full top-1/2 transform -translate-y-1/2 mr-3"
      case "right":
        return "left-full top-1/2 transform -translate-y-1/2 ml-3"
      default:
        return "bottom-full left-1/2 transform -translate-x-1/2 mb-3"
    }
  }

  return (
    <div className={`relative group ${className}`} style={{ zIndex: 10000 }}>
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
      >
        {children}
      </div>

      {/* Desktop tooltip */}
      <div
        className={`absolute ${getPositionClasses()} opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none hidden md:block`}
        style={{ zIndex: 10001 }}
      >
        <div className={`bg-white rounded-xl shadow-2xl border border-gray-200 p-3 w-56 ${tooltipClassName}`}>
          {tooltip}
        </div>
      </div>

      {/* Mobile tooltip */}
      {showTooltip && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center md:hidden"
          style={{ zIndex: 999999 }}
          onClick={hideTooltip}
        >
          <div
            className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 mx-4 max-w-sm"
            style={{ zIndex: 1000000 }}
            onClick={(e) => e.stopPropagation()}
          >
            {tooltip}
            <button
              onClick={hideTooltip}
              className="mt-3 w-full px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MobileTooltip
