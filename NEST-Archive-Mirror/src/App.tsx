import React, { useEffect, useMemo, useState } from 'react'
import TopBar from './components/TopBar'
import Tree from './components/Tree'
import DocViewer from './components/DocViewer'
import TelemetryRail from './components/TelemetryRail'
import CommandPalette from './components/CommandPalette'
import rootTree from './data/files'
import { parseLink } from './lib/deepLink'
import { findFile } from './lib/search'

export default function App() {
  const [tree, setTree] = useState(rootTree)
  const [currentPath, setCurrentPath] = useState<string>('')
  const [lineFocus, setLineFocus] = useState<number|undefined>(undefined)
  const [redact, setRedact] = useState<boolean>(false)
  const [showPalette, setShowPalette] = useState<boolean>(false)

  useEffect(() => {
    const { file, line } = parseLink()
    if (file) {
      setCurrentPath(file)
      setLineFocus(line)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/') {
        e.preventDefault()
        setShowPalette(true)
      } else if (e.key.toLowerCase() === 'r') {
        setRedact(v => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const currentFile = useMemo(() => {
    return findFile(tree, currentPath)
  }, [tree, currentPath])

  return (
    <div className="h-screen grid grid-cols-[320px_minmax(0,1fr)_360px] grid-rows-[auto_1fr] bg-bg text-text scanline">
      <TopBar currentPath={currentPath} onTogglePalette={() => setShowPalette(true)} />
      <aside className="row-start-2 col-start-1 border-r border-white/10 overflow-auto">
        <Tree tree={tree} onOpenFile={(p) => { setCurrentPath(p); setLineFocus(undefined); }} />
      </aside>
      <main className="row-start-2 col-start-2 overflow-auto">
        <DocViewer file={currentFile} redact={redact} focusLine={lineFocus} />
      </main>
      <aside className="row-start-2 col-start-3 border-l border-white/10 overflow-auto">
        <TelemetryRail />
      </aside>

      {showPalette && (
        <CommandPalette
          tree={tree}
          onClose={() => setShowPalette(false)}
          onOpenFile={(p, line) => { setCurrentPath(p); setLineFocus(line); }}
          onToggleRedact={() => setRedact(v => !v)}
        />
      )}
    </div>
  )
}
