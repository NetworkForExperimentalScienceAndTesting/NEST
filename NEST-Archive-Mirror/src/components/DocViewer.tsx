import React, { useEffect, useMemo, useRef } from 'react'
import type { FileNode } from '../types'
import { logTelemetry } from '../lib/telemetry'
import SvgDiagram from './SvgDiagram'

export default function DocViewer({ file, redact, focusLine }: { file?: FileNode, redact: boolean, focusLine?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!file) return
    logTelemetry({ ts: new Date().toISOString(), action: 'VIEW', file: file.path })
  }, [file?.path])

  useEffect(() => {
    if (!file || !focusLine || !ref.current) return
    const el = ref.current.querySelector(`[data-line='${focusLine}']`) as HTMLElement | null
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('bg-white/10')
      setTimeout(() => el.classList.remove('bg-white/10'), 1200)
    }
  }, [file?.path, focusLine])

  if (!file) return <div className="p-6 text-sm opacity-60">Open a file from the left tree.</div>

  const isSvg = file.generatedSvg !== undefined

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto border border-white/10 shadow-insetthin">
        <div className="px-6 py-4 border-b border-white/10 text-xs flex items-center justify-between">
          <div><span className="opacity-60">Path:</span> {file.path}</div>
          {file.hash && <div className="opacity-60">hash:{file.hash}</div>}
        </div>
        <div className="p-6 font-mono text-[13px] leading-relaxed" ref={ref}>
          {isSvg ? (
            <SvgDiagram kind={file.generatedSvg!} />
          ) : (
            <pre className={`whitespace-pre-wrap ${redact ? 'redacted' : ''}`}>
              {file.content?.split('\n').map((ln, i) => (
                <div key={i} data-line={i+1} className="flex gap-4">
                  <span className="w-10 opacity-40 select-none text-right">{i+1}</span>
                  <span className="flex-1">{ln}</span>
                </div>
              ))}
            </pre>
          )}
        </div>
      </div>
    </div>
  )
}
