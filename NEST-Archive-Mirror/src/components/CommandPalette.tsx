import React, { useEffect, useMemo, useState } from 'react'
import type { FileNode } from '../types'
import { flatten, findFile, search } from '../lib/search'
import { logTelemetry } from '../lib/telemetry'
import { exportText } from '../lib/exportFile'

export default function CommandPalette({
  tree, onClose, onOpenFile, onToggleRedact
}: {
  tree: FileNode,
  onClose: () => void,
  onOpenFile: (path:string, line?:number) => void,
  onToggleRedact: () => void
}) {
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState<'open'|'search'|'export'|'redact'|'breach'|'ethics'>('open')
  const [line, setLine] = useState<number|''>('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const files = useMemo(() => flatten(tree).filter(n => n.type === 'file'), [tree])
  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return files.filter(f => f.path.toLowerCase().includes(q) || (f.content||'').toLowerCase().includes(q)).slice(0, 20)
  }, [files, query])

  const doAction = () => {
    if (mode === 'open') {
      const target = filtered[0] || files.find(f => f.path.endsWith(query))
      if (target) {
        onOpenFile(target.path, typeof line === 'number' ? line : undefined)
        logTelemetry({ ts: new Date().toISOString(), action: 'OPEN', file: target.path, line: typeof line === 'number' ? line : undefined })
      }
      onClose()
    } else if (mode === 'search') {
      const res = search(tree, query)
      if (res[0]) {
        onOpenFile(res[0].path, res[0].line)
        logTelemetry({ ts: new Date().toISOString(), action: 'SEARCH', file: res[0].path, line: res[0].line })
      }
      onClose()
    } else if (mode === 'export') {
      const target = filtered[0]
      if (target && target.content) {
        const fname = 'episode_' + Date.now() + '.txt'
        exportText(fname, target.content)
        logTelemetry({ ts: new Date().toISOString(), action: 'EXPORT', file: target.path })
      }
      onClose()
    } else if (mode === 'redact') {
      onToggleRedact()
      logTelemetry({ ts: new Date().toISOString(), action: 'REDACT_TOGGLE' })
      onClose()
    } else if (mode === 'breach') {
      alert('SIMULATED BREACH: Level-3 lock engaged. Glass darkens to mirror.')
      logTelemetry({ ts: new Date().toISOString(), action: 'SIM_BREACH' })
      onClose()
    } else if (mode === 'ethics') {
      alert('ETHICS FILTER: ON (locked). Non‑graphic. No targeting. Mass hostility → PA choir/FUD chorus.')
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-24 z-50">
      <div className="w-[720px] border border-white/15 bg-neutral-900 shadow-lg">
        <div className="p-2 flex gap-2 border-b border-white/10 text-xs">
          <select value={mode} onChange={e => setMode(e.target.value as any)} className="bg-neutral-800 border border-white/10 px-2">
            <option value="open">open</option>
            <option value="search">search</option>
            <option value="export">export</option>
            <option value="redact">toggle redactions</option>
            <option value="breach">simulate breach</option>
            <option value="ethics">view ethics</option>
          </select>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={mode==='search'?'search text…':'type filename or text…'}
            className="flex-1 bg-neutral-800 border border-white/10 px-2"
          />
          <input
            value={line}
            onChange={e => setLine(e.target.value ? Number(e.target.value) : '')}
            placeholder="line"
            className="w-20 bg-neutral-800 border border-white/10 px-2"
          />
          <button onClick={doAction} className="px-3 bg-neutral-800 border border-white/10 hover:bg-neutral-700">Enter</button>
          <button onClick={onClose} className="px-3 bg-neutral-800 border border-white/10 hover:bg-neutral-700">Esc</button>
        </div>
        <div className="max-h-80 overflow-auto p-2 text-xs">
          {filtered.map(f => (
            <div key={f.path} className="px-2 py-1 hover:bg-white/5">
              {f.path}
            </div>
          ))}
          {filtered.length===0 && <div className="opacity-60 px-2 py-4">No matches.</div>}
        </div>
      </div>
    </div>
  )
}
