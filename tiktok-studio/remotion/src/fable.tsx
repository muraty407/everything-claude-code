// „Fabel“-Stil (seit 24.11.2026): ruhige, flache Vektor-Animation, die genau zeigt, was gesagt wird.
// Eine Szene pro Satz, langsamer Kamerazoom, Ein-Wort-Untertitel. Erste Geschichte: die Ratten von Hanoi (1902).
import React from "react";
import { clamp, easeOut, rng } from "./lib";

const W = 1080, H = 1920;
export type Fab = { kind: string; label?: string };

const lerp = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
const ease = (k: number) => { const c = clamp(k); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };

// ---------- Bausteine ----------
const Night: React.FC<{ t: number; moon?: [number, number]; warm?: boolean }> = ({ t, moon = [820, 330], warm }) => {
  const r = rng(11);
  return (
    <g>
      <defs>
        <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={warm ? "#1a1420" : "#0a0f1f"} />
          <stop offset="0.6" stopColor={warm ? "#3a2a2e" : "#18233f"} />
          <stop offset="1" stopColor={warm ? "#5a3b2e" : "#243357"} />
        </linearGradient>
        <radialGradient id="fmoon"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#fsky)" />
      {Array.from({ length: 60 }, (_, i) => {
        const x = r() * W, y = r() * 1000, s = 1 + r() * 2.2;
        return <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.25 + 0.45 * Math.abs(Math.sin(t * (0.6 + r()) + i))} />;
      })}
      <circle cx={moon[0]} cy={moon[1]} r={210} fill="url(#fmoon)" />
      <circle cx={moon[0]} cy={moon[1]} r={78} fill="#f6f3e6" />
    </g>
  );
};

// Stadt: französische Villen + ein geschwungenes Dach, alles als Silhouette mit warmen Fenstern
const City: React.FC<{ y: number; t: number; dim?: number }> = ({ y, t, dim = 1 }) => (
  <g transform={`translate(0 ${y})`}>
    {[[40, 250, 300], [330, 210, 380], [540, 280, 330], [820, 240, 420]].map(([x, w, h], i) => (
      <g key={i}>
        <rect x={x} y={-h} width={w} height={h} fill="#101726" />
        <path d={`M${x - 14} ${-h} L${x + w / 2} ${-h - 70} L${x + w + 14} ${-h} Z`} fill="#0c1220" />
        {Array.from({ length: 6 }, (_, k) => {
          const on = (i + k) % 3 !== 0;
          return <rect key={k} x={x + 30 + (k % 3) * ((w - 90) / 2)} y={-h + 50 + Math.floor(k / 3) * 110} width={34} height={58} rx={17} fill={on ? "#ffcf7a" : "#1b2438"} opacity={on ? dim * (0.75 + 0.2 * Math.sin(t * 2 + k + i)) : 1} />;
        })}
      </g>
    ))}
    <path d="M250 -120 Q330 -190 410 -120 L395 -110 L265 -110 Z" fill="#0c1220" />
    <rect x={285} y={-112} width={90} height={112} fill="#0c1220" />
    <rect x={0} y={0} width={W} height={30} fill="#0b101c" />
  </g>
);

const Ground: React.FC<{ y: number; c?: string }> = ({ y, c = "#2a3146" }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-60 + i * 150 + ((i % 2) * 40)} y={y + 60 + (i % 3) * 110} width={110} height={10} rx={5} fill="#ffffff" opacity={0.06} />)}
  </g>
);

// Ratte von der Seite; tail=false → Stummel. run = Laufzyklus
const Rat: React.FC<{ x: number; y: number; s?: number; t: number; tail?: boolean; flip?: boolean; run?: number; c?: string; baby?: boolean; sniff?: boolean }> = ({ x, y, s = 1, t, tail = true, flip, run = 0, c = "#8d8f98", baby, sniff }) => {
  const leg = run ? Math.sin(t * 16) * 14 : 0;
  const bob = run ? Math.abs(Math.sin(t * 16)) * 5 : Math.sin(t * 2.2) * 2;
  const nose = sniff ? Math.sin(t * 9) * 4 : 0;
  const dark = "#6c6e78";
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={18} rx={150} ry={12} fill="#000" opacity={0.25} />
      {tail ? (
        <path d={`M-118 -40 C-200 -60 -230 ${-20 + Math.sin(t * 3) * 14} -300 ${-34 + Math.sin(t * 3 + 1) * 18}`} stroke="#d9a39a" strokeWidth={baby ? 9 : 12} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <path d="M-118 -40 L-142 -44" stroke="#d9a39a" strokeWidth={13} strokeLinecap="round" />
          <circle cx={-146} cy={-45} r={7} fill="#b3122e" />
        </g>
      )}
      {[-70, -30, 40, 78].map((lx, i) => <rect key={i} x={lx} y={-14} width={14} height={30} rx={6} fill={dark} transform={`rotate(${(i % 2 ? -leg : leg)} ${lx + 7} -14)`} />)}
      <ellipse cx={-20} cy={-52} rx={110} ry={62} fill={c} />
      <ellipse cx={86 + nose} cy={-58} rx={62} ry={44} fill={c} />
      <path d={`M132 ${-66} L${176 + nose} ${-50} L132 ${-34} Z`} fill={c} />
      <circle cx={178 + nose} cy={-50} r={9} fill="#d9a39a" />
      <circle cx={72} cy={-104} r={30} fill={dark} /><circle cx={72} cy={-104} r={17} fill="#d9a39a" />
      <circle cx={112} cy={-70} r={9} fill="#111" /><circle cx={115} cy={-73} r={3} fill="#fff" />
      {[0, 1, 2].map((k) => <line key={k} x1={160 + nose} y1={-46} x2={205 + nose} y2={-58 + k * 12} stroke="#fff" strokeWidth={2} opacity={0.6} />)}
    </g>
  );
};

// Kolonialbeamter: weißer Anzug, Tropenhelm, Schnurrbart
const Officer: React.FC<{ x: number; y: number; s?: number; t: number; arm?: number; flip?: boolean; shock?: number }> = ({ x, y, s = 1, t, arm = 0, flip, shock = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.6) * 3}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={110} ry={14} fill="#000" opacity={0.25} />
    <rect x={-52} y={-190} width={44} height={190} rx={14} fill="#d8d3c4" /><rect x={8} y={-190} width={44} height={190} rx={14} fill="#d8d3c4" />
    <rect x={-58} y={-12} width={56} height={22} rx={8} fill="#2a2018" /><rect x={4} y={-12} width={56} height={22} rx={8} fill="#2a2018" />
    <rect x={-80} y={-470} width={160} height={300} rx={36} fill="#efeadb" />
    {[0, 1, 2, 3].map((k) => <circle key={k} cx={0} cy={-430 + k * 58} r={8} fill="#c9a227" />)}
    <rect x={-112} y={-450} width={40} height={210} rx={18} fill="#efeadb" transform={`rotate(${6} -92 -450)`} />
    <g transform={`rotate(${-arm} 92 -450)`}>
      <rect x={72} y={-450} width={40} height={210} rx={18} fill="#efeadb" />
      <circle cx={92} cy={-232} r={24} fill="#e6b89a" />
    </g>
    <circle cx={0} cy={-540} r={70} fill="#e6b89a" />
    <path d="M-82 -560 Q0 -690 82 -560 Z" fill="#efeadb" /><rect x={-104} y={-566} width={208} height={18} rx={9} fill="#d8d3c4" />
    <circle cx={-24} cy={-540} r={7 + shock * 6} fill="#111" /><circle cx={26} cy={-540} r={7 + shock * 6} fill="#111" />
    <path d="M-34 -506 Q0 -486 34 -506 Q0 -520 -34 -506 Z" fill="#5a3b22" />
    {shock > 0 && <ellipse cx={0} cy={-486} rx={12} ry={12 * shock} fill="#3a1410" />}
  </g>
);

// Einheimischer Rattenjäger: Kegelhut, einfache Kleidung
const Hunter: React.FC<{ x: number; y: number; s?: number; t: number; arm?: number; flip?: boolean; kneel?: boolean }> = ({ x, y, s = 1, t, arm = 0, flip, kneel }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.8 + 1) * 3}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={100} ry={13} fill="#000" opacity={0.25} />
    <g transform={kneel ? "translate(0 70)" : undefined}>
      {!kneel && <><rect x={-46} y={-170} width={40} height={170} rx={14} fill="#3b3a46" /><rect x={6} y={-170} width={40} height={170} rx={14} fill="#3b3a46" /></>}
      {kneel && <rect x={-70} y={-70} width={150} height={48} rx={20} fill="#3b3a46" />}
      <rect x={-72} y={-420} width={144} height={270} rx={34} fill="#7a5a3a" />
      <rect x={-104} y={-404} width={38} height={190} rx={17} fill="#7a5a3a" transform="rotate(8 -85 -404)" />
      <g transform={`rotate(${-arm} 85 -404)`}>
        <rect x={66} y={-404} width={38} height={190} rx={17} fill="#7a5a3a" />
        <circle cx={85} cy={-200} r={22} fill="#c99873" />
      </g>
      <circle cx={0} cy={-482} r={62} fill="#c99873" />
      <path d="M-120 -500 L0 -600 L120 -500 Z" fill="#d9c08a" /><path d="M-120 -500 L120 -500 L96 -488 L-96 -488 Z" fill="#b89a5a" />
      <circle cx={-20} cy={-474} r={6} fill="#111" /><circle cx={22} cy={-474} r={6} fill="#111" />
    </g>
  </g>
);

const Coin: React.FC<{ x: number; y: number; r?: number; t: number; spin?: boolean }> = ({ x, y, r = 44, t, spin }) => (
  <g transform={`translate(${x} ${y}) scale(${spin ? Math.abs(Math.cos(t * 4)) * 0.85 + 0.15 : 1} 1)`}>
    <circle r={r} fill="#d4af37" stroke="#8a6d12" strokeWidth={6} />
    <text x={0} y={r * 0.34} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={r} fill="#8a6d12">1</text>
  </g>
);

const CutTail: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-70 0 C-30 -22 20 20 70 -6" stroke="#d9a39a" strokeWidth={13} fill="none" strokeLinecap="round" />
    <circle cx={-72} cy={1} r={7} fill="#b3122e" />
  </g>
);

const Grate: React.FC<{ x: number; y: number; t: number; eyes?: number }> = ({ x, y, t, eyes = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={170} ry={46} fill="#07090f" />
    {[-110, -55, 0, 55, 110].map((gx) => <rect key={gx} x={gx - 7} y={-40} width={14} height={80} rx={6} fill="#394055" />)}
    {Array.from({ length: eyes }, (_, i) => {
      const ex = -120 + i * (240 / Math.max(1, eyes - 1)), blink = Math.sin(t * 2 + i * 1.7) > -0.85 ? 1 : 0.1;
      return <g key={i} opacity={blink}><circle cx={ex - 9} cy={-4 + (i % 2) * 10} r={5} fill="#ffd23f" /><circle cx={ex + 9} cy={-4 + (i % 2) * 10} r={5} fill="#ffd23f" /></g>;
    })}
  </g>
);

const Label: React.FC<{ text: string; t: number; y?: number }> = ({ text, t, y = 420 }) => (
  <text x={W / 2} y={y} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={74} letterSpacing={6} fill="#dfe6f5" opacity={easeOut(t / 0.5) * 0.9}>{text}</text>
);


// ---------- Bausteine für „Die Löcher im Flugzeug“ (Abraham Wald, 1943) ----------
const HOLES: [number, number][] = [[-250, 30], [-205, 44], [-170, 12], [-268, 48], [-140, 30], [230, 22], [262, 46], [186, 40], [150, 10], [215, 52], [-12, 60], [14, 96], [-8, 130], [10, 20], [-16, -70], [12, -100], [-60, 186], [58, 190], [-90, 198], [0, 176], [96, 196], [-228, 14], [244, 34], [8, 150]];
const ENGINES: [number, number][] = [[-210, -24], [-110, -30], [110, -30], [210, -24]];

// Bomber von oben (Nase zeigt nach oben). holes = wie viele Treffer sichtbar sind, ghost = nur Umriss (nicht zurückgekehrt)
const Plane: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number; holes?: number; ghost?: boolean; armor?: "body" | "engines"; engineHits?: boolean; c?: string }> = ({ x, y, s = 1, rot = 0, t, holes = 0, ghost, armor, engineHits, c = "#8a9a6a" }) => {
  const fill = ghost ? "none" : c, dark = ghost ? "none" : "#6b7a50";
  const st = ghost ? { stroke: "#dfe6f5", strokeWidth: 5, strokeDasharray: "18 14", opacity: 0.75 } : {};
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {!ghost && <ellipse cx={26} cy={40} rx={300} ry={90} fill="#000" opacity={0.18} />}
      <path d="M-310 20 L-40 -40 L40 -40 L310 20 L310 62 L40 42 L-40 42 L-310 62 Z" fill={fill} {...st} />
      <path d="M-112 180 L0 150 L112 180 L112 206 L-112 206 Z" fill={fill} {...st} />
      {ENGINES.map(([ex, ey], i) => (
        <g key={i}>
          <ellipse cx={ex} cy={ey} rx={22} ry={50} fill={dark} {...st} />
          {!ghost && <ellipse cx={ex} cy={ey - 50} rx={46} ry={7} fill="#dfe6f5" opacity={0.35 + 0.25 * Math.sin(t * 40 + i)} />}
        </g>
      ))}
      <ellipse cx={0} cy={0} rx={36} ry={214} fill={fill} {...st} />
      {!ghost && <ellipse cx={0} cy={-150} rx={18} ry={30} fill="#bfe0ff" opacity={0.85} />}
      {!ghost && <g><circle cx={-190} cy={36} r={22} fill="#fff" opacity={0.9} /><path d="M-190 18 L-185 32 L-170 32 L-182 41 L-178 55 L-190 46 L-202 55 L-198 41 L-210 32 L-195 32 Z" fill="#2a3a6a" /></g>}
      {armor === "body" && <g opacity={0.92}>{[[-225, 34, 150, 50], [150, 34, 150, 50], [-30, 20, 60, 150], [-90, 172, 180, 34]].map(([ax, ay, aw, ah], i) => <rect key={i} x={ax} y={ay - 14} width={aw} height={ah} rx={8} fill="#c9ced6" stroke="#5a6170" strokeWidth={5} />)}</g>}
      {armor === "engines" && ENGINES.map(([ex, ey], i) => <rect key={`a${i}`} x={ex - 30} y={ey - 58} width={60} height={112} rx={12} fill="#d4af37" stroke="#8a6d12" strokeWidth={5} opacity={0.95} />)}
      {HOLES.slice(0, holes).map(([hx, hy], i) => <g key={`h${i}`}><circle cx={hx} cy={hy} r={13} fill="#1a0b0b" /><circle cx={hx} cy={hy} r={13} fill="none" stroke="#e23b2e" strokeWidth={5} /></g>)}
      {engineHits && ENGINES.map(([ex, ey], i) => <g key={`e${i}`} opacity={0.6 + 0.4 * Math.sin(t * 6 + i)}><circle cx={ex} cy={ey} r={20} fill="#e23b2e" /><circle cx={ex} cy={ey} r={34} fill="none" stroke="#e23b2e" strokeWidth={5} /></g>)}
    </g>
  );
};

const DaySky: React.FC<{ t: number; dusk?: boolean; speed?: number }> = ({ t, dusk, speed = 1 }) => (
  <g>
    <defs><linearGradient id="fday" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? "#2a2f4a" : "#3f6f9f"} /><stop offset="1" stopColor={dusk ? "#8a5a4a" : "#9fc4e0"} /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#fday)" />
    {Array.from({ length: 7 }, (_, i) => {
      const cy = ((i * 330 + t * 420 * speed) % (H + 400)) - 200, cx = 120 + ((i * 397) % 900);
      return <g key={i} opacity={0.55}><ellipse cx={cx} cy={cy} rx={170} ry={46} fill="#fff" /><ellipse cx={cx + 90} cy={cy - 26} rx={110} ry={40} fill="#fff" /></g>;
    })}
  </g>
);

const Hangar: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#2b2f3a" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={420 + i * 190} x2={W} y2={420 + i * 190} stroke="#ffffff" strokeWidth={3} opacity={0.05} />)}
    {Array.from({ length: 5 }, (_, i) => <line key={`v${i}`} x1={120 + i * 210} y1={0} x2={120 + i * 210} y2={H} stroke="#ffffff" strokeWidth={3} opacity={0.05} />)}
    <rect x={0} y={0} width={W} height={150} fill="#1b1e27" />
    {[220, 540, 860].map((lx) => <g key={lx}><rect x={lx - 60} y={150} width={120} height={22} rx={8} fill="#ffe9b8" /><path d={`M${lx - 60} 172 L${lx - 330} 1500 L${lx + 330} 1500 L${lx + 60} 172 Z`} fill="#ffe9b8" opacity={0.045} /></g>)}
  </g>
);

// einfache stehende Figur: Offizier (Uniform, Mütze) oder Mathematiker (dunkler Anzug, Brille)
const Man: React.FC<{ x: number; y: number; s?: number; t: number; coat: string; cap?: boolean; glasses?: boolean; arm?: number; shake?: boolean; flip?: boolean }> = ({ x, y, s = 1, t, coat, cap, glasses, arm = 0, shake, flip }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.7) * 3}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={100} ry={13} fill="#000" opacity={0.3} />
    <rect x={-48} y={-180} width={42} height={180} rx={14} fill="#2a2d38" /><rect x={6} y={-180} width={42} height={180} rx={14} fill="#2a2d38" />
    <rect x={-76} y={-450} width={152} height={290} rx={34} fill={coat} />
    <path d="M-20 -450 L0 -400 L20 -450 Z" fill="#f4f1ea" /><rect x={-5} y={-420} width={10} height={70} fill={cap ? "#3a3f2a" : "#7a1027"} />
    <rect x={-108} y={-432} width={38} height={200} rx={17} fill={coat} transform="rotate(7 -89 -432)" />
    <g transform={`rotate(${-arm} 89 -432)`}><rect x={70} y={-432} width={38} height={200} rx={17} fill={coat} /><circle cx={89} cy={-224} r={22} fill="#e6b89a" /></g>
    <g transform={`rotate(${shake ? Math.sin(t * 7) * 9 : 0} 0 -470)`}>
      <circle cx={0} cy={-516} r={66} fill="#e6b89a" />
      {cap ? <g><path d="M-74 -540 Q0 -640 74 -540 Z" fill={coat} /><rect x={-80} y={-548} width={170} height={18} rx={9} fill="#2a2d38" /></g> : <path d="M-66 -530 Q-60 -600 0 -596 Q60 -600 66 -530 Q30 -566 -66 -530 Z" fill="#3a3028" />}
      <circle cx={-22} cy={-516} r={6} fill="#111" /><circle cx={24} cy={-516} r={6} fill="#111" />
      {glasses && <g fill="none" stroke="#111" strokeWidth={5}><circle cx={-22} cy={-516} r={18} /><circle cx={24} cy={-516} r={18} /><line x1={-4} y1={-516} x2={6} y2={-516} /></g>}
      <path d="M-18 -480 Q2 -472 22 -480" stroke="#7a3a2a" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  </g>
);


// ---------- Bausteine für „Fünf Raketen“ (Stanislaw Petrow, 1983) ----------
const Missile: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = "#e23b2e" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -46 Q16 -20 14 24 L-14 24 Q-16 -20 0 -46 Z" fill={c} />
    <path d="M-14 10 L-28 30 L-14 26 Z M14 10 L28 30 L14 26 Z" fill={c} />
    <path d="M-8 26 L0 50 L8 26 Z" fill="#ffd23f" />
  </g>
);

// Kontrollraum: großer Bildschirm, Pulte, roter Alarm
const ControlRoom: React.FC<{ t: number; alarm?: boolean; n?: number; clear?: boolean; children?: React.ReactNode }> = ({ t, alarm, n = 0, clear, children }) => {
  const blink = alarm ? 0.5 + 0.5 * Math.sin(t * 9) : 0;
  return (
    <g>
      <rect width={W} height={H} fill="#0c1018" />
      <rect x={90} y={420} width={900} height={600} rx={22} fill="#06090f" stroke={alarm ? "#e23b2e" : "#2f4a3a"} strokeWidth={10} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={90} y1={480 + i * 60} x2={990} y2={480 + i * 60} stroke="#39ff8f" strokeWidth={2} opacity={0.08} />)}
      <path d="M150 900 Q330 620 540 700 Q760 780 930 560" fill="none" stroke="#39ff8f" strokeWidth={4} opacity={0.35} strokeDasharray="14 12" />
      {clear && <text x={540} y={760} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={110} fill="#39ff8f" opacity={0.85}>— — —</text>}
      {Array.from({ length: n }, (_, i) => <g key={i} opacity={0.7 + 0.3 * Math.sin(t * 8 + i)}><Missile x={250 + i * 145} y={lerp(900, 640, ((t * 0.25 + i * 0.13) % 1))} s={1.5} rot={25} /></g>)}
      {alarm && <rect x={300} y={440} width={480} height={86} rx={12} fill="#e23b2e" opacity={0.35 + 0.65 * blink} />}
      {alarm && <text x={540} y={504} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={64} fill="#fff" opacity={0.6 + 0.4 * blink}>START</text>}
      <rect x={0} y={1420} width={W} height={H} fill="#141a26" />
      <rect x={60} y={1340} width={960} height={110} rx={16} fill="#1d2636" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={120 + i * 65} cy={1395} r={12} fill={alarm && i % 3 === 0 ? "#e23b2e" : i % 4 === 1 ? "#ffd23f" : "#39ff8f"} opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 3 + i))} />)}
      {children}
      {alarm && <rect width={W} height={H} fill="#e23b2e" opacity={0.1 * blink} />}
    </g>
  );
};


