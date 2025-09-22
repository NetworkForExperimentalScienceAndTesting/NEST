import React, { useEffect, useState } from 'react'
import StatusPill from './StatusPill'
import TimeToggle from './TimeToggle'
import { makeLink } from '../lib/deepLink'

export default function TopBar({ currentPath, onTogglePalette }: { currentPath: string, onTogglePalette: () => void }) {
  const [copied, setCopied] = useState(false)
  const [line, setLine] = useState<number|''>('')

  const copy = async () => {
    const link = makeLink(currentPath, typeof line === 'number' ? line : undefined)
    await navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 1000)
  }

  return (
    <header className="row-start-1 col-span-3 flex items-center justify-between px-3 py-2 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="flex items-center gap-4">
        <div className="font-mono tracking-widest text-sm">NEST — Network for Experimental Science &amp; Testing</div>
        <span className="text-xs opacity-60">LIVE archive mirror beneath Umbrella Chemical Plant (Arklay)</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          title="REDACTED"
          className="px-3 py-1 shadow-insetthin border border-white/10 bg-neutral-900 hover:bg-neutral-800 transition-colors"
        >█ REDACTED █</button>
        <StatusPill />
        <TimeToggle />
        <div className="flex items-center gap-1">
          <input
            value={line}
            onChange={e => setLine(e.target.value ? Number(e.target.value) : '')}
            placeholder="line"
            className="w-16 bg-neutral-900 border border-white/10 px-2 py-1 text-xs outline-none"
          />
          <button onClick={copy} className="px-2 py-1 text-xs bg-neutral-900 border border-white/10 hover:bg-neutral-800">
            {copied ? 'Copied' : 'Copy Deep Link'}
          </button>
          <button onClick={onTogglePalette} className="px-2 py-1 text-xs bg-neutral-900 border border-white/10 hover:bg-neutral-800">/ Palette</button>
        </div>
      </div>
    </header>
  )
}
