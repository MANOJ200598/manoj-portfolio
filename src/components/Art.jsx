const I = {
  chip: 'M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  wave: 'M3 12h3l3-7 6 14 3-7h3',
  board: 'M4 4h16v16H4zM8 8h.01M16 16h.01M8 8v4l4 4h4',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14',
  cloud: 'M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z',
}
export const Icon = ({ name }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={I[name]} /></svg>
)

export const GitHubIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="brand"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.77-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.83-2.15-.09-.2-.36-1.02.07-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0z" /></svg>
)
export const LinkedInIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="brand"><path d="M2 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H2zm2.9 12H3V6.2h1.9V13zM3.95 5.3a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zM13 13h-1.9V9.7c0-.8 0-1.8-1.1-1.8s-1.27.86-1.27 1.74V13H6.84V6.2h1.82v.93h.03c.25-.48.87-.99 1.8-.99 1.93 0 2.5 1.27 2.5 2.92V13z" /></svg>
)

export function Circuit() {
  const paths = ['M0 80h180l40 40h120', 'M600 140H470l-50 50v90', 'M40 600V470l60-60h70', 'M600 500H480l-30-30H360', 'M250 0v60l40 40h90']
  return (
    <svg className="circuit" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((d) => <g key={d}><path d={d} /><path d={d} className="pulse" pathLength="100" /></g>)}
      {[[340, 120], [420, 280], [170, 410], [360, 470], [380, 100]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}
    </svg>
  )
}

export function Diagram({ kind }) {
  const box = (x, y, w, label) => <g><rect x={x} y={y} width={w} height="54" rx="8" /><text x={x + w / 2} y={y + 32}>{label}</text></g>
  return (
    <figure className="diagram">
      <svg viewBox="0 0 480 300" role="img" aria-label={{ bms: 'Battery pack, BMS and small vehicle block diagram', bridge: 'H-bridge motor driver block diagram', maze: 'Robot path through a maze' }[kind]}>
        {kind === 'bms' && <>
          {box(20, 123, 120, 'Battery pack')}{box(180, 123, 120, 'BMS')}{box(340, 123, 120, 'Small EV')}
          <path className="trace" d="M140 150h40M300 150h40" />
        </>}
        {kind === 'bridge' && <>
          <path className="trace" d="M130 40h220M130 260h220M130 40v220M350 40v220M130 150h75M275 150h75" />
          {[[95, 62], [315, 62], [95, 194], [315, 194]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width="70" height="44" rx="6" /><text x={x + 35} y={y + 27}>Q{i + 1}</text></g>)}
          <circle cx="240" cy="150" r="35" /><text x="240" y="156">M</text><text x="240" y="30">V+</text><text x="240" y="284">GND</text>
        </>}
        {kind === 'maze' && <>
          <path d="M60 40h360v220H60zM120 40v110M120 210v50M180 100h120M180 100v100M240 160v100M300 100v100h60M360 40v100" />
          <path className="trace" d="M90 230V70M90 70h0M90 180h60V70h180v90h60v70" />
          <circle cx="390" cy="230" r="9" />
        </>}
      </svg>
      <figcaption>Illustration, not a photo of hardware</figcaption>
    </figure>
  )
}