// ---------- Bausteine für „Die Schüssel Wasser“ (Ignaz Semmelweis, 1847) ----------
const Ward: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#1b2430" />
    <rect x={0} y={1500} width={W} height={H} fill="#141a23" />
    {[160, 540, 920].map((x) => <g key={x}><rect x={x - 70} y={420} width={140} height={230} rx={70} fill="#2a3a50" /><rect x={x - 6} y={420} width={12} height={230} fill="#1b2430" /></g>)}
  </g>
);
const Bed: React.FC<{ x: number; y: number; s?: number; dead?: number }> = ({ x, y, s = 1, dead = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-20} width={300} height={24} rx={8} fill="#5a4030" /><rect x={-150} y={-90} width={22} height={150} rx={6} fill="#5a4030" /><rect x={128} y={-50} width={22} height={110} rx={6} fill="#5a4030" />
    <rect x={-124} y={-64} width={250} height={46} rx={14} fill={dead > 0.5 ? "#4a4f5a" : "#dfe6f2"} />
    <circle cx={-88} cy={-84} r={30} fill={dead > 0.5 ? "#8a8f9a" : "#e6b89a"} />
    <rect x={-50} y={-78} width={176} height={60} rx={16} fill={dead > 0.5 ? "#5a5f6a" : "#9fc4e0"} />
    {dead > 0.5 && <g opacity={clamp((dead - 0.5) * 4)} stroke="#111" strokeWidth={9} strokeLinecap="round"><line x1={40} y1={-140} x2={40} y2={-96} /><line x1={22} y1={-124} x2={58} y2={-124} /></g>}
  </g>
);
const Bowl: React.FC<{ x: number; y: number; s?: number; t: number; hands?: boolean }> = ({ x, y, s = 1, t, hands }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 0 Q-150 130 0 130 Q150 130 170 0 Z" fill="#dfe6f2" /><ellipse cx={0} cy={0} rx={170} ry={36} fill="#bfe0ff" />
    {hands && [-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * (46 + Math.sin(t * 7) * 16)} ${-46 + Math.cos(t * 7 + sd) * 12}) rotate(${sd * 22})`}><rect x={-26} y={-150} width={52} height={150} rx={22} fill="#efeadb" /><ellipse cx={0} cy={10} rx={34} ry={44} fill="#e6b89a" /></g>)}
    {Array.from({ length: 8 }, (_, i) => { const ph = (t * 1.6 + i / 8) % 1; return <circle key={i} cx={-120 + i * 34} cy={-10 - ph * 150} r={9 * (1 - ph) + 3} fill="#fff" opacity={0.8 * (1 - ph)} />; })}
  </g>
);
const Bars: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(0 ${lerp(-H, 0, ease(k))})`}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={70 + i * 150} y={0} width={34} height={H} rx={14} fill="#0a0d14" stroke="#394055" strokeWidth={5} />)}</g>
);


// ---------- Bausteine für „Der Emu-Krieg“ (Australien, 1932) ----------
const Emu: React.FC<{ x: number; y: number; s?: number; t: number; run?: boolean; flip?: boolean; eat?: boolean; c?: string }> = ({ x, y, s = 1, t, run, flip, eat, c = "#5a4634" }) => {
  const leg = run ? Math.sin(t * 18) * 34 : 0, bob = run ? Math.abs(Math.sin(t * 18)) * 10 : Math.sin(t * 2) * 3;
  const nk = eat ? 0.5 + 0.5 * Math.sin(t * 3) : 0; // 0 = Hals oben, 1 = Kopf am Boden
  const hx = lerp(96, 150, nk), hy = lerp(-330, -40, nk);
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={8} rx={110} ry={12} fill="#000" opacity={0.22} />
      <line x1={-20} y1={-120} x2={-20 + leg} y2={0} stroke="#3a2c20" strokeWidth={14} strokeLinecap="round" />
      <line x1={24} y1={-120} x2={24 - leg} y2={0} stroke="#3a2c20" strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={0} cy={-170} rx={112} ry={78} fill={c} />
      <path d="M-104 -170 Q-150 -150 -140 -110 Q-110 -130 -92 -140 Z" fill={c} />
      <path d={`M70 -200 Q${lerp(96, 130, nk)} ${lerp(-270, -150, nk)} ${hx} ${hy}`} stroke={c} strokeWidth={30} fill="none" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={26} fill="#3a4a5a" />
      <path d={`M${hx + 20} ${hy - 8} L${hx + 58} ${hy + 4} L${hx + 20} ${hy + 12} Z`} fill="#2a2018" />
      <circle cx={hx + 6} cy={hy - 6} r={6} fill="#e8b33a" /><circle cx={hx + 7} cy={hy - 6} r={3} fill="#111" />
    </g>
  );
};
const Field: React.FC<{ t: number; dusk?: boolean; eaten?: number }> = ({ t, dusk, eaten = 0 }) => (
  <g>
    <DaySky t={t} dusk={dusk} speed={0.08} />
    <circle cx={840} cy={420} r={90} fill={dusk ? "#ffb347" : "#ffe9a8"} />
    <rect x={0} y={1180} width={W} height={H} fill={dusk ? "#8a6a2a" : "#d9a93a"} />
    {Array.from({ length: 60 }, (_, i) => {
      const gx = (i * 97) % W, gy = 1200 + ((i * 53) % 640), gone = (i % 10) / 10 < eaten;
      return gone ? <ellipse key={i} cx={gx} cy={gy + 30} rx={44} ry={12} fill="#6b4a1e" opacity={0.6} /> : <g key={i} stroke={dusk ? "#5a4416" : "#a87a1e"} strokeWidth={6} strokeLinecap="round"><line x1={gx} y1={gy + 34} x2={gx + Math.sin(t * 2 + i) * 6} y2={gy - 20} /><line x1={gx + 16} y1={gy + 34} x2={gx + 20 + Math.sin(t * 2 + i) * 6} y2={gy - 10} /></g>;
    })}
  </g>
);
const MGun: React.FC<{ x: number; y: number; s?: number; t: number; fire?: boolean }> = ({ x, y, s = 1, t, fire }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={-70} x2={-60} y2={0} stroke="#2a2d38" strokeWidth={12} strokeLinecap="round" /><line x1={0} y1={-70} x2={60} y2={0} stroke="#2a2d38" strokeWidth={12} strokeLinecap="round" />
    <g transform={`translate(${fire ? Math.sin(t * 60) * 5 : 0} 0)`}><rect x={-90} y={-100} width={230} height={34} rx={12} fill="#3a3f4a" /><ellipse cx={-20} cy={-116} rx={50} ry={16} fill="#2a2d38" /></g>
    {fire && Math.sin(t * 40) > 0 && <path d="M146 -84 L210 -110 L190 -84 L214 -60 Z" fill="#ffd23f" />}
  </g>
);
const Truck: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 13)) * 16}) rotate(${Math.sin(t * 13) * 4}) scale(${s})`}>
    <rect x={-190} y={-130} width={250} height={90} rx={10} fill="#5a6a3a" /><rect x={60} y={-170} width={120} height={130} rx={14} fill="#4a5a2e" /><rect x={84} y={-150} width={70} height={50} rx={8} fill="#bfe0ff" />
    <circle cx={-110} cy={-30} r={40} fill="#15171c" /><circle cx={110} cy={-30} r={40} fill="#15171c" /><circle cx={-110} cy={-30} r={14} fill="#6b7386" /><circle cx={110} cy={-30} r={14} fill="#6b7386" />
  </g>
);

// ---------- Bausteine für „Der Sitzplatz im Bus“ (Rosa Parks, 1955) ----------
type Rider = { seat: number; skin: string; coat: string; hat?: boolean; glasses?: boolean };
const DARK = "#8a5a3c", LIGHT = "#e6b89a";
const BusSide: React.FC<{ x: number; y: number; s?: number; t: number; riders?: Rider[]; drive?: boolean; zones?: boolean }> = ({ x, y, s = 1, t, riders = [], drive, zones }) => (
  <g transform={`translate(${x} ${y + (drive ? Math.sin(t * 9) * 3 : 0)}) scale(${s})`}>
    <ellipse cx={0} cy={52} rx={450} ry={20} fill="#000" opacity={0.3} />
    <rect x={-430} y={-340} width={860} height={340} rx={46} fill="#efe6c8" />
    <rect x={-430} y={-150} width={860} height={150} rx={30} fill="#3f7a5a" /><rect x={-430} y={-150} width={860} height={40} fill="#3f7a5a" />
    <rect x={-430} y={-160} width={860} height={14} fill="#e0b040" />
    {[0, 1, 2, 3, 4].map((i) => { const wx = -400 + i * 150; const r = riders.find((q) => q.seat === i); return (
      <g key={i}>
        <rect x={wx} y={-300} width={126} height={130} rx={14} fill={zones ? (i >= 3 ? "#f6f1dc" : "#3a4660") : "#2a3550"} />
        {r && <g>
          <rect x={wx + 28} y={-208} width={70} height={40} rx={16} fill={r.coat} />
          <circle cx={wx + 63} cy={-236} r={34} fill={r.skin} />
          {r.hat ? <g><path d={`M${wx + 27} -250 Q${wx + 63} -300 ${wx + 99} -250 Z`} fill="#2a2d38" /><rect x={wx + 20} y={-254} width={86} height={10} rx={5} fill="#2a2d38" /></g> : <path d={`M${wx + 30} -246 Q${wx + 63} -286 ${wx + 96} -246 Q${wx + 63} -262 ${wx + 30} -246 Z`} fill="#2a2018" />}
          <circle cx={wx + 74} cy={-236} r={4} fill="#111" />
          {r.glasses && <circle cx={wx + 74} cy={-236} r={11} fill="none" stroke="#111" strokeWidth={3} />}
        </g>}
      </g>); })}
    <rect x={350} y={-300} width={62} height={150} rx={14} fill="#2a3550" />
    <rect x={418} y={-90} width={20} height={34} rx={8} fill="#ffe9a0" />
    {[-270, 270].map((wx) => <g key={wx} transform={`translate(${wx} 10)`}><circle r={62} fill="#15171d" /><g transform={`rotate(${drive ? t * 420 : 0})`}><circle r={28} fill="#8a8f9a" /><rect x={-4} y={-28} width={8} height={56} fill="#15171d" /></g></g>)}
  </g>
);
const Road: React.FC<{ t: number; y: number; speed?: number }> = ({ t, y, speed = 0 }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill="#2a2d38" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={((i * 220 - t * speed) % 1540 + 1540) % 1540 - 230} y={y + 150} width={120} height={14} rx={7} fill="#e8e2c8" opacity={0.7} />)}
  </g>
);
// sitzende Frau mit Hut und Brille (innen im Bus)
const Seated: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-330} width={60} height={340} rx={20} fill="#5a3a2a" /><rect x={-150} y={-70} width={300} height={80} rx={24} fill="#6a4632" />
    <rect x={40} y={-90} width={60} height={210} rx={22} fill="#2a2d38" /><rect x={30} y={100} width={110} height={40} rx={18} fill="#1a1c22" />
    <rect x={-80} y={-110} width={190} height={70} rx={30} fill="#3a4a6a" />
    <rect x={-90} y={-330} width={150} height={270} rx={40} fill="#4a5a7a" />
    <rect x={-20} y={-290} width={44} height={190} rx={20} fill="#3a4a6a" transform="rotate(-18 2 -290)" /><circle cx={66} cy={-112} r={22} fill={DARK} />
    <g transform={`translate(0 ${Math.sin(t * 1.6) * 3})`}>
      <circle cx={-10} cy={-400} r={70} fill={DARK} />
      <path d="M-84 -420 Q-10 -520 64 -420 Z" fill="#2a2d38" /><rect x={-96} y={-428} width={176} height={18} rx={9} fill="#2a2d38" />
      <circle cx={18} cy={-396} r={6} fill="#111" /><circle cx={18} cy={-396} r={20} fill="none" stroke="#111" strokeWidth={5} /><line x1={-2} y1={-396} x2={-70} y2={-404} stroke="#111" strokeWidth={5} />
      <path d="M8 -360 L36 -360" stroke="#4a2a1a" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);
const Walker: React.FC<{ x: number; y: number; s?: number; t: number; skin?: string; coat: string; hat?: boolean; flip?: boolean }> = ({ x, y, s = 1, t, skin = DARK, coat, hat, flip }) => {
  const sw = Math.sin(t * 6) * 22;
  return (
    <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 6)) * -6}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={6} rx={70} ry={10} fill="#000" opacity={0.3} />
      <g transform={`rotate(${sw} 0 -170)`}><rect x={-20} y={-170} width={40} height={170} rx={16} fill="#2a2d38" /></g>
      <g transform={`rotate(${-sw} 0 -170)`}><rect x={-20} y={-170} width={40} height={170} rx={16} fill="#22252e" /></g>
      <rect x={-56} y={-400} width={112} height={250} rx={34} fill={coat} />
      <g transform={`rotate(${-sw * 0.8} 0 -380)`}><rect x={-16} y={-384} width={32} height={170} rx={15} fill={coat} /><circle cx={0} cy={-208} r={17} fill={skin} /></g>
      <circle cx={0} cy={-456} r={54} fill={skin} />
      {hat ? <g><path d="M-58 -474 Q0 -550 58 -474 Z" fill="#2a2d38" /><rect x={-66} y={-480} width={132} height={14} rx={7} fill="#2a2d38" /></g> : <path d="M-54 -464 Q0 -534 54 -464 Q0 -492 -54 -464 Z" fill="#2a2018" />}
      <circle cx={20} cy={-456} r={5} fill="#111" />
    </g>
  );
};

// ---------- Bausteine für „Das Feuer im Feuer“ (Mann Gulch, 1949) ----------
const Flames: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number }> = ({ x, y, w, h, t, n = 8 }) => (
  <g>
    <ellipse cx={x + w / 2} cy={y - h * 0.3} rx={w * 0.7} ry={h * 0.9} fill="#ff7a2a" opacity={0.16} />
    {Array.from({ length: n }, (_, i) => {
      const fx = x + (i + 0.5) * (w / n), wd = (w / n) * 0.8, fh = h * (0.62 + 0.38 * Math.abs(Math.sin(t * 6 + i * 1.9))), sw = Math.sin(t * 5 + i) * wd * 0.5;
      const d = (k: number) => `M${fx - wd * k} ${y} Q${fx - wd * 1.3 * k} ${y - fh * 0.5 * k} ${fx + sw * k} ${y - fh * k} Q${fx + wd * 1.3 * k} ${y - fh * 0.5 * k} ${fx + wd * k} ${y} Z`;
      return <g key={i}><path d={d(1)} fill={i % 2 ? "#ff5c2a" : "#f0421e"} /><path d={d(0.55)} fill="#ffcf5a" /></g>;
    })}
  </g>
);
// Hang: alles um 9° gekippt, damit „bergauf“ nach rechts oben geht
const Hill: React.FC<{ t: number; burnt?: boolean; calm?: boolean; children?: React.ReactNode }> = ({ t, burnt, calm, children }) => (
  <g>
    <defs><linearGradient id="fsmoke" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={calm ? "#3a4660" : "#2a1c1c"} /><stop offset="1" stopColor={calm ? "#c08a5a" : "#a8502a"} /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#fsmoke)" />
    {!calm && Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={((i * 260 + t * 50) % 1500) - 200} cy={980 + (i % 3) * 90} rx={260} ry={70} fill="#1a1414" opacity={0.35} />)}
    <g transform="rotate(-9 540 1500)">
      <rect x={-400} y={1500} width={1900} height={900} fill={burnt ? "#2a2420" : "#b89a52"} />
      {!burnt && Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-300 + i * 68} 1500 l8 -34 l8 34 Z`} fill="#9a7e3c" />)}
      {children}
    </g>
  </g>
);
const Ash: React.FC<{ x: number; r: number }> = ({ x, r }) => <ellipse cx={x} cy={1530} rx={r} ry={r * 0.16 + 20} fill="#1c1917" />;
const Chute: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x + Math.sin(t * 1.3 + x) * 14} ${y}) scale(${s})`}>
    <path d="M-110 0 Q0 -150 110 0 Q55 -26 0 0 Q-55 -26 -110 0 Z" fill="#f4f1ea" /><path d="M-36 -8 Q0 -120 36 -8 Z" fill="#e2732a" />
    <line x1={-108} y1={0} x2={-8} y2={150} stroke="#ddd" strokeWidth={3} /><line x1={108} y1={0} x2={8} y2={150} stroke="#ddd" strokeWidth={3} /><line x1={0} y1={0} x2={0} y2={150} stroke="#ddd" strokeWidth={3} />
    <rect x={-18} y={150} width={36} height={62} rx={14} fill="#a8842a" /><circle cx={0} cy={138} r={18} fill="#e6b89a" />
  </g>
);
const Lying: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 1522)`}>
    <rect x={-150} y={-44} width={200} height={50} rx={22} fill="#a8842a" /><rect x={40} y={-36} width={130} height={40} rx={18} fill="#2a2d38" />
    <circle cx={-176} cy={-22} r={32} fill="#e6b89a" /><path d="M-208 -30 Q-176 -70 -144 -30 Z" fill="#5a4a2a" />
  </g>
);

// ---------- Bausteine für „Der Pumpengriff“ (John Snow, 1854) und „Achtzehn Tage“ (erstes Spenderherz, 1967) ----------
const Pump: React.FC<{ x: number; y: number; s?: number; t: number; handle?: boolean; pump?: boolean; fall?: number }> = ({ x, y, s = 1, t, handle = true, pump, fall = 0 }) => {
  const a = pump ? Math.sin(t * 4) * 22 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={170} ry={22} fill="#000" opacity={0.3} />
      <rect x={-90} y={-30} width={180} height={34} rx={8} fill="#4a4f5a" />
      <rect x={-46} y={-470} width={92} height={450} rx={16} fill="#2f3440" /><rect x={-58} y={-500} width={116} height={44} rx={14} fill="#3a404e" />
      <path d="M-46 -330 L-150 -330 Q-176 -330 -176 -300 L-176 -276 L-140 -276 L-140 -296 L-46 -296 Z" fill="#3a404e" />
      {pump && handle && [0, 1, 2].map((i) => { const ph = (t * 1.6 + i / 3) % 1; return <ellipse key={i} cx={-158} cy={-260 + ph * 240} rx={9} ry={15} fill="#7fb6e6" opacity={1 - ph} />; })}
      {handle && <g transform={`translate(0 ${fall * 520}) rotate(${a + fall * 70} 46 -420)`}><rect x={40} y={-436} width={250} height={30} rx={14} fill="#7a4a2a" /><circle cx={46} cy={-420} r={18} fill="#5a3a22" /></g>}
      {!handle && <circle cx={46} cy={-420} r={14} fill="#1a1d24" />}
    </g>
  );
};
const MAPPTS: [number, number][] = [[-60, -40], [40, -70], [90, 30], [-110, 50], [10, 90], [-30, -120], [130, -60], [-150, -30], [70, 130], [-80, 140], [160, 70], [-10, -10], [50, 10], [-200, 90], [210, -10], [-40, 200], [120, -150], [-170, -140], [300, 220], [-330, -260], [340, -280], [-300, 300]];
const SnowMap: React.FC<{ t: number; n: number; ring?: number }> = ({ t, n, ring = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#d9cfb4" />
    <g transform="translate(540 1340)">
      {[-420, -210, 0, 210, 420].map((v, i) => <g key={i}><rect x={v - 16} y={-640} width={32} height={1280} fill="#f3ecd8" transform={`rotate(${i % 2 ? 4 : -3})`} /><rect x={-640} y={v - 16} width={1280} height={32} fill="#f3ecd8" transform={`rotate(${i % 2 ? -3 : 2})`} /></g>)}
      {MAPPTS.slice(0, n).map(([mx, my], i) => <rect key={i} x={mx - 14} y={my - 5} width={28} height={10} fill="#1a1a1a" />)}
      <circle cx={0} cy={0} r={22} fill="#2a6fb0" stroke="#fff" strokeWidth={6} />
      {ring > 0 && <circle cx={0} cy={0} r={lerp(600, 260, ring)} fill="none" stroke="#e23b2e" strokeWidth={12} opacity={ring} />}
    </g>
  </g>
);
const HEART = "M0 60 C-120 -30 -170 -120 -90 -170 C-40 -200 0 -160 0 -130 C0 -160 40 -200 90 -170 C170 -120 120 -30 0 60 Z";
const Heart: React.FC<{ x: number; y: number; s?: number; t: number; bps?: number; c?: string; still?: boolean }> = ({ x, y, s = 1, t, bps = 1.2, c = "#e23b4e", still }) => {
  const ph = (t * bps) % 1, b = still ? 1 : 1 + 0.16 * Math.max(0, 1 - ph * 5) + 0.08 * Math.max(0, 1 - Math.abs(ph - 0.3) * 8);
  return <g transform={`translate(${x} ${y}) scale(${s * b})`}><path d={HEART} fill={c} /><path d="M-70 -120 Q-100 -100 -92 -60" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.5} /></g>;
};
const Ecg: React.FC<{ y: number; t: number; amp?: number; c?: string; bps?: number }> = ({ y, t, amp = 1, c = "#4ee08a", bps = 1.2 }) => {
  const pts: string[] = [];
  for (let px = 0; px <= W; px += 12) {
    const ph = ((px / 360 - t * bps) % 1 + 1) % 1;
    const v = ph < 0.08 ? -30 * Math.sin((ph / 0.08) * Math.PI) : ph < 0.12 ? 40 : ph < 0.16 ? -210 : ph < 0.2 ? 90 : ph < 0.34 ? -40 * Math.sin(((ph - 0.2) / 0.14) * Math.PI) : 0;
    pts.push(`${px},${y + v * amp}`);
  }
  return <polyline points={pts.join(" ")} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />;
};

