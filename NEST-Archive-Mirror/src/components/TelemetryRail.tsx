import React, { useEffect, useState } from 'react'
import { getTelemetry, onTelemetry } from '../lib/telemetry'

export default function TelemetryRail() {
  const [events, setEvents] = useState(getTelemetry())

  useEffect(() => {
    const off = onTelemetry(e => setEvents(getTelemetry()))
    return () => off()
  }, [])

  return (
    <div className="p-3 text-xs">
      <div className="flex items-center justify-between mb-2">
        <div className="uppercase tracking-widest text-[10px] opacity-60">Telemetry / Audit</div>
      </div>
      <div className="space-y-1">
        {events.map((e, i) => (
          <div key={i} className="border border-white/10 p-2 bg-black/30">
            <div className="opacity-60">{e.ts}</div>
            <div><b>{e.action}</b> {e.file} {e.line ? `@${e.line}` : ''}</div>
            {e.checksum && <div className="opacity-60">checksum {e.checksum}</div>}
          </div>
        ))}
        {events.length === 0 && (
          <div className="opacity-50">No events yet.</div>
        )}
      </div>
    </div>
  )
}
