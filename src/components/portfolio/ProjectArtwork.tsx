// Original decorative artwork, not screenshots or claims about implementation.
export default function ProjectArtwork({ variant }: { variant: string }) {
  return <div className={'project-art project-art-' + variant} aria-hidden="true">
    <svg viewBox="0 0 560 280" fill="none" preserveAspectRatio="xMidYMid meet">
      <defs><pattern id={'grid-'+variant} width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" stroke="currentColor" strokeOpacity=".12"/></pattern></defs>
      <rect width="560" height="280" fill={'url(#grid-'+variant+')'}/>
      {variant === '01' ? <>
        <g stroke="currentColor" opacity=".3">{Array.from({length:7},(_,i)=><path key={i} d={`M${i*86-30} 0L${i*86+110} 280`}/>)}<path d="M0 70L560 220M0 200L560 40"/></g>
        <circle cx="310" cy="145" r="94" stroke="currentColor" strokeDasharray="4 8" opacity=".55"/>
        <path d="M70 215L155 85L240 175L310 145L398 65L490 185" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
        {[[70,215],[155,85],[240,175],[310,145],[398,65],[490,185]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="12" stroke="currentColor"/><circle cx={x} cy={y} r="4" fill="currentColor"/></g>)}
      </> : variant === '02' ? <>
        {Array.from({length:6},(_,i)=><rect key={i} x={92+i*27} y={38+i*14} width="245" height="135" rx="15" stroke="currentColor" opacity={.18+i*.12}/>)}
        <path d="M140 102H235M140 119H200M275 181H395M275 198H350" stroke="currentColor" strokeWidth="2" opacity=".65"/>
        <path d="M170 195L170 160L194 184L182 184Z M411 92L411 57L435 81L423 81Z" fill="currentColor"/>
      </> : <>
        {[0,1,2].map(i=><g key={i} transform={`translate(${i*160+70} 0)`}><ellipse cx="50" cy="90" rx="50" ry="18" stroke="currentColor"/><path d="M0 90V164C0 188 100 188 100 164V90M0 125C0 149 100 149 100 125" stroke="currentColor" opacity=".8"/></g>)}
        <path d="M170 137H230M330 137H390" stroke="currentColor" strokeDasharray="3 5"/><path d="M220 128L230 137L220 146M380 128L390 137L380 146" stroke="currentColor"/>
        <path d="M280 32L284 46L298 50L284 54L280 68L276 54L262 50L276 46Z" fill="currentColor"/>
      </>}
      <text x="16" y="263" fill="currentColor" opacity=".7" fontSize="10" fontFamily="monospace">FIG / {variant}</text>
    </svg>
  </div>;
}