// ---------- Bausteine für „Vier Minuten“ (Roger Bannister, 1954) ----------
const Runner: React.FC<{ x: number; y: number; s?: number; t: number; shirt?: string; skin?: string; flip?: boolean; sp?: number }> = ({ x, y, s = 1, t, shirt = "#f4f1ea", skin = LIGHT, flip, sp = 11 }) => {
  const a = Math.sin(t * sp) * 48, b = -a;
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.cos(t * sp)) * 16}) scale(${flip ? -s : s} ${s}) rotate(9 0 -200)`}>
      <ellipse cx={0} cy={10} rx={80} ry={10} fill="#000" opacity={0.25} />
      <g transform={`rotate(${a} 0 -180)`}><rect x={-18} y={-180} width={36} height={100} rx={16} fill={skin} /><g transform={`rotate(${Math.max(0, a) * 0.9 + 12} 0 -84)`}><rect x={-15} y={-90} width={30} height={92} rx={14} fill={skin} /><rect x={-16} y={-8} width={50} height={18} rx={9} fill="#1c1917" /></g></g>
      <g transform={`rotate(${b} 0 -180)`}><rect x={-18} y={-180} width={36} height={100} rx={16} fill={skin} /><g transform={`rotate(${Math.max(0, b) * 0.9 + 12} 0 -84)`}><rect x={-15} y={-90} width={30} height={92} rx={14} fill={skin} /><rect x={-16} y={-8} width={50} height={18} rx={9} fill="#1c1917" /></g></g>
      <rect x={-46} y={-230} width={92} height={70} rx={20} fill="#22252e" />
      <rect x={-48} y={-400} width={96} height={190} rx={30} fill={shirt} />
      <g transform={`rotate(${b * 0.9} 0 -380)`}><rect x={-14} y={-384} width={28} height={84} rx={13} fill={skin} /><g transform="rotate(-70 0 -304)"><rect x={-13} y={-308} width={26} height={80} rx={12} fill={skin} /></g></g>
      <circle cx={8} cy={-452} r={52} fill={skin} />
      <path d="M-44 -468 Q0 -530 56 -470 Q10 -494 -44 -468 Z" fill="#3a3028" />
      <circle cx={30} cy={-452} r={5} fill="#111" />
    </g>
  );
};
const Track: React.FC<{ t: number; speed?: number; y?: number }> = ({ t, speed = 0, y = 1500 }) => (
  <g>
    <rect x={0} y={y - 60} width={W} height={70} fill="#3f7a4a" />
    <rect x={0} y={y} width={W} height={H} fill="#b5523a" />
    {[0, 1, 2].map((i) => <rect key={i} x={0} y={y + 70 + i * 130} width={W} height={8} fill="#f4f1ea" opacity={0.8} />)}
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={(((i * 220 - t * speed) % 1540) + 1540) % 1540 - 220} y={y + 20} width={10} height={36} fill="#f4f1ea" opacity={0.7} />)}
  </g>
);
const fmtMile = (sec: number) => `${Math.floor(sec / 60)}:${(sec % 60).toFixed(1).padStart(4, "0").replace(".", ",")}`;
const BigClock: React.FC<{ text: string; sub?: string; c?: string }> = ({ text, sub, c = "#fff" }) => (
  <g>
    <text x={540} y={560} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={230} fill={c}>{text}</text>
    {sub && <text x={540} y={650} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={56} letterSpacing={8} fill="#ffd98a">{sub}</text>}
  </g>
);
const MileWall: React.FC<{ x: number; y: number; o?: number; brk?: number }> = ({ x, y, o = 1, brk = 0 }) => (
  <g opacity={o}>
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} transform={`translate(${x + brk * (60 + i * 50) * (i % 2 ? 1 : 0.5)} ${y - 560 + i * 94 + brk * brk * (300 + i * 60)}) rotate(${brk * (i % 2 ? 50 : -40) * (i + 1) * 0.4})`}>
        <rect x={-45} y={0} width={90} height={90} fill="#d9dde8" stroke="#8a90a0" strokeWidth={5} />
      </g>
    ))}
    {brk < 0.05 && <text x={x} y={y - 610} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={110} fill="#ffd98a">4:00</text>}
  </g>
);

// ---------- Bausteine für „Die Brücke ohne Fluss“ (Choluteca, 1998) ----------
const River: React.FC<{ cx: number; t: number; w?: number; c?: string; top?: number }> = ({ cx, t, w = 1, c = "#3f8fc4", top = 1180 }) => (
  <g>
    <path d={`M${cx - 50 * w} ${top} L${cx + 50 * w} ${top} L${cx + 330 * w} ${H} L${cx - 330 * w} ${H} Z`} fill={c} />
    {Array.from({ length: 7 }, (_, i) => { const p = ((i / 7 + t * 0.25) % 1); const yy = top + p * p * (H - top); const ww = (50 + 280 * p * p) * w * 0.6; return <path key={i} d={`M${cx - ww} ${yy} q${ww / 2} -14 ${ww} 0 q${ww / 2} 14 ${ww} 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.35} transform={`translate(${-ww / 2} 0)`} />; })}
  </g>
);
const Land: React.FC<{ c?: string; top?: number }> = ({ c = "#7a8a4a", top = 1180 }) => (
  <g><rect x={0} y={top} width={W} height={H} fill={c} /><path d={`M0 ${top} Q270 ${top - 90} 540 ${top} T${W} ${top} L${W} ${top + 10} L0 ${top + 10} Z`} fill="#5a6a3a" /></g>
);
const Bridge: React.FC<{ x: number; y: number; w?: number; build?: number; c?: string; glow?: number }> = ({ x, y, w = 640, build = 1, c = "#e8eaf0", glow = 0 }) => (
  <g>
    {glow > 0 && <rect x={x - 30} y={y - 200} width={w + 60} height={260} rx={40} fill="#ffd98a" opacity={glow * 0.25} />}
    {[0.12, 0.5, 0.88].map((p, i) => { const h = 300 * clamp(build * 2 - i * 0.2); return <rect key={i} x={x + w * p - 22} y={y + 300 - h} width={44} height={h} fill="#aab0bf" />; })}
    {Array.from({ length: 8 }, (_, i) => (build * 10 >= i + 3 ? <g key={i}>
      <rect x={x + (w / 8) * i} y={y - 20} width={w / 8 + 1} height={34} fill={c} />
      <path d={`M${x + (w / 8) * i} ${y - 20} L${x + (w / 8) * (i + 0.5)} ${y - 130} L${x + (w / 8) * (i + 1)} ${y - 20}`} stroke={c} strokeWidth={12} fill="none" />
    </g> : null))}
    {build >= 1 && <rect x={x} y={y - 136} width={w} height={14} fill={c} />}
  </g>
);
const Rain: React.FC<{ t: number; n?: number }> = ({ t, n = 60 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const ry = ((i * 97 + t * 1900) % 1500) + 500; const rx = (i * 173) % (W + 200); return <line key={i} x1={rx} y1={ry} x2={rx - 40} y2={ry + 80} stroke="#cfe0f5" strokeWidth={4} opacity={0.5} />; })}</g>
);
const Hut: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-70} y={-90} width={140} height={90} fill="#d8c8a8" /><path d="M-90 -90 L0 -160 L90 -90 Z" fill="#a8502a" /><rect x={-16} y={-50} width={32} height={50} fill="#5a4634" /></g>
);

// ---------- Bausteine für „Rückwärts“ (Dick Fosbury, 1968) ----------
const JumpSet: React.FC<{ bar: number; fall?: number; x?: number }> = ({ bar, fall = 0, x = 640 }) => (
  <g>
    <rect x={x + 60} y={1420} width={380} height={130} rx={24} fill="#3f6fb0" /><rect x={x + 60} y={1420} width={380} height={30} rx={14} fill="#5a8fd0" />
    <rect x={x - 12} y={bar - 40} width={16} height={1550 - bar + 40} fill="#d9dde8" />
    <rect x={x + 30} y={bar - 60} width={16} height={1550 - bar + 60} fill="#aab0bf" />
    <g transform={`translate(0 ${fall * fall * (1500 - bar)}) rotate(${fall * 14} ${x} ${bar})`}><rect x={x - 70} y={bar - 6} width={190} height={12} rx={6} fill="#e23b2e" /><rect x={x - 10} y={bar - 6} width={60} height={12} fill="#f4f1ea" /></g>
  </g>
);
const Flopper: React.FC<{ x: number; y: number; rot: number; s?: number; shirt?: string }> = ({ x, y, rot, s = 1, shirt = "#f4f1ea" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-120 20 Q-60 -50 0 -50 Q70 -50 120 10" stroke={LIGHT} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M-40 -34 Q10 -62 70 -40" stroke={shirt} strokeWidth={64} fill="none" strokeLinecap="round" />
    <path d="M-90 -6 Q-60 -40 -30 -42" stroke="#22252e" strokeWidth={48} fill="none" strokeLinecap="round" />
    <circle cx={128} cy={-8} r={40} fill={LIGHT} /><path d="M104 -36 Q140 -64 166 -22 Q140 -40 104 -36 Z" fill="#3a3028" />
    <path d="M60 -50 Q110 -110 150 -90" stroke={LIGHT} strokeWidth={22} fill="none" strokeLinecap="round" />
  </g>
);
// Sprungablauf p 0..1: Anlauf, dann Flug rückwärts über die Latte auf die Matte
const FlopJump: React.FC<{ p: number; t: number; bar: number; x?: number; shirt?: string }> = ({ p, t, bar, x = 640, shirt }) => {
  if (p < 0.4) return <Runner x={lerp(-80, x - 190, p / 0.4)} y={1550} s={0.75} t={t} shirt={shirt} />;
  const q = clamp((p - 0.4) / 0.45);
  const fx = lerp(x - 170, x + 240, q), top = bar - 110;
  const fy = q < 0.5 ? lerp(1380, top, ease(q * 2) ** 0.7) : lerp(top, 1400, ((q - 0.5) * 2) ** 2);
  return <Flopper x={fx} y={fy} rot={lerp(-70, 170, q)} s={0.95} shirt={shirt} />;
};
const Crowd: React.FC<{ t: number; y?: number; laugh?: boolean }> = ({ t, y = 1290, laugh }) => (
  <g>
    <rect x={0} y={y - 150} width={W} height={160} fill="#2a3146" />
    {Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(${34 + i * 68} ${y - 30 - (i % 2) * 50 + (laugh ? Math.abs(Math.sin(t * 9 + i)) * -14 : 0)})`}><circle r={24} fill={i % 3 ? LIGHT : DARK} /><rect x={-26} y={22} width={52} height={50} rx={14} fill={["#7a4a3a", "#4a5a7a", "#5a6a4a", "#8a6a3a"][i % 4]} /></g>)}
  </g>
);

// ---------- Bausteine für „Ein Stein“ (Ferdinand Cheval, 1879–1912) ----------
const Stone: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r={90} fill="#ffd98a" opacity={glow * 0.35} />}
    <path d="M-44 0 Q-52 -30 -24 -40 Q-8 -64 18 -44 Q50 -46 46 -14 Q58 4 30 6 Z" fill="#b8a888" stroke="#8a7a5a" strokeWidth={5} />
    <path d="M-20 -24 q14 -10 26 0" stroke="#8a7a5a" strokeWidth={4} fill="none" />
  </g>
);
const Postman: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number; walk?: boolean }> = ({ x, y, s = 1, t, rot = 0, walk = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <Walker x={0} y={0} s={s} t={walk ? t : 0} skin={LIGHT} coat="#2f4a7a" hat />
    <g transform={`scale(${s})`}><rect x={-78} y={-300} width={70} height={84} rx={12} fill="#8a5a2a" /><path d="M-60 -300 L30 -400" stroke="#8a5a2a" strokeWidth={10} /></g>
  </g>
);
const PALACE: [number, number, number, number, string, number][] = [ // x, y(oben), w, h, Farbe, ab Baufortschritt
  [200, 1420, 680, 110, "#b8a888", 0.02], [220, 1320, 300, 100, "#c8b898", 0.12], [540, 1300, 320, 120, "#a89878", 0.2],
  [230, 1200, 120, 120, "#b8a888", 0.32], [400, 1180, 100, 140, "#a89878", 0.4], [580, 1160, 110, 140, "#c8b898", 0.48], [740, 1190, 110, 110, "#b8a888", 0.56],
  [250, 1080, 80, 120, "#c8b898", 0.66], [600, 1020, 70, 140, "#b8a888", 0.74], [760, 1090, 70, 100, "#a89878", 0.82],
];
const Palace: React.FC<{ b: number; dark?: boolean }> = ({ b, dark }) => (
  <g>
    {PALACE.map(([x, y, w, h, c, th], i) => b >= th ? <g key={i} opacity={clamp((b - th) / 0.05)}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={dark ? "#0b101c" : c} stroke={dark ? "#0b101c" : "#8a7a5a"} strokeWidth={4} />
      {!dark && h >= 110 && <path d={`M${x + w / 2 - 18} ${y + h} v-50 q18 -30 36 0 v50 Z`} fill="#5a4a3a" />}
    </g> : null)}
    {b >= 0.9 && [[290, 1080], [635, 1020], [795, 1090]].map(([x, y], i) => <path key={i} d={`M${x - 46} ${y} Q${x} ${y - 150} ${x + 46} ${y} Z`} fill={dark ? "#0b101c" : "#a89878"} stroke={dark ? "#0b101c" : "#8a7a5a"} strokeWidth={4} opacity={clamp((b - 0.9) / 0.06)} />)}
  </g>
);
const Garden: React.FC<{ t: number; dusk?: boolean }> = ({ t, dusk }) => (
  <g><DaySky t={t * 0.1} dusk={dusk} /><rect x={0} y={1500} width={W} height={H} fill={dusk ? "#3a4a34" : "#6a8a4a"} /><path d={`M0 1500 Q270 1440 540 1500 T${W} 1500 L${W} 1520 L0 1520 Z`} fill={dusk ? "#2a3a2a" : "#5a7a3a"} /></g>
);

// ---------- Bausteine für „Der verlorene Hase“ (Walt Disney, 1928) ----------
const Bunny: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; hop?: boolean }> = ({ x, y, s = 1, t, c = "#22252e", hop }) => (
  <g transform={`translate(${x} ${y - (hop ? Math.abs(Math.sin(t * 6)) * 40 : 0)}) scale(${s})`}>
    <ellipse cx={-22} cy={-150} rx={16} ry={60} fill={c} transform={`rotate(${-12 + Math.sin(t * 5) * 6} -22 -100)`} /><ellipse cx={22} cy={-150} rx={16} ry={60} fill={c} transform={`rotate(${12 - Math.sin(t * 5) * 6} 22 -100)`} />
    <circle cx={0} cy={-70} r={46} fill={c} /><ellipse cx={0} cy={10} rx={40} ry={50} fill={c} />
    <circle cx={-16} cy={-76} r={8} fill="#f4f1ea" /><circle cx={16} cy={-76} r={8} fill="#f4f1ea" /><path d="M-12 -52 Q0 -42 12 -52" stroke="#f4f1ea" strokeWidth={4} fill="none" />
    <ellipse cx={-26} cy={60} rx={24} ry={12} fill={c} /><ellipse cx={26} cy={60} rx={24} ry={12} fill={c} />
  </g>
);
const Sheet: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-190} y={-250} width={380} height={500} rx={8} fill="#f4f1ea" stroke="#c8c2b0" strokeWidth={5} />{children}</g>
);
const Studio: React.FC<{ t: number; dim?: boolean }> = ({ t, dim }) => (
  <g>
    <rect width={W} height={H} fill={dim ? "#2a2a3a" : "#4a3f36"} />
    <rect x={120} y={880} width={300} height={360} rx={10} fill={dim ? "#1c2540" : "#8fb8d8"} /><rect x={262} y={880} width={10} height={360} fill="#3a3028" /><rect x={120} y={1052} width={300} height={10} fill="#3a3028" />
    <rect x={0} y={1560} width={W} height={H} fill={dim ? "#1c1c28" : "#2f2822"} />
    <rect x={140} y={1500} width={800} height={50} rx={8} fill="#8a5a2a" /><rect x={180} y={1550} width={30} height={260} fill="#6a4420" /><rect x={870} y={1550} width={30} height={260} fill="#6a4420" />
    <circle cx={840} cy={1010} r={12 + Math.sin(t * 3) * 2} fill="#ffd98a" opacity={dim ? 0.3 : 0.9} /><rect x={836} y={860} width={8} height={140} fill="#22252e" />
  </g>
);
const Train: React.FC<{ x: number; y: number; t: number; flip?: boolean }> = ({ x, y, t, flip }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 14) * 3}) scale(${flip ? -1 : 1} 1)`}>
    <rect x={-620} y={-170} width={300} height={150} rx={14} fill="#6a3a3a" /><rect x={-300} y={-170} width={300} height={150} rx={14} fill="#6a3a3a" />
    {[-580, -480, -380, -260, -160, -60].map((wx, i) => <rect key={i} x={wx} y={-140} width={60} height={50} rx={6} fill="#ffd98a" />)}
    <rect x={20} y={-150} width={260} height={130} rx={16} fill="#22252e" /><rect x={20} y={-230} width={110} height={90} rx={10} fill="#22252e" /><rect x={210} y={-220} width={40} height={80} fill="#22252e" />
    {[0, 1, 2].map((i) => <circle key={i} cx={240 - i * 46 - ((t * 60) % 46)} cy={-250 - i * 44 - ((t * 60) % 46)} r={26 + i * 12} fill="#d9dde8" opacity={0.5 - i * 0.12} />)}
    {[-560, -380, -240, -60, 70, 220].map((wx, i) => <g key={i} transform={`translate(${wx} -10) rotate(${t * 500})`}><circle r={30} fill="#111" /><rect x={-4} y={-30} width={8} height={60} fill="#aab0bf" /></g>)}
  </g>
);

// ---------- Bausteine für „Alle achtundzwanzig“ (Shackleton, 1915–1916) ----------
const PolarSea: React.FC<{ t: number; storm?: boolean; night?: boolean; y?: number }> = ({ t, storm, night, y = 1380 }) => (
  <g>
    <rect width={W} height={H} fill={night ? "#141a2e" : storm ? "#3a4456" : "#8fb4cc"} />
    {!night && !storm && <circle cx={860} cy={520} r={70} fill="#f6f3e6" opacity={0.8} />}
    <rect x={0} y={y} width={W} height={H} fill={storm ? "#1c3350" : "#2a5a80"} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-200 + ((t * (storm ? 300 : 60) + i * 320) % 1500)} ${y + 60 + i * 110} q60 ${storm ? -60 : -16} 120 0 q60 ${storm ? 60 : 16} 120 0`} stroke="#cfe0f5" strokeWidth={6} fill="none" opacity={0.4} />)}
  </g>
);
const Floe: React.FC<{ x: number; y: number; w: number; t: number }> = ({ x, y, w, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.3 + x) * 5})`}><path d={`M${-w / 2} 0 L${-w / 2 + 30} -34 L${w / 2 - 40} -40 L${w / 2} -6 L${w / 2 - 20} 22 L${-w / 2 + 16} 24 Z`} fill="#eef4fa" stroke="#b8cfe0" strokeWidth={5} /></g>
);
const Ship: React.FC<{ x: number; y: number; s?: number; t: number; tilt?: number; sink?: number; c?: string }> = ({ x, y, s = 1, t, tilt = 0, sink = 0, c = "#3a2a22" }) => (
  <g transform={`translate(${x} ${y + sink * 420 + Math.sin(t * 1.6) * 4}) rotate(${tilt}) scale(${s})`}>
    {[-110, 0, 110].map((mx, i) => <g key={i}><rect x={mx - 6} y={-360 + i * 20} width={12} height={360 - i * 20} fill="#2a2018" /><rect x={mx - 70} y={-300 + i * 20} width={140} height={8} fill="#2a2018" /><rect x={mx - 56} y={-200 + i * 10} width={112} height={8} fill="#2a2018" /></g>)}
    <path d="M-230 -70 L250 -70 L300 -110 L210 20 L-190 20 Z" fill={c} /><rect x={-230} y={-78} width={480} height={12} fill="#8a6a3a" />
    <rect x={-60} y={-120} width={110} height={50} fill="#5a4634" />
  </g>
);
const Tiny: React.FC<{ x: number; y: number; t: number; wave?: boolean; c?: string }> = ({ x, y, t, wave, c = "#22252e" }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-9} y={-44} width={18} height={44} rx={8} fill={c} /><circle cx={0} cy={-56} r={12} fill={c} />{wave && <rect x={6} y={-74} width={7} height={34} rx={3} fill={c} transform={`rotate(${20 + Math.sin(t * 9 + x) * 25} 8 -44)`} />}</g>
);
const Lifeboat: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.4) * 12}) scale(${s})`}>
    <rect x={-5} y={-170} width={10} height={170} fill="#2a2018" /><path d="M5 -165 L110 -40 L5 -40 Z" fill="#e8e0cc" />
    <path d="M-130 -30 L130 -30 L96 26 L-96 26 Z" fill="#5a4634" />
    {[-70, -35, 0, 40, 75].map((px, i) => <circle key={i} cx={px} cy={-40} r={13} fill="#22252e" />)}
  </g>
);

// ---------- Bausteine für „Die letzte Nachricht“ (Vince Coleman, Halifax 1917) ----------
const Harbour: React.FC<{ t: number; dusk?: boolean; children?: React.ReactNode }> = ({ t, dusk, children }) => (
  <g>
    <DaySky t={t * 0.1} dusk={dusk} />
    <rect x={0} y={1400} width={W} height={H} fill={dusk ? "#22405a" : "#2f6a94"} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-200 + ((t * 50 + i * 320) % 1500)} ${1470 + i * 100} q60 -14 120 0 q60 14 120 0`} stroke="#cfe0f5" strokeWidth={5} fill="none" opacity={0.35} />)}
    {children}
  </g>
);
const Steamer: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; c?: string; fire?: boolean }> = ({ x, y, s = 1, t, flip, c = "#2a2d38", fire }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.5 + x) * 4}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-240 -70 L230 -70 L290 -100 L220 20 L-200 20 Z" fill={c} /><rect x={-240} y={-78} width={470} height={12} fill="#8a3a2a" />
    <rect x={-120} y={-150} width={200} height={80} fill="#d9dde8" /><rect x={-40} y={-240} width={50} height={96} fill="#111" /><rect x={-40} y={-226} width={50} height={16} fill="#e23b2e" />
    {!fire && [0, 1, 2].map((i) => <circle key={i} cx={-20 - i * 40 - ((t * 40) % 40)} cy={-270 - i * 40} r={24 + i * 10} fill="#d9dde8" opacity={0.45 - i * 0.1} />)}
    {fire && <Flames x={-200} y={-70} w={400} h={260} t={t} n={7} />}
    {fire && [0, 1, 2, 3].map((i) => <circle key={i} cx={-40 - i * 50 - ((t * 60) % 50)} cy={-330 - i * 70} r={50 + i * 22} fill="#1a1414" opacity={0.6 - i * 0.12} />)}
  </g>
);
const Pier: React.FC = () => (<g><rect x={0} y={1560} width={W} height={H} fill="#3a3f4a" /><rect x={0} y={1560} width={W} height={18} fill="#5a4634" /></g>);
const TeleKey: React.FC<{ x: number; y: number; s?: number; t: number; tap?: boolean }> = ({ x, y, s = 1, t, tap }) => {
  const d = tap ? (Math.sin(t * 16) > 0.2 ? 1 : 0) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-150} y={0} width={300} height={36} rx={8} fill="#5a4634" />
      <rect x={-110} y={-50 + d * 0} width={220} height={14} rx={6} fill="#d9a13a" transform={`rotate(${-6 + d * 6} 90 -43)`} />
      <circle cx={-100} cy={-66 + d * 22} r={26} fill="#22252e" /><rect x={84} y={-50} width={14} height={50} fill="#aab0bf" /><rect x={-104} y={-20 + d * 0} width={8} height={20} fill="#aab0bf" />
      {tap && d === 1 && <g stroke="#ffd98a" strokeWidth={6}><line x1={-150} y1={-90} x2={-180} y2={-120} /><line x1={-100} y1={-110} x2={-100} y2={-150} /><line x1={-50} y1={-90} x2={-20} y2={-120} /></g>}
    </g>
  );
};
const Morse: React.FC<{ t: number; y: number; x0?: number; x1?: number }> = ({ t, y, x0 = 0, x1 = W }) => (
  <g>
    <line x1={x0} y1={y} x2={x1} y2={y} stroke="#2a2d38" strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => { const p = ((t * 0.5 + i * 0.11) % 1); const dash = i % 3 === 1; return <rect key={i} x={lerp(x0, x1, p) - (dash ? 30 : 9)} y={y - 9} width={dash ? 60 : 18} height={18} rx={9} fill="#ffd98a" />; })}
  </g>
);

