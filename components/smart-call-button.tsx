"use client"

import { useState } from "react"

interface SmartCallButtonProps {
  phoneNumber?: string
  className?: string
  children: React.ReactNode
}

export function SmartCallButton({
  phoneNumber = "+917418502019",
  className = "",
  children,
}: SmartCallButtonProps) {
  const [showNumber, setShowNumber] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()

    const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent)

    if (isMobile) {
      window.location.href = `tel:${phoneNumber}`
    } else {
      setShowNumber(true)
      // Auto-hide after 5 seconds
      setTimeout(() => setShowNumber(false), 5000)
    }
  }

  const formattedNumber = phoneNumber.replace(/(\+91)(\d{5})(\d{5})/, "$1 $2 $3")

  return (
    <span className="relative inline-flex">
      <a href={`tel:${phoneNumber}`} onClick={handleClick} className={className}>
        {children}
      </a>
      {showNumber && (
        <span className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black shadow-xl animate-in fade-in zoom-in-95 z-50">
          📞 {formattedNumber}
        </span>
      )}
    </span>
  )
}
