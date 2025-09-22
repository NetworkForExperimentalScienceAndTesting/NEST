import React from 'react'

export default function StatusPill() {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="relative inline-block w-2 h-2 rounded-full bg-live animate-pulse"></span>
      <span>LIVE</span>
    </div>
  )
}