// ---------- Bausteine für „Der Schimmel“ (Alexander Fleming, 1928) ----------
const Lab: React.FC<{ t: number; dim?: boolean }> = ({ t, dim }) => (
  <g>
    <rect width={W} height={H} fill={dim ? "#26303a" : "#5a7078"} />
    <rect x={640} y={860} width={300} height={380} rx={10} fill={dim ? "#1c2540" : "#bfe0ee"} /><rect x={786} y={860} width={8} height={380} fill="#3a4a50" /><rect x={640} y={1046} width={300} height={8} fill="#3a4a50" />
    <rect x={100} y={980} width={380} height={16} fill="#3a4a50" />{[0, 1, 2, 3].map((i) => <rect key={i} x={130 + i * 90} y={980 - 90 - (i % 2) * 30} width={50} height={90 + (i % 2) * 30} rx={8} fill={["#8fc0a0", "#d9a13a", "#a0b8d8", "#c08a8a"][i]} opacity={0.8} />)}
    <rect x={0} y={1500} width={W} height={H} fill={dim ? "#1c242c" : "#3a4a50"} /><rect x={0} y={1500} width={W} height={40} fill="#d8d2c0" />
  </g>
);
const Dish: React.FC<{ x: number; y: number; s?: number; t: number; mold?: number; ring?: number; glow?: number; dust?: number }> = ({ x, y, s = 1, t, mold = 0, ring = 0, glow = 0, dust = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r={230} fill="#ffd98a" opacity={glow * 0.3} />}
    <circle r={180} fill="#e8e0b8" stroke="#f4f1ea" strokeWidth={16} />
    {Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = 30 + ((i * 53) % 130); const bx = Math.cos(a) * r, by = Math.sin(a) * r; const dm = Math.hypot(bx - 60, by + 50); return <circle key={i} cx={bx} cy={by} r={11} fill="#c8a03a" opacity={dm < 60 + ring * 110 ? 1 - clamp(ring * 2) : 1} />; })}
    {mold > 0 && <g transform={`translate(60 -50) scale(${mold})`}><circle r={54} fill="#7aa88a" /><circle r={36} fill="#9ac8a8" /><circle cx={-30} cy={30} r={22} fill="#7aa88a" /><circle cx={34} cy={24} r={18} fill="#7aa88a" /><circle r={14} fill="#eef4ee" /></g>}
    {ring > 0 && <circle cx={60} cy={-50} r={60 + ring * 110} fill="none" stroke="#ffd98a" strokeWidth={6} strokeDasharray="16 14" opacity={ring} transform={`rotate(${t * 30} 60 -50)`} />}
    {dust > 0 && <circle r={184} fill="#8a8a80" opacity={dust * 0.5} />}
  </g>
);

