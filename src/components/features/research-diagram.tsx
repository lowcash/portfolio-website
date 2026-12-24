/** Schematic of the research method (train, validation, locked holdout). Not an app screen: the lab has no UI. */
export function ResearchDiagram() {
  return (
    <svg viewBox='0 0 400 240' preserveAspectRatio='xMidYMid slice' aria-hidden='true'>
      <path
        d='M36 87.2L40 80.7L44 80.2L48 75.4L52 69.6L56 70.5L60 80.6L64 87.4L68 92.7L72 87.6L76 88.8L80 85.2L84 80.1L88 74.4L92 71.4L96 81.6L100 88.7L104 94.6L108 99.7L112 93.3L116 89.7L120 92.3L124 96.4L128 102.3L132 107.9L136 98.5L140 99.7L144 101.8L148 100.8L152 93.9L156 93.2L160 85.7L164 94.2L168 100.6L172 100.4L176 95.8L180 102.7L184 102.7L188 108.3L192 112.6L196 110.3L200 106.5L204 106.6L208 103.6L212 96.1L216 92.1L220 97.7L224 88.8L228 81.0L232 84.6L236 81.6L240 83.4L244 83.9L248 82.1L252 92.2L256 86.7L260 85.8L264 81.2L268 84.9L272 81.7L276 80.3'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
      />
      <g fill='none' stroke='currentColor' strokeWidth='1.5'>
        <rect x='36' y='150' width='156' height='22' fill='currentColor' />
        <rect x='196' y='150' width='80' height='22' fill='currentColor' opacity='.5' />
        <rect x='280.75' y='40' width='82.5' height='131.25' strokeDasharray='5 4' />
      </g>
      <text x='36' y='198'>
        train
      </text>
      <text x='196' y='198'>
        validation
      </text>
      <text x='280' y='198'>
        holdout
      </text>
      <text x='322' y='111' textAnchor='middle'>
        locked
      </text>
    </svg>
  )
}
