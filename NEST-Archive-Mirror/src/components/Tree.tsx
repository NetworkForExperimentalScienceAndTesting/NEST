import React, { useMemo, useState } from 'react'
import type { FileNode } from '../types'
import { logTelemetry } from '../lib/telemetry'

function Row({ node, depth, onOpenFile }: { node: FileNode, depth: number, onOpenFile: (p:string)=>void }) {
  const [open, setOpen] = useState(true)
  const isFolder = node.type === 'folder'
  const pad = { paddingLeft: `${depth*14}px` }

  const onClick = () => {
    if (isFolder) setOpen(o => !o)
    else {
      onOpenFile(node.path)
      logTelemetry({ ts: new Date().toISOString(), action: 'OPEN', file: node.path })
    }
  }

  return (
    <>
      <div className="text-xs cursor-pointer hover:bg-white/5 px-2 py-1" style={pad} onClick={onClick}>
        <span className="opacity-60">{isFolder ? (open ? '▾' : '▸') : '·'}</span>{' '}
        <span>{node.type === 'folder' ? '📁' : '📄'} {node.name}</span>
      </div>
      {isFolder && open && node.children?.map(ch => (
        <Row key={ch.path} node={ch} depth={depth+1} onOpenFile={onOpenFile} />
      ))}
    </>
  )
}

export default function Tree({ tree, onOpenFile }: { tree: FileNode, onOpenFile: (p:string)=>void }) {
  return (
    <div>
      {tree.children?.map(ch => (
        <Row key={ch.path} node={ch} depth={0} onOpenFile={onOpenFile} />
      ))}
    </div>
  )
}
