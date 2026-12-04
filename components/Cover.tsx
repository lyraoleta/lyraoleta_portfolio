// Abstract, decorative cover art for each work card. Not a reproduction of the actual samples.
export default function Cover({ variant }: { variant: number }) {
  return (
    <svg viewBox="0 0 400 280" className="h-full w-full max-w-md" fill="none">
      {variant === 0 && (
        <>
          <path d="M30 170C90 60 150 60 200 140s110 90 170-30" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />
          {[[30, 170, 20], [125, 83, 30], [250, 183, 26], [370, 110, 22]].map(([x, y, r], i) => (
            <g key={x}><circle cx={x} cy={y} r={r} fill={i % 2 ? "#ffb800" : "#f5f4f0"} /><circle cx={x} cy={y} r={r + 12} stroke="#fff" strokeOpacity=".3" /></g>
          ))}
        </>
      )}
      {variant === 1 && (
        <>
          <rect x="90" y="40" width="150" height="200" rx="30" transform="rotate(-11 165 140)" fill="#1d4ed8" fillOpacity=".85" />
          <rect x="165" y="35" width="150" height="205" rx="30" transform="rotate(8 240 138)" fill="#f5f4f0" />
          <circle cx="245" cy="105" r="42" fill="#ffb800" />
          <path d="M195 175q45-20 90 12M190 200q35-12 70 8" stroke="#111317" strokeWidth="9" strokeLinecap="round" />
        </>
      )}
      {variant === 2 && (
        <>
          {[0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => (
            <circle key={`${row}${col}`} cx={110 + col * 90} cy={55 + row * 85} r={(row + col) % 2 ? 32 : 39} fill={["#1d4ed8", "#ffb800", "#f5f4f0"][(row * 2 + col) % 3]} fillOpacity=".92" />
          )))}
          <path d="M60 220C150 130 250 260 350 70" stroke="#f5f4f0" strokeOpacity=".5" strokeWidth="2" />
        </>
      )}
      {variant === 3 && (
        <>
          <path d="M85 165c-15-70 45-125 100-100s55 100 0 125-90 30-100-25Z" fill="#1d4ed8" />
          <circle cx="240" cy="120" r="72" fill="#ffb800" fillOpacity=".9" />
          <path d="M250 200c20-80 100-85 95-25s-70 75-95 25Z" fill="#111317" fillOpacity=".92" />
          {["#1d4ed8", "#ffb800", "#f5f4f0", "#111317"].map((c, i) => <circle key={c} cx={140 + i * 40} cy="250" r="15" fill={c} stroke="#111317" strokeOpacity=".25" />)}
        </>
      )}
    </svg>
  );
}
