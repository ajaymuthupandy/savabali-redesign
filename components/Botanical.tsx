import { type CSSProperties, type ReactNode, useId } from "react";

/*
 * Botanical ornaments drawn in code: the frangipani (Bali's temple flower),
 * palm fronds and tropical leaves. All decorative, so hidden from assistive tech.
 */

type SvgProps = { className?: string; style?: CSSProperties };

/* ------------------------------------------------------------------ */
/* Frangipani: five twisted petals with a golden heart                */
/* ------------------------------------------------------------------ */

const PETAL = "M0 -4 C -10 -10 -23 -29 -15 -42 C -8 -52 8 -51 12 -41 C 16 -31 9 -14 0 -4 Z";
const VEIN = "M0 -7 C 0 -19 1 -29 3 -40";

export function Frangipani({ className = "", style, variant = "solid" }: SvgProps & { variant?: "solid" | "line" }) {
  const line = variant === "line";
  // Unique per instance: a shared id breaks when the first flower on the page is display:none
  const gradient = `frangipani-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={style} aria-hidden focusable="false">
      {!line && (
        <defs>
          <radialGradient id={gradient} cx="0" cy="0" r="46" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f0b84a" />
            <stop offset="0.32" stopColor="#f7d98c" />
            <stop offset="0.62" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#ffffff" />
          </radialGradient>
        </defs>
      )}
      <g
        fill={line ? "none" : `url(#${gradient})`}
        stroke={line ? "currentColor" : "rgb(160 125 69 / 0.35)"}
        strokeWidth={line ? 1.4 : 0.8}
        strokeLinejoin="round"
      >
        {[0, 72, 144, 216, 288].map((r) => (
          <g key={r} transform={`rotate(${r})`}>
            <path d={PETAL} />
            <path d={VEIN} fill="none" strokeWidth={line ? 0.9 : 0.6} opacity={line ? 0.7 : 0.5} />
          </g>
        ))}
      </g>
      <circle r={line ? 3 : 3.5} fill={line ? "currentColor" : "#e9a93a"} opacity={line ? 0.6 : 0.85} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Palm frond: leaflets generated along a curved stem                 */
/* ------------------------------------------------------------------ */

function frondPaths() {
  // Stem: quadratic curve from the base (bottom) to the tip (top)
  const p0 = [40, 300];
  const p1 = [10, 150];
  const p2 = [120, 10];
  const at = (t: number) => {
    const u = 1 - t;
    return [
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ];
  };
  const tangent = (t: number) => {
    const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    return Math.atan2(dy, dx);
  };

  const leaflets: string[] = [];
  const count = 15;
  for (let i = 0; i < count; i++) {
    const t = 0.12 + (i / (count - 1)) * 0.84;
    const [x, y] = at(t);
    const a = tangent(t);
    const len = 22 + 78 * Math.pow(Math.sin(Math.PI * Math.min(t * 1.05, 1)), 0.8) * (1 - t * 0.35);
    for (const side of [-1, 1]) {
      const ang = a + side * 0.95; // leaflets sweep forward toward the tip
      const ex = x + Math.cos(ang) * len;
      const ey = y + Math.sin(ang) * len;
      // Narrow leaf: two quadratic curves bowing on either side of the midrib
      const mx = (x + ex) / 2;
      const my = (y + ey) / 2;
      const w = len * 0.13;
      const nx = -Math.sin(ang) * w;
      const ny = Math.cos(ang) * w;
      const droop = side * len * 0.08;
      leaflets.push(
        `M${x.toFixed(1)} ${y.toFixed(1)} Q${(mx + nx + droop).toFixed(1)} ${(my + ny).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q${(mx - nx + droop).toFixed(1)} ${(my - ny).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Z`,
      );
    }
  }
  const stem = `M${p0.join(" ")} Q${p1.join(" ")} ${p2.join(" ")}`;
  return { stem, leaflets };
}

const FROND = frondPaths();

export function Frond({ className = "", style }: SvgProps) {
  return (
    <svg viewBox="-80 -40 300 360" className={className} style={style} aria-hidden focusable="false">
      <g fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round">
        {FROND.leaflets.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <path d={FROND.stem} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Tropical leaf: broad leaf with veins                               */
/* ------------------------------------------------------------------ */

export function Leaf({ className = "", style }: SvgProps) {
  const veins = [40, 62, 84, 106, 128, 150];
  return (
    <svg viewBox="0 0 100 200" className={className} style={style} aria-hidden focusable="false">
      <g stroke="currentColor" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M50 196 C 12 156 2 96 20 50 C 30 26 42 12 50 3 C 58 12 70 26 80 50 C 98 96 88 156 50 196 Z"
          fill="currentColor"
          fillOpacity={0.12}
        />
        <path d="M50 196 L50 8" fill="none" />
        {veins.map((y) => (
          <g key={y} fill="none">
            <path d={`M50 ${y + 14} Q 36 ${y + 4} ${22 + (y > 120 ? 4 : 0)} ${y - 4}`} />
            <path d={`M50 ${y + 14} Q 64 ${y + 4} ${78 - (y > 120 ? 4 : 0)} ${y - 4}`} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Ornament: hairline · flower · hairline                             */
/* ------------------------------------------------------------------ */

export function Ornament({ className = "", invert }: { className?: string; invert?: boolean }) {
  const rule = invert ? "bg-white/30" : "bg-gold/40";
  return (
    <span className={`flex items-center gap-3 ${className}`} aria-hidden>
      <span className={`h-px w-10 ${rule}`} />
      <Frangipani className="sway size-6" />
      <span className={`h-px w-10 ${rule}`} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Deco: garden ornaments tucked into a section's corners             */
/* ------------------------------------------------------------------ */

export type DecoSide = "left" | "right" | "both";

export function Deco({ side, invert }: { side: DecoSide; invert?: boolean }) {
  const tone = invert ? "text-white/[0.07]" : "text-leaf/30";
  return (
    // Desktop only: on phones the corner ornaments sit behind text and crowd the layout
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block">
      {(side === "left" || side === "both") && (
        <>
          <Frond className={`absolute -top-10 -left-24 w-56 -rotate-[28deg] md:w-72 ${tone}`} />
          <Frangipani className="sway absolute top-10 left-6 hidden w-14 opacity-90 xl:block" />
        </>
      )}
      {(side === "right" || side === "both") && (
        <>
          <Leaf className={`absolute -right-10 -bottom-12 w-36 rotate-[32deg] md:w-44 ${tone}`} />
          <Frond className={`absolute -right-28 bottom-24 hidden w-64 rotate-[150deg] lg:block ${tone}`} />
          <Frangipani className="sway absolute right-8 bottom-10 hidden w-12 opacity-90 xl:block" style={{ animationDelay: "-3s" }} />
        </>
      )}
    </div>
  );
}
