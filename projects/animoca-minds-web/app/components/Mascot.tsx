"use client";

/**
 * Pixel-art mascot — dark sphere body, square eyes, chunky arms, boots.
 * Matches the Animoca Minds character reference.
 */
export default function Mascot({ size = 320 }: { size?: number }) {
  const px = size / 20; // 1 "pixel" unit

  const sq = (x: number, y: number, w: number, h: number, color: string, opacity = 1, rx = 0) => (
    <rect
      key={`${x}-${y}-${color}`}
      x={x * px} y={y * px}
      width={w * px} height={h * px}
      fill={color} opacity={opacity}
      rx={rx * px}
    />
  );

  return (
    <svg
      width={size} height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Animoca Minds mascot character"
      role="img"
      style={{
        imageRendering: "pixelated",
        filter: "drop-shadow(0 0 40px rgba(30,48,112,0.6)) drop-shadow(0 0 80px rgba(240,112,32,0.15))",
      }}
    >
      {/* ── Body (large dark circle) ── */}
      <circle cx={size / 2} cy={size * 0.42} r={size * 0.26} fill="#1A1A1A" />
      {/* Body highlight */}
      <ellipse cx={size * 0.42} cy={size * 0.3} rx={size * 0.07} ry={size * 0.05} fill="rgba(255,255,255,0.18)" />
      <ellipse cx={size * 0.41} cy={size * 0.285} rx={size * 0.03} ry={size * 0.025} fill="rgba(255,255,255,0.35)" />

      {/* Pixel outline (chunky border) */}
      <circle cx={size / 2} cy={size * 0.42} r={size * 0.27} fill="none" stroke="#333" strokeWidth={px * 1.5} />

      {/* ── Eyes ── */}
      {/* Left eye */}
      {sq(6.5, 7.5, 2, 2.2, "#ffffff")}
      {sq(6.8, 7.7, 1.2, 1.5, "#111")}
      {/* Right eye */}
      {sq(11.5, 7.5, 2, 2.2, "#ffffff")}
      {sq(11.8, 7.7, 1.2, 1.5, "#111")}

      {/* ── Pixel noise / texture on body ── */}
      {[
        [5, 10, 0.06], [15, 9, 0.05], [8, 12, 0.04], [13, 11, 0.06], [6, 8, 0.04],
      ].map(([x, y, o]) => sq(x as number, y as number, 1, 1, "#fff", o as number))}

      {/* ── Left arm (raised, holding something) ── */}
      {/* Upper arm */}
      <rect x={px * 1.5} y={px * 6} width={px * 4} height={px * 2} rx={px} fill="#222" stroke="#444" strokeWidth={px * 0.4} />
      {/* Forearm angled */}
      <rect x={px * 0.5} y={px * 3.5} width={px * 2} height={px * 3.5} rx={px * 0.5} fill="#222" stroke="#444" strokeWidth={px * 0.4}
        transform={`rotate(-30 ${px * 1.5} ${px * 5})`} />
      {/* Fist */}
      <rect x={px * 0} y={px * 1.5} width={px * 2.5} height={px * 2.5} rx={px * 0.5} fill="#1A1A1A" stroke="#555" strokeWidth={px * 0.5} />

      {/* ── Right arm (outstretched right) ── */}
      <rect x={px * 14.5} y={px * 6.5} width={px * 4} height={px * 2} rx={px} fill="#222" stroke="#444" strokeWidth={px * 0.4} />
      <rect x={px * 17.5} y={px * 6} width={px * 2} height={px * 3} rx={px * 0.5} fill="#222" stroke="#444" strokeWidth={px * 0.4} />
      {/* Right hand / fingers */}
      <rect x={px * 18.5} y={px * 5} width={px * 1.2} height={px * 2} rx={px * 0.4} fill="#1A1A1A" stroke="#555" strokeWidth={px * 0.4} />
      <rect x={px * 18.5} y={px * 7.5} width={px * 1.5} height={px * 1.5} rx={px * 0.4} fill="#1A1A1A" stroke="#555" strokeWidth={px * 0.4} />

      {/* ── Legs / torso connector ── */}
      <rect x={px * 8.5} y={px * 14} width={px * 1.5} height={px * 3.5} rx={px * 0.3} fill="#2a2a2a" stroke="#444" strokeWidth={px * 0.3} />
      <rect x={px * 10} y={px * 14} width={px * 1.5} height={px * 3.5} rx={px * 0.3} fill="#2a2a2a" stroke="#444" strokeWidth={px * 0.3} />

      {/* ── Left boot ── */}
      <rect x={px * 6} y={px * 16.5} width={px * 4} height={px * 2.5} rx={px * 0.5} fill="#1A1A1A" stroke="#555" strokeWidth={px * 0.5} />
      <rect x={px * 5.2} y={px * 17.5} width={px * 5} height={px * 2} rx={px * 0.5} fill="#111" stroke="#444" strokeWidth={px * 0.4} />
      {/* Boot highlight */}
      <ellipse cx={px * 7.5} cy={px * 18} rx={px * 1.2} ry={px * 0.5} fill="rgba(255,255,255,0.12)" />

      {/* ── Right boot ── */}
      <rect x={px * 10} y={px * 16.5} width={px * 4} height={px * 2.5} rx={px * 0.5} fill="#1A1A1A" stroke="#555" strokeWidth={px * 0.5} />
      <rect x={px * 9.8} y={px * 17.5} width={px * 5} height={px * 2} rx={px * 0.5} fill="#111" stroke="#444" strokeWidth={px * 0.4} />
      <ellipse cx={px * 12} cy={px * 18} rx={px * 1.2} ry={px * 0.5} fill="rgba(255,255,255,0.12)" />

      {/* ── Pixel art outline squares ── */}
      {/* Scattered pixel border bits for the chunky pixel-art look */}
      {[
        [3.5, 7, 0.8, 0.8], [3.5, 9.5, 0.8, 0.8],
        [15.5, 7, 0.8, 0.8], [16, 9, 0.8, 0.8],
        [9, 3.5, 0.8, 0.8], [11, 3.5, 0.8, 0.8],
        [8, 15.5, 0.8, 0.8], [12, 15.5, 0.8, 0.8],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x * px} y={y * px} width={w * px} height={h * px} fill="#333" opacity={0.7} />
      ))}

      {/* ── Orange accent glow dot (status light) ── */}
      <circle cx={px * 13.5} cy={px * 5.5} r={px * 0.6} fill="#F07020" />
      <circle cx={px * 13.5} cy={px * 5.5} r={px * 1.2} fill="#F07020" opacity={0.25} />
    </svg>
  );
}
