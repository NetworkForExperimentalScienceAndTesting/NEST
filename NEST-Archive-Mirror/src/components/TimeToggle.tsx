import React, { useEffect, useState } from 'react'
import type { TimeMode } from '../types'
import { formatNow } from '../lib/time'

export default function TimeToggle() {
  const [mode, setMode] = useState<TimeMode>('Australia/Melbourne')
  const [now, setNow] = useState<string>('')

  useEffect(() => {
    setNow(formatNow(mode))
    const t = setInterval(() => setNow(formatNow(mode)), 1000)
    return () => clearInterval(t)
  }, [mode])

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="opacity-70">{now}</span>
      <button
        onClick={() => setMode(m => m === 'UTC' ? 'Australia/Melbourne' : 'UTC')}
        className="px-2 py-1 bg-neutral-900 border border-white/10 hover:bg-neutral-800"
      >
        {mode}
      </button>
    </div>
  )
}