// ---------- Szenen ----------
export const FableScene: React.FC<{ fab: Fab; t: number; dur: number }> = ({ fab, t, dur }) => {
  const k = dur > 0 ? clamp(t / dur) : 0;
  const zoom = 1.0 + 0.07 * k;
  let body: React.ReactNode = null;
  const G = 1380; // Bodenlinie

  switch (fab.kind) {
    case "rat-notail": // Hook: eine Ratte ohne Schwanz, nah, schnuppert – dann dreht sie sich um und läuft los
      body = (
        <g>
          <Night t={t} moon={[800, 360]} />
          <City y={G - 40} t={t} dim={0.5} />
          <Ground y={G - 10} />
          <Rat x={lerp(520, 600, ease(k))} y={G + 240} s={1.9} t={t} tail={false} sniff />
          <Grate x={250} y={G + 430} t={t} eyes={3} />
        </g>
      );
      break;
    case "city": // Hanoi 1902: Villen oben, darunter der Kanal mit vielen Augen
      body = (
        <g>
          <Night t={t} moon={[240, 300]} />
          <City y={G - 200} t={t} />
          <Ground y={G - 170} c="#232a3d" />
          <rect x={0} y={G + 120} width={W} height={H} fill="#0b0e17" />
          <rect x={0} y={G + 100} width={W} height={34} fill="#394055" />
          {Array.from({ length: 14 }, (_, i) => {
            const ex = 70 + (i % 7) * 150 + (Math.floor(i / 7) * 60), ey = G + 220 + Math.floor(i / 7) * 150 + (i % 3) * 22;
            const on = clamp((t - 1.2 - i * 0.12) / 0.2), blink = Math.sin(t * 2.4 + i) > -0.8 ? 1 : 0.1;
            return <g key={i} opacity={on * blink}><circle cx={ex - 11} cy={ey} r={6} fill="#ffd23f" /><circle cx={ex + 11} cy={ey} r={6} fill="#ffd23f" /></g>;
          })}
          {fab.label && <Label text={fab.label} t={t - 0.2} y={470} />}
        </g>
      );
      break;
    case "bounty": { // Beamter hält eine Münze hoch, daneben ein Schwanz = 1 Cent
      const up = ease((t - 0.6) / 0.6);
      body = (
        <g>
          <Night t={t} moon={[860, 300]} warm />
          <City y={G - 60} t={t} dim={0.6} />
          <Ground y={G - 30} c="#3a2f33" />
          <Officer x={360} y={G + 330} s={1.15} t={t} arm={lerp(0, 150, up)} />
          <g opacity={clamp((t - 1.3) / 0.4)}>
            <CutTail x={640} y={G - 150} rot={-8} s={1.5} />
            <text x={790} y={G - 128} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={110} fill="#fff">=</text>
            <Coin x={920} y={G - 160} r={70} t={t} spin />
          </g>
        </g>
      );
      break;
    }
    case "pile": { // Schwänze stapeln sich, Münzen auch
      const n = Math.floor(lerp(0, 46, ease(k * 1.15)));
      const r = rng(5);
      body = (
        <g>
          <Night t={t} moon={[200, 320]} warm />
          <Ground y={G - 30} c="#3a2f33" />
          <rect x={90} y={G + 120} width={900} height={40} rx={10} fill="#5a4030" /><rect x={130} y={G + 160} width={30} height={260} fill="#4a3426" /><rect x={920} y={G + 160} width={30} height={260} fill="#4a3426" />
          {Array.from({ length: 46 }, (_, i) => {
            const px = 220 + r() * 330, py = G + 110 - Math.floor(i / 5) * 26 - r() * 10, rot = (r() - 0.5) * 70;
            return i < n ? <CutTail key={i} x={px} y={py} rot={rot} s={0.9} /> : null;
          })}
          {Array.from({ length: Math.floor(n / 3) }, (_, i) => <g key={`c${i}`} transform={`translate(${760 + (i % 3) * 78} ${G + 104 - Math.floor(i / 3) * 16})`}><ellipse rx={36} ry={12} fill="#d4af37" stroke="#8a6d12" strokeWidth={4} /></g>)}
          <Officer x={900} y={G + 110} s={0.62} t={t} arm={20} flip />
          <Hunter x={150} y={G + 110} s={0.62} t={t} arm={lerp(20, 90, Math.abs(Math.sin(t * 2.5)))} />
        </g>
      );
      break;
    }
    case "spot": { // Beamter starrt: eine lebende Ratte ohne Schwanz läuft über die Straße
      const rx = lerp(1250, -200, ease((t - 0.8) / Math.max(1.5, dur - 1.2)));
      body = (
        <g>
          <Night t={t} moon={[780, 300]} />
          <City y={G - 60} t={t} dim={0.5} />
          <Ground y={G - 30} />
          <Officer x={260} y={G + 250} s={1.0} t={t} shock={clamp((t - 1.4) / 0.3)} />
          <Rat x={rx} y={G + 420} s={1.25} t={t} tail={false} run={1} flip />
        </g>
      );
      break;
    }
    case "release": { // Jäger kniet am Kanal und lässt die Ratte ohne Schwanz frei; unten warten Junge mit Schwänzen
      const go = ease((t - 1.0) / 1.4);
      body = (
        <g>
          <Night t={t} moon={[230, 320]} />
          <Ground y={G - 30} />
          <Hunter x={250} y={G + 150} s={1.05} t={t} arm={lerp(60, 20, go)} kneel />
          <CutTail x={420} y={G + 40} rot={lerp(-20, 10, go)} s={1.1} />
          <Grate x={760} y={G + 330} t={t} eyes={4} />
          <g opacity={1 - clamp((go - 0.85) / 0.15)}><Rat x={lerp(430, 760, go)} y={lerp(G + 190, G + 330, go)} s={lerp(0.95, 0.55, go)} t={t} tail={false} run={go > 0 && go < 1 ? 1 : 0} /></g>
          {[0, 1, 2].map((i) => <g key={i} opacity={clamp((t - 2.6 - i * 0.35) / 0.4)}><Rat x={620 + i * 150} y={G + 500 + (i % 2) * 34} s={0.42} t={t + i} baby c="#a3a5ad" /></g>)}
        </g>
      );
      break;
    }
    case "farm": { // Rattenfarm: Käfige, es werden immer mehr
      const n = Math.floor(lerp(2, 12, ease(k * 1.2)));
      body = (
        <g>
          <Night t={t} moon={[840, 280]} warm />
          <path d={`M0 ${G - 120} L260 ${G - 300} L560 ${G - 150} L820 ${G - 330} L${W} ${G - 180} L${W} ${G} L0 ${G} Z`} fill="#141a2a" />
          <Ground y={G - 30} c="#33302c" />
          {Array.from({ length: 12 }, (_, i) => {
            const cx = 150 + (i % 4) * 260, cy = G + 150 + Math.floor(i / 4) * 170;
            return i < n ? (
              <g key={i} opacity={easeOut((k * 12 * 1.2 - i + 2) / 1.5)}>
                <Rat x={cx - 6} y={cy + 30} s={0.34} t={t + i} flip={i % 2 === 0} />
                <rect x={cx - 100} y={cy - 70} width={200} height={110} rx={10} fill="none" stroke="#b89a5a" strokeWidth={8} />
                {[-60, -20, 20, 60].map((b) => <line key={b} x1={cx + b} y1={cy - 70} x2={cx + b} y2={cy + 40} stroke="#b89a5a" strokeWidth={5} />)}
              </g>
            ) : null;
          })}
        </g>
      );
      break;
    }
    case "plane-fly": { // Hook: Bomber im Flug, Leuchtspur zischt vorbei, ein Treffer nach dem anderen
      const n = Math.floor(lerp(3, 24, clamp(t / Math.max(1.5, dur - 0.4))));
      body = (
        <g>
          <DaySky t={t} dusk />
          {Array.from({ length: 9 }, (_, i) => {
            const ph = ((t * 2.6 + i * 0.37) % 1), tx = 140 + ((i * 271) % 800);
            return <line key={i} x1={tx} y1={lerp(-100, H + 200, ph)} x2={tx + 26} y2={lerp(-100, H + 200, ph) + 150} stroke="#ffd98a" strokeWidth={7} strokeLinecap="round" opacity={0.85} />;
          })}
          <Plane x={540 + Math.sin(t * 1.3) * 26} y={1240 + Math.sin(t * 2.1) * 14} s={1.5} rot={Math.sin(t * 1.3) * 3} t={t} holes={n} />
          {n < 24 && <circle cx={540 + HOLES[Math.min(23, n)][0] * 1.5} cy={1240 + HOLES[Math.min(23, n)][1] * 1.5} r={50 * (1 - ((t * 7) % 1))} fill="#fff" opacity={0.8} />}
        </g>
      );
      break;
    }
    case "return": // 1943: drei zerschossene Bomber auf dem Heimweg
      body = (
        <g>
          <DaySky t={t} speed={0.6} />
          <Plane x={540} y={lerp(1560, 1380, k)} s={1.05} t={t} holes={24} />
          <Plane x={250} y={lerp(1150, 980, k)} s={0.6} t={t + 1} holes={15} />
          <Plane x={840} y={lerp(1060, 880, k)} s={0.6} t={t + 2} holes={19} />
          {fab.label && <Label text={fab.label} t={t - 0.2} y={470} />}
        </g>
      );
      break;
    case "count": { // im Hangar: Offizier zeigt auf die Treffer, Kreise markieren Flügel und Rumpf
      const m = clamp((t - 1.2) / 0.5);
      body = (
        <g>
          <Hangar />
          <Plane x={540} y={1250} s={1.45} t={0} holes={Math.floor(lerp(0, 24, clamp(t / 1.6)))} />
          {[[205, 1300, 190], [875, 1300, 190], [540, 1400, 150]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r * easeOut((t - 1.6 - i * 0.5) / 0.4)} fill="none" stroke="#ffd23f" strokeWidth={9} strokeDasharray="26 16" opacity={clamp((t - 1.6 - i * 0.5) / 0.2)} />)}
          <Man x={190} y={1880} s={0.8} t={t} coat="#5a6a3a" cap arm={lerp(10, 120, m)} />
        </g>
      );
      break;
    }
    case "armor": // der Plan: Panzerplatten genau dort, wo die Löcher sind
      body = (
        <g>
          <Hangar />
          <Plane x={540} y={1250} s={1.45} t={0} holes={24} armor={t > 1.0 ? "body" : undefined} />
          {t > 1.0 && t < 1.25 && <rect width={W} height={H} fill="#fff" opacity={0.5 * (1 - (t - 1.0) / 0.25)} />}
          <Man x={190} y={1880} s={0.8} t={t} coat="#5a6a3a" cap arm={120} />
        </g>
      );
      break;
    case "wald": { // der Mathematiker schüttelt den Kopf; ein rotes X über dem Plan
      const xk = easeOut((t - 1.0) / 0.35);
      body = (
        <g>
          <Hangar />
          <Plane x={640} y={1180} s={1.1} t={0} holes={24} armor="body" />
          <g opacity={clamp((t - 1.0) / 0.15)} stroke="#e23b2e" strokeWidth={34} strokeLinecap="round"><line x1={640 - 300 * xk} y1={1180 - 300 * xk} x2={640 + 300 * xk} y2={1180 + 300 * xk} /><line x1={640 + 300 * xk} y1={1180 - 300 * xk} x2={640 - 300 * xk} y2={1180 + 300 * xk} /></g>
          <Man x={230} y={1890} s={1.0} t={t} coat="#2f3340" glasses shake={t > 0.5 && t < 2.2} />
        </g>
      );
      break;
    }
    case "lost": // die Flugzeuge, die fehlen: nur Umrisse, getroffen am Motor
      body = (
        <g>
          <Night t={t} moon={[860, 300]} />
          <rect x={0} y={1500} width={W} height={H} fill="#0b101c" />
          <g opacity={clamp(1.6 - t)}><Plane x={540} y={1180} s={1.25} t={t} holes={24} /></g>
          <g opacity={clamp((t - 1.2) / 0.6)}>
            <Plane x={540} y={1180} s={1.25} t={t} ghost engineHits={t > 3.2} />
            <Plane x={210} y={720} s={0.5} t={t} ghost engineHits={t > 3.6} />
            <Plane x={860} y={760} s={0.5} t={t} ghost engineHits={t > 3.9} />
          </g>
        </g>
      );
      break;
    case "fix": // die Lösung: Panzerung an den Motoren – der Bomber fliegt weiter
      body = (
        <g>
          <DaySky t={t} speed={0.8} />
          <Plane x={540} y={lerp(1420, 1180, ease(k))} s={1.45} t={t} holes={10} armor="engines" />
        </g>
      );
      break;
    case "missing": { // Lehre: eine Reihe zurückgekehrter Flugzeuge – dazwischen die, die fehlen
      body = (
        <g>
          <Night t={t} moon={[540, 330]} />
          <rect x={0} y={1560} width={W} height={H} fill="#0b101c" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const gx = 200 + (i % 3) * 340, gy = 880 + Math.floor(i / 3) * 420, gh = i === 1 || i === 3 || i === 5;
            return <g key={i} opacity={gh ? clamp((t - 1.4 - i * 0.2) / 0.6) : 1}><Plane x={gx} y={gy} s={0.48} t={t + i} holes={gh ? 0 : 20} ghost={gh} /></g>;
          })}
        </g>
      );
      break;
    }
    case "alarm": // Hook: fünf Raketen auf dem Schirm, der Offizier sitzt davor und rührt sich nicht
      body = <ControlRoom t={t} alarm n={5}><Man x={540} y={1900} s={1.15} t={t} coat="#4a5a3a" cap /></ControlRoom>;
      break;
    case "bunker": // 1983: Bunker bei Nacht im Schnee, Radarschüssel dreht sich
      body = (
        <g>
          <Night t={t} moon={[820, 320]} />
          <path d={`M0 1260 L220 1120 L460 1230 L720 1090 L${W} 1220 L${W} ${H} L0 ${H} Z`} fill="#121a2c" />
          <rect x={0} y={1420} width={W} height={H} fill="#dfe6f2" />
          <path d="M260 1430 Q540 1200 820 1430 Z" fill="#2a3246" /><rect x={470} y={1340} width={140} height={90} fill="#0c1018" /><rect x={500} y={1360} width={80} height={70} fill="#ffcf7a" opacity={0.8} />
          <rect x={690} y={1150} width={14} height={190} fill="#6b7386" />
          <g transform={`translate(697 1150) scale(${Math.cos(t * 1.2)} 1)`}><path d="M-90 -40 Q0 40 90 -40 Z" fill="#aab3c6" /><line x1={0} y1={-10} x2={0} y2={-70} stroke="#aab3c6" strokeWidth={6} /></g>
          {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 137 + t * 30) % W} cy={(i * 211 + t * (90 + (i % 5) * 20)) % H} r={3 + (i % 3)} fill="#fff" opacity={0.7} />)}
          {fab.label && <Label text={fab.label} t={t - 0.2} y={520} />}
        </g>
      );
      break;
    case "five": // die Sirene heult: erst eine Rakete, dann fünf
      body = <ControlRoom t={t} alarm={t > 0.8} n={t < 0.8 ? 0 : t < 3.6 ? 1 : Math.min(5, 1 + Math.floor((t - 3.6) / 0.35))}><Man x={300} y={1900} s={0.95} t={t} coat="#4a5a3a" cap shake={t > 1 && t < 2} /></ControlRoom>;
      break;
    case "phone": { // seine Aufgabe: melden – der Hörer liegt bereit, die Uhr läuft
      const sec = Math.floor(t * 4);
      body = (
        <ControlRoom t={t} alarm n={5}>
          <Man x={300} y={1900} s={0.95} t={t} coat="#4a5a3a" cap arm={lerp(0, 70, ease((t - 0.6) / 0.8))} />
          <g transform="translate(760 1560)"><rect x={-150} y={-60} width={300} height={170} rx={24} fill="#b3122e" /><rect x={-170} y={-110} width={340} height={56} rx={28} fill="#7a0c1e" transform={`rotate(${Math.sin(t * 14) * 3})`} /><circle cx={0} cy={30} r={46} fill="#1a0b0b" /><circle cx={0} cy={30} r={12} fill="#b3122e" /></g>
          <text x={760} y={1300} textAnchor="middle" fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={90} fill="#ffd23f">00:{String(sec % 60).padStart(2, "0")}</text>
        </ControlRoom>
      );
      break;
    }
    case "logic": { // fünf Raketen? Wer angreift, schickt Hunderte
      const m = Math.floor(lerp(0, 120, ease((t - 2.2) / 1.6)));
      body = (
        <g>
          <rect width={W} height={H} fill="#0c1018" />
          {[0, 1, 2, 3, 4].map((i) => <Missile key={i} x={260 + i * 140} y={620} s={1.8} c="#e23b2e" />)}
          <text x={540} y={800} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={120} fill="#fff">5</text>
          <line x1={120} y1={900} x2={960} y2={900} stroke="#ffffff" strokeWidth={4} opacity={0.2} />
          {Array.from({ length: m }, (_, i) => <Missile key={`h${i}`} x={110 + (i % 15) * 61} y={1010 + Math.floor(i / 15) * 86} s={0.75} c="#8a93a6" />)}
          <Man x={540} y={1960} s={0.6} t={t} coat="#4a5a3a" cap />
        </g>
      );
      break;
    }
    case "wait": // er meldet Fehlalarm – und wartet. Der Schirm bleibt leer, draußen bleibt es still
      body = (
        <ControlRoom t={t} clear={t > 1.2} alarm={t < 1.2} n={t < 1.2 ? 5 : 0}>
          <Man x={300} y={1900} s={0.95} t={t} coat="#4a5a3a" cap />
          <g transform="translate(780 1250)"><circle r={120} fill="#0c1018" stroke="#dfe6f5" strokeWidth={10} /><line x1={0} y1={0} x2={0} y2={-84} stroke="#dfe6f5" strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 60})`} /><line x1={0} y1={0} x2={50} y2={0} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" /></g>
        </ControlRoom>
      );
      break;
    case "sun": // der Grund: Sonnenlicht auf Wolken, vom Satelliten für Raketen gehalten
      body = (
        <g>
          <Night t={t} moon={[-300, -300]} />
          <circle cx={900} cy={380} r={140} fill="#ffe9a8" /><circle cx={900} cy={380} r={260} fill="#ffe9a8" opacity={0.15} />
          <g transform={`translate(${lerp(200, 300, k)} 620) rotate(-18)`}><rect x={-50} y={-34} width={100} height={68} rx={10} fill="#aab3c6" /><rect x={-190} y={-22} width={130} height={44} fill="#3a5a9a" /><rect x={60} y={-22} width={130} height={44} fill="#3a5a9a" /><circle cx={0} cy={44} r={16} fill="#dfe6f5" /></g>
          <path d={`M900 380 L${lerp(420, 520, k)} 1150 L${lerp(280, 380, k)} 660`} fill="none" stroke="#ffe9a8" strokeWidth={10} opacity={0.5 + 0.4 * Math.sin(t * 6)} strokeDasharray="30 18" />
          {[[240, 1180, 1.3], [620, 1260, 1.6], [900, 1160, 1.1]].map(([cx, cy, sc], i) => <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`}><ellipse rx={170} ry={50} fill="#dfe6f2" /><ellipse cx={80} cy={-34} rx={110} ry={44} fill="#fff" /><ellipse cx={-70} cy={-22} rx={90} ry={36} fill="#f4f7fb" /></g>)}
          <circle cx={lerp(420, 520, k)} cy={1150} r={30 + 16 * Math.sin(t * 6)} fill="#fff" opacity={0.9} />
          <path d={`M0 1500 Q540 1380 ${W} 1500 L${W} ${H} L0 ${H} Z`} fill="#18305a" />
        </g>
      );
      break;
    case "saved": // Lehre: die Stadt steht noch, der Mann geht nach Hause
      body = (
        <g>
          <Night t={t} moon={[540, 420]} />
          <City y={1420} t={t} />
          <rect x={0} y={1420} width={W} height={H} fill="#0b101c" />
          <Man x={lerp(700, 560, k)} y={1900} s={0.9} t={t} coat="#101622" cap flip />
        </g>
      );
      break;
    case "wash-bars": // Hook: der Arzt wäscht sich die Hände – dann fallen Gitterstäbe vor ihn
      body = (
        <g>
          <Ward />
          <Man x={540} y={1660} s={1.15} t={t} coat="#efeadb" glasses />
          <Bowl x={540} y={1560} s={1.25} t={t} hands />
          <Bars k={(t - 2.4) / 0.7} />
        </g>
      );
      break;
    case "wards": { // zwei Stationen: bei den Ärzten sterben viel mehr Mütter als bei den Hebammen
      const d = (i: number, lim: number) => (i < lim ? clamp((t - 2.2 - i * 0.5) / 0.4) : 0);
      body = (
        <g>
          <Ward />
          <rect x={530} y={300} width={20} height={1400} fill="#0f141c" />
          <text x={270} y={760} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={70} fill="#dfe6f5">ÄRZTE</text>
          <text x={810} y={760} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={70} fill="#dfe6f5">HEBAMMEN</text>
          {[0, 1, 2, 3].map((i) => <Bed key={`a${i}`} x={270} y={960 + i * 190} s={0.9} dead={d(i, 3)} />)}
          {[0, 1, 2, 3].map((i) => <Bed key={`b${i}`} x={810} y={960 + i * 190} s={0.9} dead={i === 3 ? clamp((t - 4.4) / 0.4) : 0} />)}
          {fab.label && <Label text={fab.label} t={t - 0.2} y={480} />}
        </g>
      );
      break;
    }
    case "morgue": { // vom Leichensaal direkt ans Bett – ohne Händewaschen
      const go = ease((t - 1.6) / 2.2);
      body = (
        <g>
          <Ward />
          <rect x={60} y={1380} width={330} height={26} rx={8} fill="#6b7386" /><rect x={90} y={1406} width={20} height={150} fill="#6b7386" /><rect x={340} y={1406} width={20} height={150} fill="#6b7386" />
          <rect x={80} y={1320} width={290} height={64} rx={26} fill="#3a3f4a" />
          <Bed x={830} y={1560} s={1.05} />
          <Man x={lerp(330, 640, go)} y={1700} s={1.0} t={t} coat="#efeadb" arm={lerp(20, 80, go)} />
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={lerp(330, 640, go) + 100 + Math.sin(t * 5 + i) * 26} cy={1470 + Math.cos(t * 4 + i * 2) * 26} r={9} fill="#7bd23f" opacity={0.85} />)}
        </g>
      );
      break;
    }
    case "bowl": // die Lösung: eine Schüssel Chlorwasser
      body = (
        <g>
          <Ward />
          <rect x={160} y={1420} width={760} height={30} rx={8} fill="#5a4030" /><rect x={200} y={1450} width={26} height={240} fill="#4a3426" /><rect x={854} y={1450} width={26} height={240} fill="#4a3426" />
          <Bowl x={540} y={1290} s={1.7} t={t} hands />
          <rect x={390} y={520} width={300} height={110} rx={14} fill="#efeadb" /><text x={540} y={598} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={70} fill="#15171c">CHLOR</text>
        </g>
      );
      break;
    case "drop": { // die Todesfälle sinken von rund 18 auf rund 2 von 100
      const h = lerp(760, 90, ease((t - 0.7) / 1.4));
      body = (
        <g>
          <rect width={W} height={H} fill="#141a23" />
          <line x1={150} y1={1500} x2={930} y2={1500} stroke="#dfe6f5" strokeWidth={6} />
          <rect x={390} y={1500 - h} width={300} height={h} rx={12} fill={h > 300 ? "#e23b2e" : "#39d353"} />
          <text x={540} y={1500 - h - 40} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={150} fill="#fff">{Math.round(lerp(18, 2, ease((t - 0.7) / 1.4)))}</text>
          <text x={540} y={1610} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={54} fill="#dfe6f5">VON 100 MÜTTERN</text>
        </g>
      );
      break;
    }
    case "mock": // die Kollegen schütteln den Kopf
      body = (
        <g>
          <Ward />
          {[220, 540, 860].map((x, i) => <Man key={x} x={x} y={1720} s={1.0} t={t + i} coat={["#2f3340", "#3a2f33", "#2a3a50"][i]} shake glasses={i === 1} flip={i === 2} />)}
          <Man x={540} y={1960} s={0.5} t={t} coat="#efeadb" glasses />
        </g>
      );
      break;
    case "asylum": // 1865: allein hinter Gittern
      body = (
        <g>
          <rect width={W} height={H} fill="#0c1018" />
          <rect x={330} y={520} width={420} height={420} rx={20} fill="#18233f" /><circle cx={640} cy={640} r={50} fill="#f6f3e6" />
          <Man x={540} y={1780} s={1.05} t={t} coat="#8a8f9a" glasses />
          <Bars k={1} />
          {fab.label && <Label text={fab.label} t={t - 0.2} y={380} />}
        </g>
      );
      break;
    case "today": // heute waschen sich alle die Hände
      body = (
        <g>
          <rect width={W} height={H} fill="#22344a" /><rect x={0} y={1500} width={W} height={H} fill="#1a2838" />
          {[230, 540, 850].map((x, i) => <g key={x}><Man x={x} y={1640} s={0.85} t={t + i} coat={["#efeadb", "#9fc4e0", "#efeadb"][i]} cap={false} glasses={i === 2} /><Bowl x={x} y={1560} s={0.8} t={t + i} hands /></g>)}
        </g>
      );
      break;
    case "emu-run": // Hook: Emus rennen durchs Bild, Leuchtspur zischt daneben
      body = (
        <g>
          <Field t={t} />
          {Array.from({ length: 7 }, (_, i) => { const ph = (t * 3.2 + i * 0.31) % 1; return <line key={i} x1={lerp(-100, W + 100, ph)} y1={1160 + i * 70} x2={lerp(-100, W + 100, ph) + 130} y2={1160 + i * 70} stroke="#fff3c0" strokeWidth={8} strokeLinecap="round" opacity={0.9} />; })}
          {[0, 1, 2, 3, 4].map((i) => <Emu key={i} x={((1300 - t * (330 + i * 60) + i * 260) % 1500 + 1500) % 1500 - 200} y={1460 + i * 100} s={0.75 + i * 0.12} t={t + i} run flip />)}
        </g>
      );
      break;
    case "emu-field": // 1932: Emus fressen die Weizenfelder leer
      body = (
        <g>
          <Field t={t} eaten={clamp(t / Math.max(2, dur)) * 0.9} />
          {Array.from({ length: 11 }, (_, i) => <Emu key={i} x={110 + (i % 4) * 280 + (Math.floor(i / 4) % 2) * 120} y={1340 + Math.floor(i / 4) * 210} s={0.62} t={t + i * 0.7} eat flip={i % 2 === 0} />)}
          {fab.label && <Label text={fab.label} t={t - 0.2} y={540} />}
        </g>
      );
      break;
    case "army": // drei Soldaten, zwei Maschinengewehre
      body = (
        <g>
          <Field t={t} />
          {[250, 540, 830].map((x, i) => <g key={x} opacity={clamp((t - 0.15 - i * 0.3) / 0.3)}><Man x={x} y={1700} s={0.85} t={t + i} coat="#6a7a4a" cap /></g>)}
          {[395, 685].map((x, i) => <g key={x} opacity={clamp((t - 2.6 - i * 0.6) / 0.3)}><MGun x={x} y={1790} s={1.0} t={t} /></g>)}
        </g>
      );
      break;
    case "plan": // der Plan: alle dicht zusammen, ein Zielkreis
      body = (
        <g>
          <Field t={t} />
          {Array.from({ length: 9 }, (_, i) => <Emu key={i} x={360 + (i % 3) * 160} y={1300 + Math.floor(i / 3) * 110} s={0.5} t={t + i} flip={i % 2 === 0} />)}
          <circle cx={530} cy={1300} r={300 * easeOut((t - 0.8) / 0.5)} fill="none" stroke="#e23b2e" strokeWidth={10} strokeDasharray="30 18" />
          <line x1={540} y1={1720} x2={540} y2={1560} stroke="#e23b2e" strokeWidth={8} strokeDasharray="20 14" opacity={clamp((t - 1.4) / 0.3)} />
          <MGun x={500} y={1840} s={1.2} t={t} />
        </g>
      );
      break;
    case "scatter": { // beim ersten Schuss rennen alle auseinander, der Wagen holpert hinterher
      const go = clamp((t - 0.6) / Math.max(1.5, dur - 0.8));
      body = (
        <g>
          <Field t={t} />
          {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 + 0.4; return <Emu key={i} x={540 + Math.cos(a) * (60 + go * 900)} y={1420 + Math.sin(a) * (40 + go * 420)} s={0.55} t={t + i} run={go > 0} flip={Math.cos(a) < 0} />; })}
          <Truck x={lerp(-260, 420, go)} y={1800} s={0.9} t={t} />
          <MGun x={880} y={1860} s={0.9} t={t} fire={t < 2.2} />
        </g>
      );
      break;
    }
    case "leave": // die Armee zieht ab, ein Emu schaut hinterher
      body = (
        <g>
          <Field t={t} dusk />
          <Truck x={lerp(520, 1400, ease(k))} y={1420} s={0.6} t={t} />
          {[0, 1, 2].map((i) => <Man key={i} x={lerp(300 + i * 120, 1300 + i * 120, ease(k))} y={1500} s={0.5} t={t + i} coat="#6a7a4a" cap />)}
          <Emu x={300} y={1880} s={1.5} t={t} />
        </g>
      );
      break;
    case "tally": { // von 20.000 fehlen keine 1.000
      const n = Math.round(lerp(20000, 19014, ease((t - 0.6) / 1.6)));
      body = (
        <g>
          <rect width={W} height={H} fill="#141a23" />
          <text x={540} y={620} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={190} fill="#fff">{n.toLocaleString("de-DE")}</text>
          <text x={540} y={710} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={54} fill="#dfe6f5">EMUS SIND NOCH DA</text>
          {Array.from({ length: 20 }, (_, i) => <g key={i} opacity={i === 19 ? 1 - clamp((t - 1.4) / 0.6) * 0.8 : 1}><Emu x={110 + (i % 5) * 215} y={1180 + Math.floor(i / 5) * 210} s={0.42} t={t + i} flip={i % 2 === 0} c={i === 19 ? "#3a3f4a" : undefined} /></g>)}
        </g>
      );
      break;
    }
    case "emu-win": // die Sieger: ein Emu groß vor der Abendsonne
      body = (
        <g>
          <Field t={t} dusk />
          <circle cx={540} cy={900} r={lerp(240, 270, k)} fill="#ffb347" opacity={0.9} />
          <Emu x={500} y={1500} s={1.9} t={t} c="#2a2018" />
          <Emu x={170} y={1700} s={0.8} t={t + 1} c="#2a2018" flip /><Emu x={900} y={1720} s={0.8} t={t + 2} c="#2a2018" />
        </g>
      );
      break;
    case "bus-sit": { // Hook: fahrender Bus, eine Frau sitzt am Fenster – die anderen Plätze leeren sich
      const gone = clamp((t - 1.6) / 1.2);
      body = (
        <g>
          <DaySky t={t * 0.15} dusk />
          <g transform={`translate(${-t * 60} 0)`}><City y={1260} t={t} dim={0.6} /></g>
          <Road t={t} y={1500} speed={520} />
          <BusSide x={500} y={1560} s={1.5} t={t} drive riders={[{ seat: 2, skin: DARK, coat: "#4a5a7a", hat: true, glasses: true }, ...(gone < 1 ? [{ seat: 0, skin: DARK, coat: "#7a4a3a" }, { seat: 4, skin: LIGHT, coat: "#8a8f9a" }] : [])]} />
        </g>
      );
      break;
    }
    case "bus-rule": // 1955: hinten und vorn
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Road t={t} y={1500} />
          <BusSide x={540} y={1520} s={1.12} t={t} zones riders={[{ seat: 0, skin: DARK, coat: "#7a4a3a" }, { seat: 1, skin: DARK, coat: "#4a5a7a", hat: true }, { seat: 2, skin: DARK, coat: "#5a6a4a" }, { seat: 3, skin: LIGHT, coat: "#8a8f9a" }, { seat: 4, skin: LIGHT, coat: "#b0a080", hat: true }]} />
          <g opacity={clamp((t - 2.4) / 0.4)} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={60} textAnchor="middle">
            <text x={300} y={1700} fill="#dfe6f5">HINTEN</text><text x={820} y={1700} fill="#ffd98a">VORN</text>
            <line x1={612} y1={1120} x2={612} y2={1720} stroke="#e23b2e" strokeWidth={8} strokeDasharray="22 16" />
          </g>
          {fab.label && <Label text={fab.label} t={t - 0.2} y={540} />}
        </g>
      );
      break;
    case "bus-driver": // der Fahrer verlangt den Platz
      body = (
        <g>
          <rect width={W} height={H} fill="#22344a" />
          {[90, 410, 730].map((wx) => <rect key={wx} x={wx} y={960} width={260} height={300} rx={24} fill="#9fc4e0" opacity={0.5} />)}
          <rect x={0} y={1640} width={W} height={H} fill="#1a2838" />
          <Seated x={760} y={1640} s={1.05} t={t} />
          <g opacity={clamp((t - 0.9) / 0.3)}><Man x={lerp(-120, 290, easeOut((t - 0.9) / 0.7))} y={1700} s={1.0} t={t} coat="#3a4a3a" cap arm={clamp((t - 1.9) / 0.4) * 62 + Math.sin(t * 8) * 4} /></g>
        </g>
      );
      break;
    case "bus-no": // „Nein.“
      body = (
        <g>
          <rect width={W} height={H} fill="#16202e" />
          <rect x={140} y={920} width={800} height={520} rx={40} fill="#9fc4e0" opacity={0.25} />
          <rect x={0} y={1700} width={W} height={H} fill="#101823" />
          <Seated x={520} y={1700} s={1.5} t={t} />
          <text x={540} y={560} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={300} fill="#ffd98a" opacity={clamp((k - 0.72) / 0.05)}>NEIN</text>
        </g>
      );
      break;
    case "bus-empty": { // verhaftet – dann leere Busse, alle gehen zu Fuß
      const jail = t < 1.5;
      body = jail ? (
        <g>
          <rect width={W} height={H} fill="#0c1018" />
          <Seated x={520} y={1700} s={1.3} t={t} />
          <Bars k={easeOut(t / 0.4)} />
        </g>
      ) : (
        <g>
          <DaySky t={t * 0.1} />
          <Road t={t} y={1320} />
          <BusSide x={lerp(-500, 1500, clamp((t - 1.5) / Math.max(3, dur - 1.5)))} y={1340} s={0.8} t={t} drive />
          <rect x={0} y={1560} width={W} height={H} fill="#3a3f4a" />
          {Array.from({ length: 7 }, (_, i) => <Walker key={i} x={((1300 - (t - 1.5) * 150 - i * 210) % 1500 + 1500) % 1500 - 200} y={1760 + (i % 2) * 90} s={0.62 + (i % 2) * 0.1} t={t + i * 0.4} coat={["#4a5a7a", "#7a4a3a", "#5a6a4a", "#8a6a3a"][i % 4]} hat={i % 3 === 0} flip />)}
        </g>
      );
      break;
    }
    case "walk-days": { // 381 Tage zu Fuß, bei Regen und Hitze
      const n = Math.round(lerp(1, 381, ease((t - 0.3) / Math.max(2.5, dur - 1.2))));
      const rain = k < 0.5;
      body = (
        <g>
          <DaySky t={t * 0.1} dusk={rain} />
          {!rain && <circle cx={860} cy={960} r={110} fill="#ffcf5a" />}
          <rect x={0} y={1560} width={W} height={H} fill="#3a3f4a" />
          {rain && Array.from({ length: 40 }, (_, i) => { const ry = ((i * 97 + t * 1400) % 1100) + 880; return <line key={i} x1={(i * 173) % W} y1={ry} x2={(i * 173) % W - 16} y2={ry + 50} stroke="#cfe0f5" strokeWidth={4} opacity={0.5} />; })}
          {Array.from({ length: 6 }, (_, i) => <Walker key={i} x={((1300 - t * 150 - i * 250) % 1500 + 1500) % 1500 - 200} y={1760 + (i % 2) * 90} s={0.7 + (i % 2) * 0.1} t={t + i * 0.4} coat={["#4a5a7a", "#7a4a3a", "#5a6a4a", "#8a6a3a"][i % 4]} hat={i % 3 === 0} flip />)}
          <text x={540} y={560} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={260} fill="#fff">{n}</text>
          <text x={540} y={650} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={60} letterSpacing={8} fill="#ffd98a">TAGE</text>
        </g>
      );
      break;
    }
    case "court": { // das höchste Gericht entscheidet
      const hit = clamp((t - 1.6) / 0.25);
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <rect x={0} y={1640} width={W} height={H} fill="#55606e" />
          <path d="M140 1090 L540 900 L940 1090 Z" fill="#efeadb" /><rect x={140} y={1090} width={800} height={50} fill="#d8d2c0" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={180 + i * 140} y={1140} width={60} height={440} rx={10} fill="#efeadb" />)}
          <rect x={110} y={1580} width={860} height={70} fill="#d8d2c0" />
          <g transform={`translate(540 1760) rotate(${lerp(-50, 0, hit)} 160 0)`}><rect x={-150} y={-50} width={170} height={100} rx={22} fill="#6a4632" /><rect x={10} y={-12} width={260} height={24} rx={12} fill="#8a5e42" /></g>
          <rect x={300} y={1818} width={300} height={36} rx={14} fill="#3a2a1e" />
          {hit >= 1 && <circle cx={450} cy={1800} r={lerp(40, 260, clamp((t - 1.85) / 0.5))} fill="none" stroke="#ffd98a" strokeWidth={10} opacity={1 - clamp((t - 1.85) / 0.5)} />}
        </g>
      );
      break;
    }
    case "bus-front": // Schluss: sie sitzt vorn am Fenster, der Bus fährt in die Abendsonne
      body = (
        <g>
          <DaySky t={t * 0.15} dusk />
          <circle cx={780} cy={1000} r={lerp(170, 195, k)} fill="#ffb347" opacity={0.9} />
          <Road t={t} y={1500} speed={420} />
          <BusSide x={lerp(420, 520, ease(k))} y={1560} s={1.35} t={t} drive riders={[{ seat: 4, skin: DARK, coat: "#4a5a7a", hat: true, glasses: true }, { seat: 1, skin: LIGHT, coat: "#8a8f9a" }, { seat: 2, skin: DARK, coat: "#7a4a3a" }]} />
        </g>
      );
      break;
    case "fire-light": // Hook: hinter ihm die Feuerwand – er zündet selbst das Gras an
      body = (
        <Hill t={t}>
          <Flames x={lerp(-420, -260, k)} y={1505} w={620} h={820} t={t} n={7} />
          <Ash x={860} r={lerp(0, 190, k)} />
          <Flames x={lerp(840, 760, k)} y={1508} w={lerp(40, 240, k)} h={lerp(40, 230, easeOut(t / 1.6))} t={t + 3} n={3} />
          <Man x={600} y={1512} s={0.78} t={t} coat="#a8842a" cap arm={-28} />
        </Hill>
      );
      break;
    case "jump": // 1949: Fallschirmspringer über dem Waldbrand
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <path d="M0 1600 L260 1320 L520 1560 L800 1260 L1080 1520 L1080 1920 L0 1920 Z" fill="#35523a" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${40 + i * 92} ${1700 + (i % 3) * 40} l40 -150 l40 150 Z`} fill="#24402c" />)}
          {[0, 1, 2].map((i) => <ellipse key={i} cx={830 + Math.sin(t + i) * 20} cy={1150 - i * 150 - t * 20} rx={90 + i * 40} ry={60 + i * 20} fill="#3a3432" opacity={0.75} />)}
          <Flames x={760} y={1300} w={150} h={110} t={t} n={3} />
          {[0, 1, 2, 3, 4].map((i) => <Chute key={i} x={170 + i * 180} y={lerp(700 - i * 60, 1150 + (i % 2) * 120, clamp((t - i * 0.25) / Math.max(3, dur)))} s={0.8} t={t + i} />)}
          {fab.label && <Label text={fab.label} t={t - 0.2} y={540} />}
        </g>
      );
      break;
    case "fire-chase": // der Wind dreht, das Feuer rast den Hang hinauf
      body = (
        <Hill t={t}>
          <Flames x={lerp(-900, -60, k)} y={1505} w={860} h={900} t={t} n={9} />
          {[0, 1, 2, 3, 4].map((i) => <Walker key={i} x={lerp(520 + i * 110, 700 + i * 110, k)} y={1512} s={0.5} t={t * 1.7 + i * 0.5} skin={LIGHT} coat="#a8842a" hat />)}
        </Hill>
      );
      break;
    case "dodge-stop": // alle rennen – einer bleibt stehen
      body = (
        <Hill t={t}>
          <Flames x={lerp(-700, -420, k)} y={1505} w={760} h={860} t={t} n={8} />
          {[0, 1, 2, 3].map((i) => <Walker key={i} x={lerp(640 + i * 110, 1250 + i * 110, k)} y={1512} s={0.5} t={t * 1.7 + i * 0.5} skin={LIGHT} coat="#a8842a" hat />)}
          <Man x={520} y={1512} s={0.78} t={t} coat="#a8842a" cap />
        </Hill>
      );
      break;
    case "ash": { // er zündet das Gras an und legt sich in die Asche
      const down = k > 0.62;
      body = (
        <Hill t={t}>
          <Flames x={-560} y={1505} w={620} h={840} t={t} n={7} />
          <Ash x={720} r={lerp(30, 330, k)} />
          <Flames x={720 + lerp(20, 320, k)} y={1508} w={90} h={130} t={t + 2} n={2} />
          {down ? <Lying x={700} /> : <Man x={460} y={1512} s={0.78} t={t} coat="#a8842a" cap arm={-28} />}
        </Hill>
      );
      break;
    }
    case "call": // er ruft – keiner folgt
      body = (
        <Hill t={t}>
          <Flames x={lerp(-560, -380, k)} y={1505} w={640} h={860} t={t} n={7} />
          <Ash x={620} r={330} />
          <Man x={600} y={1512} s={0.78} t={t} coat="#a8842a" cap arm={120 + Math.sin(t * 7) * 14} />
          {[0, 1, 2, 3].map((i) => <Walker key={i} x={lerp(900 + i * 70, 1160 + i * 70, k)} y={1512} s={0.34} t={t * 1.7 + i * 0.5} skin={LIGHT} coat="#a8842a" hat />)}
        </Hill>
      );
      break;
    case "around": // das große Feuer findet nichts mehr und zieht vorbei
      body = (
        <Hill t={t}>
          <Flames x={lerp(-900, 1100, k)} y={1440} w={900} h={900} t={t} n={9} />
          <Ash x={600} r={360} />
          <Lying x={600} />
        </Hill>
      );
      break;
    case "after": // danach: verbrannter Hang, ein Mann steht auf
      body = (
        <Hill t={t} burnt calm>
          {[0, 1, 2].map((i) => <ellipse key={i} cx={200 + i * 340} cy={1380 - ((t * 40 + i * 70) % 300)} rx={50} ry={34} fill="#55504c" opacity={0.4} />)}
          <Man x={560} y={1512} s={lerp(0.9, 1.0, k)} t={t} coat="#a8842a" cap />
        </Hill>
      );
      break;
    case "pump-handle": // Hook: die Pumpe läuft – dann fällt der Griff ab
      body = (
        <g>
          <Night t={t} moon={[820, 380]} />
          <City y={1180} t={t} dim={0.6} />
          <Ground y={1560} />
          <Pump x={560} y={1640} s={1.5} t={t} pump={k < 0.5} fall={ease((k - 0.5) / 0.25)} />
        </g>
      );
      break;
    case "soho": // London 1854: die Fenster gehen aus
      body = (
        <g>
          <Night t={t} moon={[800, 360]} />
          <City y={1240} t={t} dim={lerp(1, 0.15, k)} />
          <Ground y={1620} />
          {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={clamp((t - 1.5 - i * 0.6) / 0.4)} stroke="#cfd6e6" strokeWidth={10} strokeLinecap="round"><line x1={170 + i * 185} y1={1700} x2={170 + i * 185} y2={1800} /><line x1={140 + i * 185} y1={1730} x2={200 + i * 185} y2={1730} /></g>)}
          {fab.label && <Label text={fab.label} t={t - 0.2} y={540} />}
        </g>
      );
      break;
    case "miasma": // alle glauben an die schlechte Luft
      body = (
        <g>
          <Night t={t} moon={[800, 360]} />
          <City y={1240} t={t} dim={0.5} />
          <Ground y={1620} />
          {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={((i * 190 + t * 70) % 1500) - 200} cy={1080 + (i % 4) * 130 + Math.sin(t + i) * 20} rx={230} ry={70} fill="#7fae4a" opacity={0.32} />)}
          {[300, 560, 800].map((x, i) => <Man key={x} x={x} y={1800} s={0.62} t={t + i} coat={["#4a4f5a", "#5a3a2a", "#3a4a3a"][i]} arm={150} />)}
        </g>
      );
      break;
    case "map": // jeder Tote ein Strich auf der Karte
      body = <SnowMap t={t} n={Math.floor(clamp((t - 0.6) / Math.max(2.5, dur - 1)) * MAPPTS.length)} />;
      break;
    case "map-pump": // fast alle Striche liegen um eine Pumpe
      body = <g transform={`translate(540 1340) scale(${lerp(1, 1.35, ease(k))}) translate(-540 -1340)`}><SnowMap t={t} n={MAPPTS.length} ring={easeOut((t - 0.5) / 0.8)} /></g>;
      break;
    case "brewery": // die Brauerei nebenan: Bier statt Wasser
      body = (
        <g>
          <Night t={t} moon={[840, 340]} warm />
          <rect x={150} y={980} width={780} height={640} fill="#5a3a2a" /><path d="M110 980 L540 800 L970 980 Z" fill="#3a2418" />
          <rect x={440} y={1280} width={200} height={340} rx={16} fill="#2a1a10" />
          {[230, 740].map((x) => <rect key={x} x={x} y={1090} width={130} height={150} rx={10} fill="#ffcf7a" />)}
          <Ground y={1620} />
          {[250, 830].map((x, i) => <g key={x}><Man x={x} y={1820} s={0.7} t={t + i} coat={i ? "#6a5a3a" : "#4a5a6a"} arm={95 + Math.sin(t * 2 + i) * 14} flip={i === 1} /><g transform={`translate(${x + (i ? -110 : 110)} ${1560 + Math.sin(t * 2 + i) * 14})`}><rect x={-26} y={-40} width={52} height={74} rx={8} fill="#e0a83a" /><rect x={-28} y={-54} width={56} height={20} rx={10} fill="#fff" /></g></g>)}
          {[470, 610].map((x) => <g key={x}><ellipse cx={x} cy={1790} rx={60} ry={80} fill="#7a4a2a" /><rect x={x - 62} y={1764} width={124} height={10} fill="#3a2418" /><rect x={x - 62} y={1810} width={124} height={10} fill="#3a2418" /></g>)}
        </g>
      );
      break;
    case "pump-off": // Griff ab – die Krankheit verschwindet
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <g opacity={0.5}><City y={1180} t={t} dim={0.2} /></g>
          <rect x={0} y={1560} width={W} height={H} fill="#55606e" />
          <Pump x={540} y={1640} s={1.4} t={t} handle={false} />
          {[0, 1, 2].map((i) => <Walker key={i} x={((t * 130 + i * 480) % 1500) - 200} y={1840} s={0.6} t={t + i} skin={LIGHT} coat={["#4a5a7a", "#7a4a3a", "#5a6a4a"][i]} hat={i === 1} />)}
        </g>
      );
      break;
    case "snow-end": // einer schaute auf die Zahlen
      body = (
        <g>
          <rect width={W} height={H} fill="#22344a" /><rect x={0} y={1640} width={W} height={H} fill="#1a2838" />
          <g transform="translate(700 1250) scale(0.42) translate(-540 -1340)"><SnowMap t={t} n={18} ring={1} /></g>
          <rect x={470} y={690} width={460} height={810} fill="none" stroke="#5a4030" strokeWidth={24} />
          <Man x={280} y={1800} s={1.0} t={t} coat="#2f3440" glasses arm={70} />
        </g>
      );
      break;
    case "heart-beat": // Hook: ein Herz schlägt
      body = (
        <g>
          <rect width={W} height={H} fill="#0e141d" />
          <Heart x={540} y={1380} s={2.2} t={t} />
          <Ecg y={1760} t={t} />
        </g>
      );
      break;
    case "patient": // 1967: sein Herz gibt auf
      body = (
        <g>
          <Ward />
          <Bed x={540} y={1560} s={1.7} />
          <Heart x={640} y={1180} s={0.5} t={t} bps={0.7} c="#8a4a55" />
          <Ecg y={1000} t={t} amp={lerp(0.6, 0.2, k)} c="#e0b44e" bps={0.7} />
          {fab.label && <Label text={fab.label} t={t - 0.2} y={540} />}
        </g>
      );
      break;
    case "never": // noch nie: zwei Menschen, ein Herz dazwischen
      body = (
        <g>
          <rect width={W} height={H} fill="#141a23" />
          <Man x={230} y={1800} s={0.9} t={t} coat="#4a5a6a" /><Man x={850} y={1800} s={0.9} t={t + 1} coat="#6a5a4a" flip />
          <Heart x={lerp(300, 780, (Math.sin(t * 1.4) + 1) / 2)} y={1300} s={0.6} t={t} />
          <text x={540} y={1120} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={220} fill="#ffd98a" opacity={clamp((t - 1.2) / 0.3)}>?</text>
        </g>
      );
      break;
    case "donor": // der Vater erlaubt es
      body = (
        <g>
          <Ward />
          <Bed x={300} y={1560} s={1.2} dead={0.6} />
          <Man x={760} y={1800} s={1.0} t={t} coat="#3a3f4a" arm={clamp((t - 1.8) / 0.5) * 60} flip />
          <g opacity={clamp((t - 1.6) / 0.4)}><circle cx={lerp(330, 560, ease((t - 1.8) / 1.6))} cy={1300} r={130} fill="#ffcf7a" opacity={0.18} /><Heart x={lerp(330, 560, ease((t - 1.8) / 1.6))} y={1330} s={0.55} t={t} still /></g>
        </g>
      );
      break;
    case "surgery": // die Operation in der Nacht
      body = (
        <g>
          <rect width={W} height={H} fill="#12202a" />
          <path d="M380 0 L700 0 L960 1560 L120 1560 Z" fill="#dff4ff" opacity={0.1} /><rect x={420} y={0} width={240} height={70} rx={20} fill="#cfe6f2" />
          <rect x={220} y={1500} width={640} height={50} rx={14} fill="#8a9aa6" /><rect x={500} y={1550} width={80} height={220} fill="#6a7a86" />
          <rect x={300} y={1440} width={480} height={64} rx={24} fill="#9fd0c0" />
          {[200, 540, 880].map((x, i) => <Man key={x} x={x} y={i === 1 ? 1420 : 1800} s={i === 1 ? 0.6 : 0.85} t={t + i} coat="#3f8a78" cap arm={i === 1 ? 0 : 70 + Math.sin(t * 5 + i) * 10} flip={i === 2} />)}
          <g transform="translate(880 520)"><circle r={90} fill="#f4f1ea" stroke="#2a2d38" strokeWidth={10} /><line x1={0} y1={0} x2={0} y2={-62} stroke="#111" strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 220})`} /><line x1={0} y1={0} x2={0} y2={-40} stroke="#111" strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 18 + 30})`} /></g>
        </g>
      );
      break;
    case "new-beat": // am Morgen schlägt das neue Herz
      body = (
        <g>
          <DaySky t={t * 0.1} dusk />
          <circle cx={540} cy={1040} r={lerp(120, 200, k)} fill="#ffb347" opacity={0.85} />
          <rect x={0} y={1500} width={W} height={H} fill="#141a23" />
          <Bed x={540} y={1640} s={1.6} />
          <Heart x={600} y={1300} s={0.7} t={t} />
          <Ecg y={1840} t={t} />
        </g>
      );
      break;
    case "eighteen": { // nur achtzehn Tage
      const n = Math.min(18, 1 + Math.floor(clamp(t / Math.max(2, dur * 0.6)) * 17));
      const end = clamp((k - 0.7) / 0.2);
      body = (
        <g>
          <rect width={W} height={H} fill="#0e141d" />
          <text x={540} y={560} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={280} fill="#fff">{n}</text>
          <text x={540} y={650} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={60} letterSpacing={8} fill="#ffd98a">TAGE</text>
          <Heart x={540} y={1340} s={1.5} t={t} still={end >= 1} c={end >= 1 ? "#5a3a42" : "#e23b4e"} />
          <Ecg y={1760} t={t} amp={1 - end} c={end >= 1 ? "#8a8f9a" : "#4ee08a"} />
        </g>
      );
      break;
    }
    case "hearts": // heute: Tausende
      body = (
        <g>
          <rect width={W} height={H} fill="#141a23" />
          {Array.from({ length: 30 }, (_, i) => <g key={i} opacity={clamp((t - i * 0.07) / 0.2)}><Heart x={130 + (i % 5) * 205} y={1060 + Math.floor(i / 5) * 150} s={0.36} t={t + i * 0.13} /></g>)}
        </g>
      );
      break;
    case "mile-hook": { // Hook: Läufer sprintet, Uhr läuft auf 3:59,4
      const sec = lerp(232, 239.4, clamp(t / Math.max(1, dur * 0.55)));
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Track t={t} speed={900} />
          <BigClock text={fmtMile(sec)} c={sec >= 239.4 ? "#ffd98a" : "#fff"} />
          <Runner x={lerp(380, 600, ease(k))} y={1700} s={1.25} t={t} />
        </g>
      );
      break;
    }
    case "mile-wall": { // die besten Läufer prallen an der 4-Minuten-Grenze ab
      body = (
        <g>
          <DaySky t={t * 0.1} dusk />
          <Track t={t} />
          {fab.label && <Label text={fab.label} t={t} />}
          {[0, 1, 2].map((i) => { const ph = ((t * 0.55 + i * 0.33) % 1); const fwd = ph < 0.6; const x = fwd ? lerp(-150, 640, ph / 0.6) : lerp(640, 300, (ph - 0.6) / 0.4); return <Runner key={i} x={x} y={1640 + i * 110} s={0.8 + i * 0.1} t={t + i} flip={!fwd} sp={fwd ? 11 : 5} shirt={["#f4f1ea", "#4a7ac0", "#d9a13a"][i]} skin={i === 1 ? DARK : LIGHT} />; })}
          <MileWall x={800} y={1930} />
        </g>
      );
      break;
    }
    case "mile-body": { // „Der Körper schafft das nicht“: Herz mit rotem Kreuz
      const x = clamp((t - 0.9) / 0.4);
      body = (
        <g>
          <DaySky t={t * 0.1} dusk />
          <Track t={t} />
          <g transform={`translate(${Math.sin(t * 9) * 4} 0)`}><Runner x={540} y={1760} s={1.5} t={0.14} sp={0} /></g>
          <Heart x={520} y={1300} s={0.55} t={t} bps={2.6} />
          <g stroke="#e23b2e" strokeWidth={34} strokeLinecap="round" opacity={x}><line x1={300} y1={1000} x2={lerp(300, 780, x)} y2={lerp(1000, 1480, x)} /><line x1={780} y1={1000} x2={lerp(780, 300, x)} y2={lerp(1000, 1480, x)} /></g>
        </g>
      );
      break;
    }
    case "mile-student": { // Medizinstudent im Kittel – dann Training in der Mittagspause (Uhr 12 bis 1)
      const run = k > 0.45;
      const m = lerp(0, 45, clamp((k - 0.45) / 0.5));
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Track t={t} speed={run ? 700 : 0} />
          <g transform="translate(540 500)">
            <circle r={150} fill="#f4f1ea" stroke="#2a2d38" strokeWidth={14} />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-5} y={-132} width={10} height={24} fill="#2a2d38" transform={`rotate(${i * 30})`} />)}
            <rect x={-8} y={-80} width={16} height={86} rx={8} fill="#2a2d38" transform={`rotate(${m * 0.5})`} />
            <rect x={-5} y={-116} width={10} height={122} rx={5} fill="#e23b2e" transform={`rotate(${m * 6})`} />
          </g>
          {!run ? <Man x={540} y={1760} s={1.15} t={t} coat="#f4f1ea" glasses arm={20} /> : <Runner x={lerp(300, 620, ease((k - 0.45) / 0.55))} y={1720} s={1.2} t={t} />}
        </g>
      );
      break;
    }
    case "mile-run": { // der Lauf: Uhr bleibt bei 3:59,4 stehen, Zielband reißt
      const p = clamp(t / Math.max(1, dur * 0.7));
      const sec = lerp(225, 239.4, p);
      const done = p >= 1;
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Track t={t} speed={done ? 200 : 1100} />
          <BigClock text={fmtMile(sec)} sub={done ? "WELTREKORD" : undefined} c={done ? "#ffd98a" : "#fff"} />
          {!done && <rect x={lerp(1300, 700, p)} y={1330} width={10} height={380} fill="#f4f1ea" />}
          {!done && <rect x={lerp(1300, 700, p) - 0} y={1400} width={400} height={10} fill="#e23b2e" />}
          <Runner x={560} y={1720} s={1.3} t={t} sp={done ? 6 : 13} />
          {done && Array.from({ length: 14 }, (_, i) => <rect key={i} x={540 + Math.cos(i * 2.4) * (t - dur * 0.7) * 500} y={1300 + Math.sin(i * 2.4) * (t - dur * 0.7) * 400 + (t - dur * 0.7) ** 2 * 300} width={18} height={18} fill={["#ffd98a", "#e23b2e", "#f4f1ea"][i % 3]} />)}
        </g>
      );
      break;
    }
    case "mile-break": { // die Grenze zerbricht
      const brk = clamp((t - 0.5) / 1.2);
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Track t={t} speed={300} />
          <MileWall x={640} y={1930} brk={brk} />
          <Runner x={lerp(200, 900, ease(k))} y={1720} s={1.2} t={t} />
        </g>
      );
      break;
    }
    case "mile-many": { // 46 Tage später: der nächste, dann immer mehr
      const n = Math.round(lerp(1, 46, ease((t - 0.2) / 1.6)));
      const cnt = 1 + Math.floor(clamp((k - 0.4) / 0.6) * 7);
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Track t={t} speed={500} />
          <BigClock text={String(n)} sub="TAGE SPÄTER" />
          {Array.from({ length: cnt }, (_, i) => <Runner key={i} x={(((t * 420 + 300 - i * 210) % 1500) + 1500) % 1500 - 200} y={1640 + (i % 3) * 100} s={0.8 + (i % 3) * 0.1} t={t + i * 0.3} shirt={["#4a7ac0", "#f4f1ea", "#d9a13a", "#5aa06a", "#c0504a"][i % 5]} skin={i % 3 === 1 ? DARK : LIGHT} />)}
        </g>
      );
      break;
    }
    case "mile-head": { // die Grenze war im Kopf: Mauer im Kopf löst sich auf, Läufer läuft durch
      const o = 1 - clamp((t - 1.2) / 1.5);
      body = (
        <g>
          <Night t={t} moon={[860, 300]} />
          <ellipse cx={128} cy={1400} rx={52} ry={90} fill="#1c2540" stroke="#3a4a78" strokeWidth={8} /><ellipse cx={952} cy={1400} rx={52} ry={90} fill="#1c2540" stroke="#3a4a78" strokeWidth={8} />
          <path d="M330 1920 L330 1780 L750 1780 L750 1920 Z" fill="#1c2540" />
          <path d="M330 1700 L330 1700 Q120 1560 130 1330 Q150 980 540 960 Q930 980 950 1330 Q960 1560 750 1700 Z" fill="#1c2540" stroke="#3a4a78" strokeWidth={8} />
          <clipPath id="fhead"><path d="M130 1330 Q150 980 540 960 Q930 980 950 1330 Q960 1560 830 1700 L250 1700 Q120 1560 130 1330 Z" /></clipPath>
          <g clipPath="url(#fhead)">
            <rect x={130} y={1560} width={820} height={12} fill="#b5523a" />
            <g transform="translate(0 -190) scale(0.5) translate(540 3600)"><MileWall x={700} y={0} o={o} /></g>
            <Runner x={lerp(240, 860, ease(k))} y={1560} s={0.5} t={t} />
          </g>
          <circle cx={400} cy={1150} r={16} fill="#3a4a78" /><circle cx={680} cy={1150} r={16} fill="#3a4a78" />
        </g>
      );
      break;
    }
    case "br-dry": { // Hook: perfekte Brücke über trockenem Land, der Fluss fließt daneben
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Land />
          <path d="M360 1180 L440 1180 L640 1920 L60 1920 Z" fill="#b89a6a" opacity={0.7} />
          <River cx={900} t={t} w={0.8} />
          <Bridge x={90} y={1330} w={600} />
          <Walker x={lerp(150, 560, k)} y={1316} s={0.28} t={t} coat="#7a4a3a" skin={DARK} />
          {[0, 1].map((i) => <path key={i} d={`M${200 + i * 300 + t * 60} ${1000 + i * 60} q20 -24 40 0 q20 -24 40 0`} stroke="#22252e" strokeWidth={6} fill="none" />)}
        </g>
      );
      break;
    }
    case "br-build": { // die neue Brücke wächst über den Fluss
      const b = clamp(t / Math.max(1.5, dur * 0.75));
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Land />
          <River cx={400} t={t} />
          {fab.label && <Label text={fab.label} t={t} />}
          <Bridge x={90} y={1330} w={600} build={b} />
          <g transform="translate(860 1330)"><rect x={-14} y={-420} width={28} height={420} fill="#d9a13a" /><rect x={-330} y={-430} width={420} height={22} fill="#d9a13a" /><line x1={lerp(-300, -60, b)} y1={-410} x2={lerp(-300, -60, b)} y2={-250 + Math.sin(t * 2) * 20} stroke="#22252e" strokeWidth={6} /><rect x={lerp(-300, -60, b) - 30} y={-250 + Math.sin(t * 2) * 20} width={60} height={30} fill="#e8eaf0" /></g>
        </g>
      );
      break;
    }
    case "br-storm": { // Hurrikan Mitch: Wirbel am Himmel, Dauerregen, der Fluss schwillt an
      body = (
        <g>
          <DaySky t={t * 0.4} dusk />
          <rect width={W} height={H} fill="#0b101c" opacity={0.45} />
          <g transform={`translate(540 520) rotate(${-t * 80})`}>
            {[0, 1, 2, 3].map((i) => <path key={i} d="M0 0 Q120 -60 150 -200 Q200 -40 60 40 Z" fill="#cfd6e6" opacity={0.75} transform={`rotate(${i * 90})`} />)}
            <circle r={34} fill="#1c2540" />
          </g>
          <Land c="#56633a" />
          <River cx={400} t={t * 2.4} w={lerp(1, 1.9, k)} c="#6a6a52" />
          <Bridge x={90} y={1330} w={600} />
          <Rain t={t} />
        </g>
      );
      break;
    }
    case "br-flood": { // Straßen und Häuser werden weggespült
      body = (
        <g>
          <DaySky t={t * 0.4} dusk />
          <rect width={W} height={H} fill="#0b101c" opacity={0.45} />
          <Land c="#56633a" />
          <rect x={0} y={lerp(1560, 1330, ease(k))} width={W} height={H} fill="#7a6a4a" />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${((i * 260 + t * 500) % 1500) - 300} ${lerp(1600, 1380, ease(k)) + i * 80} q60 -24 120 0 q60 24 120 0`} stroke="#b8a888" strokeWidth={8} fill="none" opacity={0.6} />)}
          {[0, 1, 2].map((i) => <Hut key={i} x={200 + i * 330 + t * (120 + i * 60) * k} y={lerp(1500, 1560, k) + i * 120 + Math.sin(t * 3 + i) * 12} rot={Math.sin(t * 2 + i) * 14 * k + k * 12} s={1 + i * 0.15} />)}
          <Rain t={t} />
        </g>
      );
      break;
    }
    case "br-stands": { // das Wasser geht zurück – die neue Brücke hält
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <circle cx={840} cy={520} r={lerp(70, 110, k)} fill="#ffcf5a" />
          <Land c="#6a6a44" />
          <rect x={0} y={lerp(1380, 1920, ease(k))} width={W} height={H} fill="#7a6a4a" opacity={0.9} />
          <Bridge x={90} y={1330} w={600} glow={0.6 + Math.sin(t * 4) * 0.4} />
        </g>
      );
      break;
    }
    case "br-moves": { // der Fluss hat sich ein neues Bett gegraben: er wandert neben die Brücke
      const m = ease((t - 0.4) / Math.max(1.5, dur - 1.6));
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Land c="#6a6a44" />
          <path d="M360 1180 L440 1180 L640 1920 L60 1920 Z" fill="#b89a6a" opacity={0.7 * m} />
          <River cx={lerp(400, 900, m)} t={t} w={lerp(1, 0.8, m)} />
          <Bridge x={90} y={1330} w={600} />
          <path d={`M430 1640 L${lerp(430, 760, m)} 1640`} stroke="#ffd98a" strokeWidth={18} strokeLinecap="round" opacity={m} />
          <path d={`M${lerp(430, 760, m)} 1600 l60 40 l-60 40 Z`} fill="#ffd98a" opacity={m} />
        </g>
      );
      break;
    }
    case "br-nowhere": { // Brücke über trockenem Land, keine Straße an den Enden
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <Land c="#6a6a44" />
          <path d="M360 1180 L440 1180 L640 1920 L60 1920 Z" fill="#b89a6a" opacity={0.7} />
          <River cx={900} t={t} w={0.8} />
          <Bridge x={90} y={1330} w={600} />
          {[[40, 1312], [700, 1312]].map(([bx, by], i) => <g key={i} opacity={clamp((t - 1.2 - i * 0.5) / 0.3)} stroke="#e23b2e" strokeWidth={14} strokeLinecap="round"><line x1={bx - 28} y1={by - 28} x2={bx + 28} y2={by + 28} /><line x1={bx + 28} y1={by - 28} x2={bx - 28} y2={by + 28} /></g>)}
          <Walker x={lerp(300, 640, clamp(k * 1.6))} y={1316} s={0.28} t={k < 0.62 ? t : 0} coat="#7a4a3a" skin={DARK} />
        </g>
      );
      break;
    }
    case "br-end": { // Abend: die Brücke steht still, der Fluss fließt weiter
      body = (
        <g>
          <Night t={t} moon={[820, 340]} warm />
          <Land c="#1c2540" />
          <River cx={lerp(860, 900, k)} t={t} w={0.8} c="#3a5a8a" />
          <Bridge x={90} y={1330} w={600} c="#0b101c" />
        </g>
      );
      break;
    }
    case "fos-hook": { // Hook: er fliegt rückwärts über die Latte
      const p = clamp(0.3 + t / Math.max(1.6, dur * 0.45) * 0.7);
      body = (<g><DaySky t={t * 0.1} /><Crowd t={t} laugh /><Track t={t} y={1550} /><g transform="translate(540 1550) scale(1.35) translate(-640 -1550)"><JumpSet bar={1130} /><FlopJump p={(p * 1.0) % 1.001} t={t} bar={1130} /></g></g>);
      break;
    }
    case "fos-fail": { // normale Technik: er reißt die Latte
      const p = clamp(t / Math.max(1.5, dur * 0.5));
      const fall = clamp((p - 0.62) / 0.3);
      body = (
        <g>
          <DaySky t={t * 0.1} dusk /><Crowd t={t} /><Track t={t} y={1550} />
          {fab.label && <Label text={fab.label} t={t} />}
          <g transform="translate(540 1550) scale(1.35) translate(-640 -1550)">
          <JumpSet bar={1240} fall={fall} />
          {p < 0.55 ? <Runner x={lerp(-80, 500, p / 0.55)} y={1550} s={0.75} t={t} /> : <Runner x={lerp(500, 780, clamp((p - 0.55) / 0.3))} y={lerp(1550, 1260, Math.sin(clamp((p - 0.55) / 0.3) * Math.PI)) - (p > 0.85 ? -0 : 0) + (p > 0.85 ? -130 : 0)} s={0.75} t={p > 0.85 ? 0.1 : t} sp={p > 0.85 ? 0 : 11} />}
          </g>
        </g>
      );
      break;
    }
    case "fos-turn": { // Zeitlupe: Drehung in der Luft, Rücken zuerst
      const q = clamp(t / Math.max(1.5, dur - 0.4));
      body = (
        <g>
          <DaySky t={t * 0.05} /><Track t={t} y={1700} />
          <rect x={150} y={1190} width={780} height={14} rx={7} fill="#e23b2e" />
          <Flopper x={lerp(330, 760, q)} y={lerp(1300, 1090, Math.sin(q * Math.PI))} rot={lerp(-80, 150, ease(q))} s={1.9} />
          <path d={`M300 1420 Q540 ${lerp(1420, 900, q)} ${lerp(300, 800, q)} ${lerp(1420, 1380, q)}`} stroke="#ffd98a" strokeWidth={8} strokeDasharray="20 18" fill="none" opacity={0.7} />
        </g>
      );
      break;
    }
    case "fos-laugh": { // Trainer schütteln den Kopf, Zuschauer lachen
      body = (
        <g>
          <DaySky t={t * 0.1} dusk /><Crowd t={t} laugh y={1250} /><Track t={t} y={1550} />
          <Man x={330} y={1800} s={1.1} t={t} coat="#3a4a6a" cap shake />
          <Man x={760} y={1800} s={1.1} t={t + 0.4} coat="#6a3a3a" glasses shake flip />
          {[0, 1, 2].map((i) => <text key={i} x={200 + i * 300} y={1010 - ((t * 60 + i * 40) % 120)} fontFamily="Anton, sans-serif" fontSize={64} fill="#ffd98a" opacity={0.8}>HA</text>)}
        </g>
      );
      break;
    }
    case "fos-olymp": { // Olympia 1968: 2,24 Meter
      const p = clamp(t / Math.max(1.8, dur * 0.7));
      body = (
        <g>
          <DaySky t={t * 0.1} /><Crowd t={t} /><Track t={t} y={1550} />
          <BigClock text={p > 0.6 ? "2,24 m" : "1968"} sub={p > 0.6 ? "OLYMPISCHER REKORD" : "MEXIKO · OLYMPIA"} c={p > 0.6 ? "#ffd98a" : "#fff"} />
          <g transform="translate(540 1550) scale(1.35) translate(-640 -1550)"><JumpSet bar={1060} /><FlopJump p={p} t={t} bar={1060} /></g>
        </g>
      );
      break;
    }
    case "fos-gold": { // Gold: Siegerpodest
      const m = clamp(t / 0.8);
      body = (
        <g>
          <DaySky t={t * 0.1} /><Crowd t={t} laugh /><Track t={t} y={1550} />
          <rect x={180} y={1560} width={240} height={150} fill="#aab0bf" /><rect x={420} y={1470} width={240} height={240} fill="#d9a13a" /><rect x={660} y={1600} width={240} height={110} fill="#a8703a" />
          <text x={540} y={1640} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={130} fill="#fff">1</text>
          <Man x={540} y={1470} s={0.85} t={t} coat="#f4f1ea" arm={lerp(0, 150, m)} />
          <g transform={`translate(540 ${lerp(900, 1170, ease(m))})`}><rect x={-8} y={-200} width={16} height={200} fill="#4a7ac0" /><circle r={44} fill="#ffcf5a" stroke="#d9a13a" strokeWidth={8} /></g>
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={(i * 71) % W} y={((i * 131 + t * 500) % 900) + 800} width={16} height={16} fill={["#ffd98a", "#e23b2e", "#f4f1ea"][i % 3]} transform={`rotate(${t * 200 + i * 40} ${(i * 71) % W} ${((i * 131 + t * 500) % 900) + 800})`} />)}
        </g>
      );
      break;
    }
    case "fos-many": { // 1972: 28 von 40 springen wie er
      const n = Math.round(lerp(1, 28, ease((t - 0.3) / 1.8)));
      body = (
        <g>
          <DaySky t={t * 0.1} /><Crowd t={t} /><Track t={t} y={1550} />
          <BigClock text={String(n)} sub="VON 40 SPRINGERN" />
          <g transform="translate(540 1550) scale(1.35) translate(-640 -1550)"><JumpSet bar={1130} />
          {[0, 1, 2].map((i) => <FlopJump key={i} p={((t * 0.45 + i * 0.33) % 1)} t={t + i} bar={1130} shirt={["#4a7ac0", "#d9a13a", "#5aa06a"][i]} />)}</g>
        </g>
      );
      break;
    }
    case "fos-end": { // Abend: ein Sprung als Silhouette vor dem Mond
      const q = (t * 0.4) % 1;
      body = (
        <g>
          <Night t={t} moon={[540, 1050]} /><circle cx={540} cy={1050} r={200} fill="#f6f3e6" />
          <rect x={0} y={1550} width={W} height={H} fill="#0b101c" />
          <rect x={300} y={1200} width={480} height={12} rx={6} fill="#0b101c" /><rect x={300} y={1200} width={14} height={360} fill="#0b101c" /><rect x={766} y={1200} width={14} height={360} fill="#0b101c" />
          <g filter="brightness(0)"><Flopper x={lerp(360, 720, q)} y={lerp(1260, 1090, Math.sin(q * Math.PI))} rot={lerp(-80, 150, q)} s={1.3} shirt="#000" /></g>
        </g>
      );
      break;
    }
    case "ch-trip": { // Hook: der Briefträger stolpert über einen Stein
      const p = clamp(t / 1.3);
      const trip = clamp((t - 1.3) / 0.35) * (1 - clamp((t - 2.6) / 0.6));
      body = (
        <g>
          <Garden t={t} />
          <rect x={0} y={1640} width={W} height={90} fill="#b89a6a" />
          <Stone x={640} y={1690} s={1.2} glow={clamp((t - 1.3) / 0.5) * (0.6 + Math.sin(t * 5) * 0.4)} />
          <Postman x={lerp(120, 520, p) + trip * 40} y={1700} s={0.95} t={t} rot={trip * 38} walk={trip < 0.1} />
        </g>
      );
      break;
    }
    case "ch-route": { // er trägt die Post aus, zu Fuß von Dorf zu Dorf
      body = (
        <g>
          <Garden t={t} />
          {fab.label && <Label text={fab.label} t={t} />}
          <rect x={0} y={1640} width={W} height={90} fill="#b89a6a" />
          {[0, 1, 2].map((i) => <Hut key={i} x={(((i * 520 - t * 170) % 1560) + 1560) % 1560 - 200} y={1530} s={1.5} />)}
          <Postman x={500} y={1700} s={0.95} t={t} />
          <g transform={`translate(${lerp(1200, 620, clamp((t - 1) / 1.5))} 1420)`} opacity={clamp((t - 1) / 0.4)}><rect x={-40} y={-28} width={80} height={56} rx={6} fill="#f4f1ea" /><path d="M-40 -28 L0 6 L40 -28" stroke="#b8a888" strokeWidth={5} fill="none" /></g>
        </g>
      );
      break;
    }
    case "ch-stone": { // der seltsame Stein: er hebt ihn auf
      const up = ease((t - 1.2) / 1.0);
      body = (
        <g>
          <Garden t={t} dusk />
          <Postman x={360} y={1820} s={1.5} t={t} walk={false} />
          <Stone x={lerp(700, 560, up)} y={lerp(1760, 1260, up)} s={lerp(2.6, 1.6, up)} glow={0.7 + Math.sin(t * 4) * 0.3} />
        </g>
      );
      break;
    }
    case "ch-wall": { // er sammelt mehr Steine und beginnt im Garten zu bauen
      const n = Math.floor(clamp(t / Math.max(1.5, dur - 0.6)) * 12);
      body = (
        <g>
          <Garden t={t} />
          {Array.from({ length: n }, (_, i) => <Stone key={i} x={520 + (i % 4) * 100 + (Math.floor(i / 4) % 2) * 40} y={1640 - Math.floor(i / 4) * 80} s={1.25} />)}
          <Postman x={300} y={1720} s={0.95} t={t} walk={false} />
          <Stone x={lerp(340, 620, (t * 0.9) % 1)} y={1380 - Math.sin(((t * 0.9) % 1) * Math.PI) * 180} s={1} />
        </g>
      );
      break;
    }
    case "ch-neighbors": { // die Nachbarn halten ihn für verrückt
      body = (
        <g>
          <Garden t={t} />
          <Palace b={0.3} />
          <rect x={0} y={1560} width={W} height={16} fill="#8a6a3a" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={30 + i * 110} y={1500} width={22} height={140} rx={8} fill="#a8824a" />)}
          <Man x={300} y={1860} s={1.05} t={t} coat="#6a3a3a" cap shake />
          <Man x={760} y={1860} s={1.05} t={t + 0.5} coat="#3a5a4a" shake flip />
        </g>
      );
      break;
    }
    case "ch-years": { // 33 Jahre: der Palast wächst, Tag und Nacht wechseln
      const p = clamp((t - 0.2) / Math.max(1.8, dur - 0.8));
      body = (
        <g>
          <Garden t={t * 6} dusk={Math.sin(t * 5) > 0} />
          <BigClock text={String(Math.round(lerp(1, 33, p)))} sub="JAHRE" />
          <Palace b={lerp(0.3, 0.88, p)} />
          <Postman x={120} y={1720} s={0.6} t={t * 2} />
        </g>
      );
      break;
    }
    case "ch-palace": { // fertig: der ganze Palast, 26 Meter lang
      const m = clamp((t - 1.6) / 0.6);
      body = (
        <g>
          <Garden t={t} />
          <Palace b={lerp(0.88, 1, clamp(t / 0.8))} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill="#ffd98a" opacity={0.5 + Math.sin(t * 5 + i * 1.7) * 0.5} transform={`translate(${220 + i * 92} ${1000 + ((i * 137) % 300)})`} />)}
          <g opacity={m}><path d={`M200 1610 L${lerp(200, 880, m)} 1610`} stroke="#ffd98a" strokeWidth={10} /><path d="M200 1586 v48 M880 1586 v48" stroke="#ffd98a" strokeWidth={10} /><text x={540} y={1700} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={84} fill="#ffd98a">26 METER</text></g>
        </g>
      );
      break;
    }
    case "ch-end": { // Abend: der Palast als Silhouette, davor der eine Stein
      body = (
        <g>
          <Night t={t} moon={[820, 340]} warm />
          <rect x={0} y={1500} width={W} height={H} fill="#141a2a" />
          <Palace b={1} dark />
          <Stone x={540} y={1740} s={lerp(2, 2.4, k)} glow={0.6 + Math.sin(t * 3) * 0.3} />
        </g>
      );
      break;
    }
    case "dis-hook": { // Hook: eine Hand zieht das Blatt mit dem Hasen weg
      const p = ease((t - 1.0) / 1.4);
      body = (
        <g>
          <Studio t={t} />
          <Sheet x={lerp(540, 1500, p)} y={lerp(1240, 900, p)} rot={lerp(-4, 30, p)} s={1.1}><Bunny x={0} y={60} s={1.5} t={t} /></Sheet>
          <g transform={`translate(${lerp(1300, 1500, p) - (1 - clamp(t / 0.9)) * -300} ${lerp(1200, 880, p)})`}><rect x={-520} y={-40} width={420} height={90} rx={40} fill="#22252e" transform={`translate(${-(clamp(t / 0.9)) * 300 + 300} 0)`} /><circle cx={-520 - clamp(t / 0.9) * 300 + 300} cy={5} r={56} fill={LIGHT} /></g>
          <Man x={300} y={1900} s={0.95} t={t} coat="#5a4a3a" shake={t > 1.2} />
        </g>
      );
      break;
    }
    case "dis-rabbit": { // 1928: Erfolg mit einem Trickfilm-Hasen (Leinwand)
      body = (
        <g>
          <rect width={W} height={H} fill="#1a1620" />
          {fab.label && <Label text={fab.label} t={t} />}
          <rect x={140} y={920} width={800} height={600} rx={10} fill="#e8e0cc" />
          <rect x={140} y={1400} width={800} height={10} fill="#22252e" />
          <Bunny x={lerp(300, 780, (t * 0.3) % 1)} y={1330} s={1.3} t={t} hop />
          <rect x={140} y={920} width={800} height={600} rx={10} fill="#fff" opacity={0.06 + (Math.floor(t * 12) % 2) * 0.05} />
          {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${110 + i * 108} ${1720 + (i % 2) * 70 - Math.abs(Math.sin(t * 6 + i)) * 12})`}><circle r={40} fill="#0b0a10" /><rect x={-46} y={36} width={92} height={200} rx={20} fill="#0b0a10" /></g>)}
        </g>
      );
      break;
    }
    case "dis-train": { // er fährt nach New York
      body = (
        <g>
          <DaySky t={t * 0.1} />
          <City y={1420} t={t} dim={0.9} />
          <rect x={0} y={1420} width={W} height={H} fill="#4a5a3a" />
          <rect x={0} y={1640} width={W} height={14} fill="#2a2d38" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={(((i * 110 - t * 600) % 1320) + 1320) % 1320 - 60} y={1654} width={40} height={14} fill="#5a4634" />)}
          <Train x={lerp(300, 700, ease(k))} y={1640} t={t} />
        </g>
      );
      break;
    }
    case "dis-contract": { // die Rechte gehören dem Auftraggeber: Vertrag mit Stempel
      const st = clamp((t - 1.4) / 0.25);
      body = (
        <g>
          <Studio t={t} dim />
          <Sheet x={540} y={1240} s={1.25} rot={-3}>
            {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-140} y={-190 + i * 44} width={i === 5 ? 160 : 280} height={12} rx={6} fill="#b8b2a0" />)}
            <g transform="translate(-90 150) scale(0.5)"><Bunny x={0} y={0} t={0} /></g>
            <g opacity={st} transform={`translate(70 120) rotate(-14) scale(${lerp(2.2, 1, st)})`}><rect x={-120} y={-44} width={240} height={88} rx={10} fill="none" stroke="#e23b2e" strokeWidth={10} /><text x={0} y={18} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={54} fill="#e23b2e">NICHT DEINS</text></g>
          </Sheet>
        </g>
      );
      break;
    }
    case "dis-leave": { // fast alle Zeichner gehen: leere Tische
      body = (
        <g>
          <Studio t={t} dim />
          {[0, 1, 2, 3].map((i) => <Walker key={i} x={lerp(260 + i * 170, 1250 + i * 120, ease((t - 0.3 - i * 0.35) / 2))} y={1800 + (i % 2) * 60} s={0.6} t={t + i} skin={LIGHT} coat={["#4a5a7a", "#7a4a3a", "#5a6a4a", "#8a6a3a"][i]} />)}
          {[250, 450, 650, 850].map((x, i) => <g key={i}><rect x={x - 60} y={1440} width={120} height={60} rx={6} fill="#f4f1ea" transform={`rotate(-4 ${x} 1470)`} /></g>)}
          <Man x={190} y={1880} s={0.8} t={t} coat="#5a4a3a" />
        </g>
      );
      break;
    }
    case "dis-empty": { // Rückfahrt mit leeren Händen (Abend)
      body = (
        <g>
          <Night t={t} moon={[820, 360]} />
          <rect x={0} y={1420} width={W} height={H} fill="#141a2a" />
          <rect x={0} y={1640} width={W} height={14} fill="#2a2d38" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={(((i * 110 + t * 600) % 1320) + 1320) % 1320 - 60} y={1654} width={40} height={14} fill="#3a3028" />)}
          <Train x={lerp(760, 380, ease(k))} y={1640} t={t} flip />
        </g>
      );
      break;
    }
    case "dis-new": { // leeres Blatt, der Stift zeichnet etwas Neues – diesmal mit Schloss: seins
      const d = clamp((t - 0.5) / 1.6);
      const lock = clamp((t - 2.4) / 0.4);
      body = (
        <g>
          <Studio t={t} />
          <circle cx={540} cy={1240} r={lerp(300, 380, k)} fill="#ffd98a" opacity={0.18} />
          <Sheet x={540} y={1240} s={1.15}>
            <circle cx={0} cy={-20} r={110} fill="none" stroke="#22252e" strokeWidth={10} strokeDasharray={`${d * 700} 700`} transform="rotate(-90 0 -20)" />
            <g opacity={lock} transform="translate(110 170)"><rect x={-34} y={-10} width={68} height={56} rx={8} fill="#d9a13a" /><path d="M-20 -10 v-20 a20 20 0 0 1 40 0 v20" stroke="#d9a13a" strokeWidth={10} fill="none" /></g>
          </Sheet>
          <g transform={`translate(${540 + Math.cos(d * 6.28 - 1.57) * 126} ${1217 + Math.sin(d * 6.28 - 1.57) * 126}) rotate(30)`}><rect x={-10} y={-200} width={20} height={180} fill="#d9a13a" /><path d="M-10 -20 L0 6 L10 -20 Z" fill="#22252e" /></g>
        </g>
      );
      break;
    }
    case "dis-end": { // volles Kino jubelt vor einer hellen Leinwand (Figur bleibt unsichtbar: nur Licht)
      body = (
        <g>
          <rect width={W} height={H} fill="#1a1620" />
          <rect x={140} y={920} width={800} height={600} rx={10} fill="#fff6dc" opacity={0.85 + Math.sin(t * 10) * 0.05} />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#ffd98a" opacity={0.5 + Math.sin(t * 5 + i) * 0.5} transform={`translate(${200 + (i * 173) % 700} ${980 + (i * 97) % 480})`} />)}
          {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${110 + i * 108} ${1720 + (i % 2) * 70 - Math.abs(Math.sin(t * 8 + i)) * 26})`}><circle r={40} fill="#0b0a10" /><rect x={-46} y={36} width={92} height={200} rx={20} fill="#0b0a10" /><rect x={-70} y={-70} width={18} height={110} rx={9} fill="#0b0a10" transform="rotate(-20)" /><rect x={52} y={-70} width={18} height={110} rx={9} fill="#0b0a10" transform="rotate(20)" /></g>)}
        </g>
      );
      break;
    }
    case "sh-hook": { // Hook: das Schiff wird vom Eis zerdrückt und kippt
      body = (
        <g>
          <PolarSea t={t} />
          <rect x={0} y={1400} width={W} height={H} fill="#eef4fa" />
          <Ship x={540} y={1470} s={1.2} t={t} tilt={lerp(0, 24, ease(k))} sink={lerp(0, 0.18, k)} />
          {[[-1, 300], [1, 780]].map(([d, x], i) => <path key={i} d={`M${x - 220} 1420 L${x} ${1330 - k * 40} L${x + 220} 1420 L${x + 220} 1560 L${x - 220} 1560 Z`} fill="#dfe9f2" stroke="#b8cfe0" strokeWidth={6} transform={`translate(${-d * lerp(120, 0, ease(k))} 0)`} />)}
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={540 + Math.cos(i * 0.9) * 200 * k} y={1380 - Math.abs(Math.sin(i * 1.3)) * 160 * Math.sin(k * Math.PI)} width={14} height={14} fill="#fff" />)}
        </g>
      );
      break;
    }
    case "sh-sail": { // das Schiff fährt zwischen Eisschollen nach Süden
      body = (
        <g>
          <PolarSea t={t} />
          {fab.label && <Label text={fab.label} t={t} />}
          <Ship x={lerp(200, 620, ease(k))} y={1440} s={0.95} t={t} />
          {[0, 1, 2, 3].map((i) => <Floe key={i} x={(((i * 330 - t * 90) % 1400) + 1400) % 1400 - 150} y={1560 + (i % 2) * 150} w={200 + i * 40} t={t} />)}
        </g>
      );
      break;
    }
    case "sh-sink": { // festgefroren, dann sinkt es
      const s = clamp((t - dur * 0.45) / (dur * 0.5));
      body = (
        <g>
          <PolarSea t={t} storm />
          <rect x={0} y={1400} width={W} height={H} fill="#dfe9f2" />
          <ellipse cx={540} cy={1480} rx={330} ry={60} fill="#1c3350" />
          <Ship x={540} y={1470} s={1.1} t={t} tilt={lerp(8, 34, s)} sink={ease(s) * 1.1} />
          <rect x={0} y={1500} width={W} height={H} fill="#dfe9f2" />
          <ellipse cx={540} cy={1500} rx={330} ry={34} fill="#1c3350" />
        </g>
      );
      break;
    }
    case "sh-ice": { // 28 Männer auf dem Eis
      const n = Math.round(lerp(1, 28, ease((t - 0.2) / 1.6)));
      body = (
        <g>
          <PolarSea t={t} storm />
          <rect x={0} y={1400} width={W} height={H} fill="#dfe9f2" />
          <BigClock text={String(n)} sub="MÄNNER" />
          {Array.from({ length: n }, (_, i) => <Tiny key={i} x={130 + (i % 10) * 90 + (Math.floor(i / 10) % 2) * 40} y={1540 + Math.floor(i / 10) * 110} t={t} />)}
          {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={((i * 173 + t * 500) % (W + 100)) - 50} cy={((i * 97 + t * 260) % 1100) + 800} r={5} fill="#fff" opacity={0.7} />)}
        </g>
      );
      break;
    }
    case "sh-goal": { // neues Ziel: nicht mehr die Antarktis, sondern alle heimbringen
      const x = clamp((t - 1.0) / 0.4), h = clamp((t - 2.6) / 0.5);
      body = (
        <g>
          <PolarSea t={t} night />
          <rect x={0} y={1400} width={W} height={H} fill="#b8c8d8" />
          <g transform="translate(300 1250)" opacity={1 - h * 0.6}><rect x={-6} y={-200} width={12} height={260} fill="#22252e" /><path d="M6 -200 L150 -150 L6 -100 Z" fill="#e23b2e" />
            <g stroke="#e23b2e" strokeWidth={22} strokeLinecap="round" opacity={x}><line x1={-110} y1={-230} x2={lerp(-110, 190, x)} y2={lerp(-230, 70, x)} /><line x1={190} y1={-230} x2={lerp(190, -110, x)} y2={lerp(-230, 70, x)} /></g></g>
          <g transform={`translate(760 1250) scale(${lerp(0.6, 1.15, ease(h))})`} opacity={h}><circle r={190} fill="#ffd98a" opacity={0.25} /><rect x={-90} y={-60} width={180} height={130} fill="#f4f1ea" /><path d="M-120 -60 L0 -160 L120 -60 Z" fill="#a8502a" /><rect x={-22} y={0} width={44} height={70} fill="#5a4634" /></g>
          <Man x={540} y={1880} s={0.9} t={t} coat="#3a4a5a" cap arm={h * 120} />
        </g>
      );
      break;
    }
    case "sh-boat": { // kleines Boot in riesigen Wellen
      const bx = lerp(200, 860, k);
      body = (
        <g>
          <PolarSea t={t} storm y={1300} />
          <BigClock text="1.300 km" sub="IM OFFENEN BOOT" />
          {[0, 1].map((i) => <path key={i} d={`M-200 ${1500 + i * 140} ${Array.from({ length: 8 }, (_, j) => `q100 ${-180 * Math.sin(t * 2 + j + i)} 200 0`).join(" ")} L${W + 400} ${H} L-200 ${H} Z`} fill={i ? "#16304a" : "#22466a"} transform={`translate(${-((t * 120) % 200)} 0)`} />)}
          <Lifeboat x={bx} y={1470 + Math.sin(t * 2 + bx / 100) * 70} t={t} s={1.1} />
          {Array.from({ length: 40 }, (_, i) => <line key={i} x1={(i * 173) % W} y1={((i * 97 + t * 1700) % 1300) + 600} x2={(i * 173) % W - 30} y2={((i * 97 + t * 1700) % 1300) + 660} stroke="#cfe0f5" strokeWidth={4} opacity={0.4} />)}
        </g>
      );
      break;
    }
    case "sh-rescue": { // Rettung: Schiff kommt, alle 28 winken
      body = (
        <g>
          <PolarSea t={t} />
          <BigClock text="28 / 28" sub="ALLE LEBEN" c="#ffd98a" />
          <Ship x={lerp(-300, 330, ease(k))} y={1470} s={0.8} t={t} c="#22252e" />
          <path d="M560 1560 L640 1440 L1080 1420 L1080 1700 L560 1700 Z" fill="#eef4fa" stroke="#b8cfe0" strokeWidth={6} />
          {Array.from({ length: 28 }, (_, i) => <Tiny key={i} x={650 + (i % 7) * 58} y={1500 + Math.floor(i / 7) * 56} t={t} wave />)}
        </g>
      );
      break;
    }
    case "sh-end": { // Abend: Fahne durchgestrichen bleibt zurück, das Schiff fährt heim
      body = (
        <g>
          <PolarSea t={t} night />
          <circle cx={820} cy={420} r={80} fill="#f6f3e6" />
          <Ship x={lerp(300, 700, k)} y={1470} s={0.7} t={t} c="#0b101c" />
          {[0, 1, 2].map((i) => <Floe key={i} x={150 + i * 380} y={1620 + (i % 2) * 120} w={240} t={t} />)}
        </g>
      );
      break;
    }
    case "hx-hook": { // Hook: er bleibt am Telegrafen, draußen rennen alle weg
      body = (
        <g>
          <rect width={W} height={H} fill="#3a322c" />
          <rect x={120} y={900} width={840} height={420} rx={12} fill="#e8a05a" /><rect x={120} y={900} width={840} height={420} rx={12} fill="#e23b2e" opacity={0.25 + Math.sin(t * 7) * 0.15} />
          {[0, 1, 2, 3].map((i) => <g key={i} transform="translate(0 -380)"><Runner x={(((1200 - t * 520 - i * 300) % 1500) + 1500) % 1500 - 200} y={1690} s={0.55} t={t + i} flip shirt="#22252e" skin="#22252e" /></g>)}
          <rect x={120} y={900} width={840} height={420} rx={12} fill="none" stroke="#2a2018" strokeWidth={22} /><rect x={530} y={900} width={16} height={420} fill="#2a2018" />
          <rect x={0} y={1560} width={W} height={H} fill="#2a2018" /><rect x={160} y={1500} width={760} height={60} rx={8} fill="#8a5a2a" />
          <TeleKey x={600} y={1464} s={1.3} t={t} tap />
          <Man x={300} y={1960} s={1.15} t={t} coat="#2f3a4a" cap arm={70} />
        </g>
      );
      break;
    }
    case "hx-ships": { // zwei Schiffe stoßen im Hafen zusammen
      const p = ease(t / Math.max(1.5, dur * 0.5));
      const hit = t > Math.max(1.5, dur * 0.5);
      body = (
        <Harbour t={t}>
          {fab.label && <Label text={fab.label} t={t} />}
          <Steamer x={lerp(-200, 360, p)} y={1470} s={0.85} t={t} />
          <Steamer x={lerp(1280, 760, p)} y={1500} s={0.85} t={t} flip c="#4a3a2a" />
          {hit && <g transform="translate(560 1420)">{Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.8) * 110} y2={Math.sin(i * 0.8) * 110} stroke="#ffd98a" strokeWidth={10} strokeLinecap="round" opacity={1 - clamp((t - dur * 0.5) / 0.8)} />)}</g>}
          {hit && <g transform="translate(700 1380)" opacity={clamp((t - dur * 0.5 - 0.5) / 0.4)}><rect x={-60} y={-60} width={120} height={120} rx={12} fill="#e23b2e" transform="rotate(45)" /><text x={0} y={30} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={90} fill="#fff">!</text></g>}
        </Harbour>
      );
      break;
    }
    case "hx-fire": { // das brennende Schiff treibt auf den Hafen zu
      body = (
        <Harbour t={t} dusk>
          <Steamer x={lerp(260, 560, k)} y={1480} s={1} t={t} fire c="#4a3a2a" />
          <Pier />
          {[0, 1, 2].map((i) => <rect key={i} x={640 + i * 140} y={1380 - i * 30} width={120} height={180 + i * 30} fill="#5a5048" />)}
        </Harbour>
      );
      break;
    }
    case "hx-run": { // Coleman im Bahnhof neben dem Hafen – er rennt los
      const go = clamp((t - dur * 0.55) / 0.3);
      body = (
        <Harbour t={t} dusk>
          <Steamer x={200} y={1440} s={0.6} t={t} fire c="#4a3a2a" />
          <Pier />
          <rect x={520} y={1180} width={480} height={380} fill="#8a5a3a" /><path d="M490 1180 L760 1040 L1030 1180 Z" fill="#5a3a2a" /><rect x={700} y={1380} width={120} height={180} fill="#3a2a22" />
          <text x={760} y={1300} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={54} fill="#f4f1ea">BAHNHOF</text>
          <rect x={0} y={1740} width={W} height={12} fill="#2a2d38" />
          {go < 1 ? <Man x={lerp(760, 700, go)} y={1760} s={0.7} t={t} coat="#2f3a4a" cap shake /> : <Runner x={lerp(700, 1250, clamp((t - dur * 0.55 - 0.3) / 1.2))} y={1770} s={0.8} t={t} shirt="#2f3a4a" />}
        </Harbour>
      );
      break;
    }
    case "hx-train": { // gleich kommt ein Zug mit 300 Menschen
      body = (
        <g>
          <DaySky t={t * 0.1} dusk />
          <rect x={0} y={1420} width={W} height={H} fill="#4a5a3a" />
          <BigClock text={String(Math.round(lerp(1, 300, ease((t - 0.8) / 1.4))))} sub="MENSCHEN IM ZUG" />
          <rect x={0} y={1640} width={W} height={14} fill="#2a2d38" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={(((i * 110 - t * 600) % 1320) + 1320) % 1320 - 60} y={1654} width={40} height={14} fill="#5a4634" />)}
          <Train x={lerp(200, 640, ease(k))} y={1640} t={t} />
        </g>
      );
      break;
    }
    case "hx-key": { // er kehrt um und tippt die Warnung: Morsezeichen laufen über den Draht
      body = (
        <g>
          <rect width={W} height={H} fill="#3a322c" />
          <rect x={0} y={960} width={W} height={300} fill="#e23b2e" opacity={0.12 + Math.sin(t * 7) * 0.08} />
          <Morse t={t} y={1040} />
          <Morse t={t + 0.7} y={1160} />
          <rect x={0} y={1620} width={W} height={H} fill="#2a2018" /><rect x={100} y={1560} width={880} height={60} rx={8} fill="#8a5a2a" />
          <TeleKey x={540} y={1500} s={2.1} t={t} tap />
          <g transform={`translate(${250} ${1330 + (Math.sin(t * 16) > 0.2 ? 40 : 0)})`}><rect x={-60} y={-260} width={120} height={260} rx={50} fill="#2f3a4a" /><circle cx={0} cy={10} r={56} fill={LIGHT} /></g>
        </g>
      );
      break;
    }
    case "hx-stop": { // der Zug steht vor der Stadt, am Horizont ein heller Blitz
      const fl = clamp((t - 1.2) / 0.25) * (1 - clamp((t - 1.6) / 1.4));
      body = (
        <g>
          <DaySky t={t * 0.1} dusk />
          <circle cx={900} cy={1400} r={lerp(60, 520, clamp((t - 1.2) / 1.5))} fill="#fff6dc" opacity={fl * 0.9} />
          <rect x={0} y={1420} width={W} height={H} fill="#4a5a3a" />
          <rect x={0} y={1640} width={W} height={14} fill="#2a2d38" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 110 - 60} y={1654} width={40} height={14} fill="#5a4634" />)}
          <Train x={420} y={1640} t={0} />
          <g transform="translate(860 1640)"><rect x={-8} y={-300} width={16} height={300} fill="#22252e" /><rect x={-90} y={-300} width={100} height={40} rx={6} fill="#e23b2e" /></g>
          <Morse t={t} y={1000} />
          <rect width={W} height={H} fill="#fff" opacity={fl * 0.35} />
        </g>
      );
      break;
    }
    case "hx-end": { // Nacht: der Telegraf steht still, die Zeichen laufen weiter
      body = (
        <g>
          <Night t={t} moon={[820, 340]} />
          <Morse t={t * 0.6} y={1100} />
          <rect x={0} y={1620} width={W} height={H} fill="#0b101c" /><rect x={160} y={1560} width={760} height={60} rx={8} fill="#1c2540" />
          <TeleKey x={540} y={1500} s={2} t={t} />
          <circle cx={540} cy={1440} r={lerp(200, 260, k)} fill="#ffd98a" opacity={0.12} />
        </g>
      );
      break;
    }
    case "pen-hook": { // Hook: unaufgeräumter Labortisch, eine Schale leuchtet
      body = (
        <g>
          <Lab t={t} />
          {[[200, 1440, 0.5], [420, 1430, 0.45], [900, 1445, 0.4], [320, 1340, 0.35]].map(([x, y, s], i) => <Dish key={i} x={x} y={y} s={s} t={t} />)}
          <rect x={760} y={1340} width={70} height={160} rx={12} fill="#a0b8d8" opacity={0.8} transform="rotate(70 795 1420)" />
          <Dish x={lerp(600, 560, k)} y={lerp(1420, 1300, ease(k))} s={lerp(0.6, 1.05, ease(k))} t={t} mold={clamp(t / 1.5)} glow={0.6 + Math.sin(t * 4) * 0.4} />
        </g>
      );
      break;
    }
    case "pen-leave": { // er fährt in den Urlaub, die Schalen bleiben stehen
      body = (
        <g>
          <Lab t={t} />
          {fab.label && <Label text={fab.label} t={t} />}
          {[220, 400, 580].map((x, i) => <Dish key={i} x={x} y={1440} s={0.45} t={t} />)}
          <g transform={`translate(${lerp(500, 1250, ease((t - 1.2) / 2.2))} 0)`}><Walker x={0} y={1860} s={0.85} t={t} skin={LIGHT} coat="#6a5a4a" hat /><rect x={30} y={1640} width={110} height={90} rx={10} fill="#8a5a2a" /><rect x={66} y={1620} width={40} height={24} rx={8} fill="none" stroke="#8a5a2a" strokeWidth={8} /></g>
        </g>
      );
      break;
    }
    case "pen-mold": { // zurück: eine Schale ist verschimmelt
      body = (
        <g>
          <Lab t={t} dim />
          {[220, 860].map((x, i) => <Dish key={i} x={x} y={1440} s={0.42} t={t} />)}
          <Dish x={540} y={1300} s={1.1} t={t} mold={lerp(0.1, 1.2, ease(k))} />
        </g>
      );
      break;
    }
    case "pen-look": { // er sieht genauer hin: Lupe
      const lx = lerp(900, 600, ease(k)), ly = lerp(1000, 1250, ease(k));
      body = (
        <g>
          <Lab t={t} />
          <Dish x={540} y={1300} s={1.1} t={t} mold={1.2} />
          <g transform={`translate(${lx} ${ly})`}><circle r={150} fill="#bfe0ee" opacity={0.25} /><circle r={150} fill="none" stroke="#22252e" strokeWidth={22} /><rect x={100} y={100} width={40} height={220} rx={18} fill="#5a4634" transform="rotate(-45 100 100)" /></g>
          <Man x={180} y={1960} s={1.05} t={t} coat="#f4f1ea" glasses />
        </g>
      );
      break;
    }
    case "pen-ring": { // um den Schimmel herum verschwinden die Bakterien
      const r = clamp((t - 0.4) / Math.max(1.5, dur - 1.2));
      body = (
        <g>
          <rect width={W} height={H} fill="#1c242c" />
          <Dish x={540} y={1340} s={2.3} t={t} mold={1.2} ring={r} />
        </g>
      );
      break;
    }
    case "pen-ignore": { // über zehn Jahre interessiert es kaum jemanden: Staub, Jahre laufen
      const p = clamp((t - 0.3) / Math.max(1.5, dur - 1));
      body = (
        <g>
          <Lab t={t} dim />
          <BigClock text={String(Math.round(lerp(1928, 1940, p)))} sub="KAUM JEMAND SCHAUT HIN" />
          <Dish x={540} y={1380} s={0.8} t={t} mold={1.2} ring={0.9} dust={p} />
          {[0, 1, 2].map((i) => <Walker key={i} x={(((t * 260 + i * 500) % 1500) - 200)} y={1900} s={0.7} t={t + i} skin={i % 2 ? DARK : LIGHT} coat={["#4a5a7a", "#7a4a3a", "#5a6a4a"][i]} />)}
        </g>
      );
      break;
    }
    case "pen-pill": { // andere Forscher machen daraus ein Medikament
      const p = clamp(t / 1.4);
      body = (
        <g>
          <Lab t={t} />
          <Dish x={220} y={1420} s={0.5} t={t} mold={1.2} ring={0.9} />
          <path d={`M330 1420 L${lerp(330, 600, p)} 1420`} stroke="#ffd98a" strokeWidth={14} strokeLinecap="round" /><path d={`M${lerp(330, 600, p)} 1390 l50 30 l-50 30 Z`} fill="#ffd98a" />
          <g transform="translate(790 1380)" opacity={p}><circle r={210} fill="#ffd98a" opacity={0.18 + Math.sin(t * 4) * 0.06} /><rect x={-70} y={-150} width={140} height={270} rx={18} fill="#f4f1ea" stroke="#c8c2b0" strokeWidth={6} /><rect x={-50} y={-190} width={100} height={46} rx={8} fill="#7a4a3a" /><rect x={-70} y={-60} width={140} height={90} fill="#4a7ac0" /><path d="M-10 -40 h20 v20 h20 v20 h-20 v20 h-20 v-20 h-20 v-20 h20 Z" fill="#fff" /></g>
        </g>
      );
      break;
    }
    case "pen-end": { // Abend: eine Schale im Licht, daneben viele kleine Herzen (gerettete Leben)
      body = (
        <g>
          <Night t={t} moon={[820, 340]} warm />
          <rect x={0} y={1560} width={W} height={H} fill="#141a2a" />
          {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${120 + (i * 173) % 860} ${1500 - ((t * 90 + i * 70) % 620)}) scale(0.16)`} opacity={0.75}><path d={HEART} fill="#e23b4e" /></g>)}
          <Dish x={540} y={1560} s={0.9} t={t} mold={1.2} ring={0.9} glow={0.7} />
        </g>
      );
      break;
    }
    default: { // "moral": eine Ratte als Silhouette vor dem Mond, die Stadt klein darunter
      body = (
        <g>
          <Night t={t} moon={[540, 1040]} />
          <circle cx={540} cy={1040} r={lerp(190, 215, k)} fill="#f6f3e6" />
          <City y={G + 120} t={t} dim={0.7} />
          <rect x={0} y={G + 120} width={W} height={H} fill="#0b101c" />
          <path d={`M0 ${G - 40} Q540 ${G - 190} ${W} ${G - 40} L${W} ${G + 130} L0 ${G + 130} Z`} fill="#0b101c" />
          <g opacity={0.96}><Rat x={540} y={G - 108} s={1.15} t={t} tail={false} c="#0b101c" sniff /></g>
        </g>
      );
    }
  }
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <g transform={`translate(${W / 2} ${H * 0.62}) scale(${zoom}) translate(${-W / 2} ${-H * 0.62})`}>{body}</g>
    </svg>
  );
};

// Ein-Wort-Untertitel wie in der Referenz: klein, ruhig, weiß; Schlüsselwörter in warmem Gold
export const OneWord: React.FC<{ words: { w: string; s: number; e: number }[]; time: number; y?: number }> = ({ words, time, y = 800 }) => {
  let idx = -1;
  for (let i = 0; i < words.length; i++) if (time >= words[i].s - 0.03) idx = i;
  if (idx < 0) return null;
  const w = words[idx];
  if (time > w.e + 0.7) return null;
  const txt = w.w.replace(/^[„"]|[“"]$/g, "");
  const key = /\d/.test(txt) || /[.!?]$/.test(txt);
  const pop = 0.9 + 0.1 * easeOut((time - w.s) / 0.1);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", transform: `scale(${pop})` }}>
      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 68, color: key ? "#ffd98a" : "#fff", textShadow: "0 3px 0 #000, 0 0 18px #000, 0 6px 24px #000c" }}>{txt}</span>
    </div>
  );
};
