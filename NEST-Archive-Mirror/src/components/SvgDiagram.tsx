import React from 'react'

export default function SvgDiagram({ kind }: { kind: 'lower_transit_concourse'|'incubation_wing_b2'|'sterilization_corridor_2f' }) {
  if (kind === 'lower_transit_concourse') {
    return (
      <svg viewBox="0 0 800 420" width="100%" height="auto">
        <rect x="0" y="0" width="800" height="420" fill="#0B0C0D" stroke="#E7E7E7" strokeWidth="1"/>
        <g stroke="#E7E7E7" fill="none" strokeWidth="2">
          <rect x="40" y="60" width="720" height="300"/>
          <rect x="80" y="120" width="640" height="60"/>
          <rect x="80" y="220" width="640" height="60"/>
          <text x="90" y="110" fill="#E7E7E7" fontSize="14">PRIVATE SUBWAY</text>
          <text x="90" y="210" fill="#E7E7E7" fontSize="14">CABLE CAR BAY</text>
          <text x="540" y="40" fill="#E7E7E7" fontSize="14">ELEVATOR SHELTER</text>
          <line x1="560" y1="40" x2="560" y2="60" />
        </g>
        <text x="620" y="380" fill="#A31217" fontSize="12">YOU ARE OBSERVED</text>
      </svg>
    )
  }
  if (kind === 'incubation_wing_b2') {
    return (
      <svg viewBox="0 0 800 420" width="100%" height="auto">
        <rect x="0" y="0" width="800" height="420" fill="#0B0C0D" stroke="#E7E7E7" strokeWidth="1"/>
        <g stroke="#E7E7E7" fill="none" strokeWidth="2">
          <rect x="60" y="80" width="680" height="260"/>
          {[0,1,2,3,4,5].map(i => (
            <rect key={i} x={80 + i*110} y={120} width="90" height="160"/>
          ))}
          <text x="70" y="70" fill="#E7E7E7" fontSize="14">COOLING MANIFOLD</text>
          <text x="560" y="70" fill="#E7E7E7" fontSize="14">NEGATIVE PRESSURE →</text>
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 800 420" width="100%" height="auto">
      <rect x="0" y="0" width="800" height="420" fill="#0B0C0D" stroke="#E7E7E7" strokeWidth="1"/>
      <g stroke="#E7E7E7" fill="none" strokeWidth="2">
        <rect x="80" y="100" width="640" height="220"/>
        <line x1="120" y1="100" x2="120" y2="320"/>
        <line x1="680" y1="100" x2="680" y2="320"/>
        <text x="90" y="90" fill="#E7E7E7" fontSize="14">AIR CURTAINS</text>
        <text x="520" y="90" fill="#E7E7E7" fontSize="14">GLASS OBSERVATION</text>
      </g>
      <text x="560" y="380" fill="#E7E7E7" fontSize="12">STERILE ↔ STARE</text>
    </svg>
  )
}
