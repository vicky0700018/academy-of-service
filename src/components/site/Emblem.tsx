import { useSite } from "@/lib/site-store";

const leaves = [0, 1, 2, 3, 4, 5].map((i) => {
  const a = ((112 + i * 17) * Math.PI) / 180;
  return { x: 32 + 29 * Math.cos(a), y: 30 + 29 * Math.sin(a), r: 112 + i * 17 + 55 };
});

/** Generic shield, book and laurel mark. Deliberately not based on any official insignia. */
export function EmblemMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Academy emblem">
      <g className="fill-gold">
        {leaves.map((l, i) => (
          <g key={i}>
            <ellipse cx={l.x.toFixed(2)} cy={l.y.toFixed(2)} rx="4.2" ry="1.7" transform={`rotate(${l.r} ${l.x.toFixed(2)} ${l.y.toFixed(2)})`} />
            <ellipse cx={(64 - l.x).toFixed(2)} cy={l.y.toFixed(2)} rx="4.2" ry="1.7" transform={`rotate(${-l.r} ${(64 - l.x).toFixed(2)} ${l.y.toFixed(2)})`} />
          </g>
        ))}
      </g>
      <path d="M32 7l16 5.500v15.500c0 12-7 20.5-16 25.5-9-5-16-13.5-16-25.500V12.500z" className="fill-navy stroke-gold" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 24c-3.5-2.6-7.8-2.6-10.5-1.700v13.500c2.7-.9 7-.9 10.5 1.7 3.5-2.6 7.8-2.6 10.5-1.700V22.300c-2.7-.9-7-.9-10.5 1.700zm0 0v13.5" fill="none" className="stroke-gold" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="m32 13 1.2 2.5 2.7.3-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.3z" className="fill-gold" />
    </svg>
  );
}

/** The academy logo: the uploaded logo from admin, or the generic emblem. */
export function Emblem({ className = "h-12 w-12" }: { className?: string }) {
  const { settings } = useSite();
  if (settings.logoUrl) {
    return <img src={settings.logoUrl} alt={`${settings.name} logo`} className={`${className} object-contain`} />;
  }
  return <EmblemMark className={className} />;
}
