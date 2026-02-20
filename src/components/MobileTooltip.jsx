import { useRef, useState, useEffect } from "react"
import { createPortal } from "react-dom"

const MobileTooltip = ({
  children,
  tooltip,
  className = "",
  tooltipClassName = "",
  position = "top",
  width = "auto"
}) => {
  const [showTooltip, setShowTooltip] = useState(false)
  const timeoutRef = useRef(null)
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 })
  const triggerRef = useRef(null)
  const tooltipRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const updateTooltipPosition = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      const tooltipHeight = 100
      const tooltipWidth = width === "auto" ? 200 : width
      const offset = 10

      let top = 0
      let left = 0

      switch (position) {
        case "top":
          top = rect.top - tooltipHeight - offset
          left = rect.left + rect.width / 2
          break
        case "bottom":
          top = rect.bottom + offset
          left = rect.left + rect.width / 2
          break
        case "left":
          top = rect.top + rect.height / 2
          left = rect.left - tooltipWidth - offset
          break
        case "right":
          top = rect.top + rect.height / 2
          left = rect.right + offset
          break
        default:
          top = rect.top - tooltipHeight - offset
          left = rect.left + rect.width / 2
      }

      const padding = 10
      if (left - tooltipWidth / 2 < padding) {
        left = tooltipWidth / 2 + padding
      }
      if (left + tooltipWidth / 2 > window.innerWidth - padding) {
        left = window.innerWidth - tooltipWidth / 2 - padding
      }
      if (top < padding) {
        top = rect.bottom + offset
      }

      setTooltipPosition({ top, left })
    }
  }

  const handleMouseEnter = () => {
    if (!isMobile) {
      updateTooltipPosition()
      setShowTooltip(true)
    }
  }

  const handleMouseLeave = () => {
    if (!isMobile) {
      setShowTooltip(false)
    }
  }

  const handleClick = (e) => {
    if (isMobile) {
      e.preventDefault()
      e.stopPropagation()

      if (showTooltip) {
        setShowTooltip(false)
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
      } else {
        updateTooltipPosition()
        setShowTooltip(true)

        timeoutRef.current = setTimeout(() => {
          setShowTooltip(false)
        }, 2000)
      }
    }
  }

  const hideTooltip = () => {
    setShowTooltip(false)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }

  const getWidthClass = () => {
    if (width === "large") return "w-80"
    if (width === "small") return "w-48"
    return "w-64"
  }

  return (
    <>
      <div
        ref={triggerRef}
        className={`inline-block ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {children}
      </div>

      {showTooltip && createPortal(
        <>
          {isMobile && (
            <div
              className="fixed inset-0 bg-black/20 z-[999998]"
              onClick={hideTooltip}
            />
          )}

          <div
            ref={tooltipRef}
            className="fixed z-[999999]"
            style={isMobile ? {
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            } : {
              top: tooltipPosition.top,
              left: tooltipPosition.left,
              transform: 'translate(-50%, 0)',
            }}
          >
            <div className={`
              bg-white rounded-xl shadow-2xl border border-gray-200 p-3
              ${tooltipClassName} 
              ${isMobile ? 'w-72 max-w-sm' : getWidthClass()}
              ${isMobile ? 'animate-fadeIn' : ''}
            `}>
              {tooltip}

              {isMobile && (
                <button
                  onClick={hideTooltip}
                  className="mt-3 w-full px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Got it!
                </button>
              )}
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  )
}

export default MobileTooltip