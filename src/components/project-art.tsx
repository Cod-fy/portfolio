import type { ReactNode } from "react";

// Original, abstract illustrations: one per project. They are drawings, not
// screenshots, and contain no text. Colours come from the theme tokens so they
// follow light and dark mode; each project only picks an accent hue.

type BoxProps = { x: number; y: number; w: number; h: number; r?: number };

const Panel = ({ x, y, w, h, r = 8 }: BoxProps) => (
  <rect x={x} y={y} width={w} height={h} rx={r} className="fill-card stroke-border" />
);
const Line = ({ x, y, w, h = 5 }: Omit<BoxProps, "h" | "r"> & { h?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} className="fill-muted-foreground/25" />
);
const Accent = ({ x, y, w, h, r = 3, o = 1 }: BoxProps & { o?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill="currentColor" opacity={o} />
);
const Dot = ({ cx, cy, r = 4, o = 1 }: { cx: number; cy: number; r?: number; o?: number }) => (
  <circle cx={cx} cy={cy} r={r} fill="currentColor" opacity={o} />
);
const Check = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y}l4 4 7-8`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
);
const Wire = ({ d, flow }: { d: string; flow?: boolean }) => (
  <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity=".6" className={flow ? "art-flow" : undefined} />
);
const Window = ({ x, y, w, h }: Omit<BoxProps, "r">) => (
  <>
    <Panel x={x} y={y} w={w} h={h} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={x + 10 + i * 8} cy={y + 10} r="2.5" className="fill-muted-foreground/30" />
    ))}
    <path d={`M${x} ${y + 20}h${w}`} className="stroke-border" />
  </>
);

const smartHome = (
  <>
    {/* phone with voice waveform and an approve / reject step */}
    <Panel x={46} y={20} w={88} h={142} r={16} />
    <Line x={74} y={28} w={32} h={4} />
    <Dot cx={90} cy={70} r={24} o={0.12} />
    {[14, 26, 34, 20, 30, 12].map((h, i) => (
      <rect key={i} x={73 + i * 6} y={70 - h / 2} width="3.5" height={h} rx="1.75" fill="currentColor" className="art-wave" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
    <Line x={66} y={108} w={48} />
    <Accent x={56} y={132} w={32} h={16} r={8} />
    <rect x={92} y={132} width="32" height="16" rx="8" className="fill-muted" />
    {/* local network to the devices */}
    <Wire d="M134 80C170 80 170 46 206 46" flow />
    <Wire d="M134 92H206" flow />
    <Wire d="M134 104C170 104 170 138 206 138" flow />
    {[28, 74, 120].map((y) => (
      <g key={y}>
        <Panel x={206} y={y} w={72} h={36} />
        <Line x={238} y={y + 11} w={28} />
        <Line x={238} y={y + 21} w={18} h={4} />
      </g>
    ))}
    <path d="M218 46a6 6 0 1 1 8 5.5v3h-4v-3a6 6 0 0 1-4-5.5z" fill="currentColor" />
    <Dot cx={222} cy={92} r={7} o={0.3} />
    <Dot cx={222} cy={92} r={3} />
    <Accent x={215} y={132} w={14} h={12} />
  </>
);

const firmware = (
  <>
    {/* microcontroller board */}
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} className="fill-muted-foreground/40">
        <rect x={52} y={60 + i * 15} width="12" height="5" rx="1" />
        <rect x={146} y={60 + i * 15} width="12" height="5" rx="1" />
      </g>
    ))}
    <Panel x={62} y={42} w={86} h={106} />
    <path d="M78 64V54h10v10h10V54h10v10h10V54h14" fill="none" stroke="currentColor" strokeWidth="2" />
    <Accent x={80} y={82} w={50} h={46} r={5} o={0.15} />
    <path d="M105 90l14 5v9c0 9-6 14-14 17-8-3-14-8-14-17v-9z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <Check x={99} y={104} />
    <Dot cx={74} cy={137} r={3} />
    {/* signal to the fleet */}
    {[14, 24, 34].map((r, i) => (
      <path key={r} d={`M164 ${95 - r}a${r} ${r} 0 0 1 0 ${r * 2}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="art-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
    ))}
    {[34, 78, 122].map((y, i) => (
      <g key={y}>
        <Panel x={220} y={y} w={56} h={34} />
        <Dot cx={233} cy={y + 17} r={4} o={1 - i * 0.3} />
        <Line x={243} y={y + 11} w={22} />
        <Line x={243} y={y + 21} w={14} h={4} />
      </g>
    ))}
  </>
);

const erp = (
  <>
    {/* quotation sheet, progress claim bars and two-currency price list */}
    <Panel x={40} y={24} w={104} h={134} />
    <Accent x={52} y={36} w={38} h={8} />
    <Line x={52} y={54} w={76} />
    {[70, 84, 98, 112].map((y) => (
      <g key={y}>
        <Line x={52} y={y} w={44} />
        <Line x={108} y={y} w={22} />
      </g>
    ))}
    <path d="M52 128h80" className="stroke-border" />
    <Accent x={96} y={138} w={36} h={8} o={0.6} />
    <Panel x={156} y={24} w={124} h={74} />
    {[24, 36, 30, 46, 56].map((h, i) => (
      <Accent key={i} x={170 + i * 21} y={86 - h} w={12} h={h} o={0.35 + i * 0.16} />
    ))}
    <Panel x={156} y={108} w={124} h={50} />
    <Dot cx={172} cy={124} r={6} />
    <Dot cx={172} cy={142} r={6} o={0.4} />
    <Line x={186} y={122} w={52} />
    <Line x={186} y={140} w={40} />
    <Line x={250} y={122} w={18} />
    <Line x={250} y={140} w={18} />
  </>
);

const commerce = (
  <>
    {/* storefront grid with the distributor path behind each sale */}
    <Window x={34} y={24} w={160} h={134} />
    {[0, 1, 2].map((c) =>
      [0, 1].map((r) => (
        <g key={`${c}-${r}`}>
          <rect x={44 + c * 49} y={54 + r * 50} width="42" height="30" rx="4" className="fill-muted" />
          <Dot cx={65 + c * 49} cy={69 + r * 50} r={7} o={c === 1 && r === 0 ? 1 : 0.25} />
          <Line x={44 + c * 49} y={89 + r * 50} w={28} h={4} />
        </g>
      )),
    )}
    <Wire d="M194 69H226C240 69 244 50 254 50" />
    <Wire d="M254 62V88" />
    <Wire d="M254 112V128" />
    <Panel x={232} y={28} w={44} h={34} />
    <path d="M242 40l12-6 12 6v12h-24z" fill="currentColor" />
    <circle cx="254" cy="100" r="13" className="fill-card stroke-border" />
    <Check x={248} y={100} />
    <Panel x={232} y={126} w={44} h={32} />
    <Accent x={243} y={136} w={22} h={14} o={0.5} />
  </>
);

const distributionSite = (
  <>
    {/* bilingual page: mirrored content, a lead form and a message bubble */}
    <Window x={40} y={20} w={200} h={142} />
    <Accent x={52} y={52} w={66} h={8} />
    <Line x={52} y={68} w={76} />
    <Line x={52} y={79} w={58} />
    <Accent x={162} y={52} w={66} h={8} o={0.45} />
    <Line x={152} y={68} w={76} />
    <Line x={170} y={79} w={58} />
    <path d="M140 46v46" className="stroke-border" />
    {[102, 120].map((y) => (
      <rect key={y} x={52} y={y} width="112" height="12" rx="4" className="fill-muted" />
    ))}
    <Accent x={52} y={140} w={44} h={13} r={6} />
    <path d="M214 98h60a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-40l-18 14 4-16a10 10 0 0 1-16-8v-26a10 10 0 0 1 10-10z" className="fill-card" stroke="currentColor" strokeWidth="1.5" />
    {[228, 244, 260].map((x, i) => (
      <Dot key={x} cx={x} cy={121} o={0.4 + i * 0.3} />
    ))}
  </>
);

const academy = (
  <>
    {/* student list, approval and financial chart */}
    <Panel x={36} y={26} w={136} h={130} />
    {[44, 74, 104, 134].map((y, i) => (
      <g key={y}>
        <Dot cx={54} cy={y} r={8} o={0.3 + i * 0.15} />
        <Line x={70} y={y - 7} w={60} />
        <Line x={70} y={y + 3} w={40} h={4} />
        {i < 3 && <Check x={144} y={y} />}
      </g>
    ))}
    <path d="M230 30l40 16-40 16-40-16z" fill="currentColor" />
    <path d="M208 55v14c12 9 32 9 44 0V55M270 46v20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <Panel x={184} y={84} w={100} h={72} />
    <path d="M196 142l18-16 18 8 18-26 22-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <Dot cx={272} cy={98} />
  </>
);

const checkout = (
  <>
    {/* payment card split into installments */}
    <Panel x={40} y={34} w={132} h={84} r={10} />
    <Accent x={54} y={50} w={24} h={18} r={4} />
    <Line x={54} y={82} w={96} h={7} />
    <Line x={54} y={98} w={44} />
    <Dot cx={146} cy={58} r={9} o={0.5} />
    <Dot cx={134} cy={58} r={9} o={0.25} />
    <Panel x={188} y={34} w={92} h={114} />
    {[52, 76, 100, 124].map((y, i) => (
      <g key={y}>
        <circle cx={204} cy={y} r="7" fill={i < 2 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" />
        <Line x={220} y={y - 3} w={44} h={6} />
      </g>
    ))}
    <path d="M204 59v10M204 83v10M204 107v10" stroke="currentColor" strokeWidth="1.5" />
    <Accent x={40} y={132} w={132} h={16} r={8} o={0.2} />
    <Accent x={40} y={132} w={66} h={16} r={8} />
  </>
);

const crm = (
  <>
    {/* incoming leads assigned across pipeline columns, with KPI strip */}
    {[40, 124, 208].map((x, i) => (
      <g key={x}>
        <Panel x={x} y={22} w={72} h={36} />
        <Line x={x + 10} y={31} w={30} h={4} />
        <Accent x={x + 10} y={41} w={22 + i * 12} h={8} />
        <rect x={x} y={68} width="72" height="92" rx="8" className="fill-muted" />
        {Array.from({ length: 3 - i }, (_, j) => (
          <g key={j}>
            <Panel x={x + 6} y={74 + j * 28} w={60} h={23} r={5} />
            <Dot cx={x + 16} cy={85.5 + j * 28} r={4.5} o={0.4 + i * 0.3} />
            <Line x={x + 26} y={83 + j * 28} w={30} />
          </g>
        ))}
      </g>
    ))}
  </>
);

const exam = (
  <>
    {/* calendar with a chosen slot and a confirmed booking */}
    <Panel x={50} y={26} w={148} h={132} />
    <Accent x={64} y={38} w={56} h={8} />
    {[0, 1, 2, 3, 4].map((c) =>
      [0, 1, 2, 3].map((r) => (
        <rect key={`${c}-${r}`} x={64 + c * 25} y={58 + r * 23} width="19" height="17" rx="4" fill={c === 2 && r === 1 ? "currentColor" : undefined} className={c === 2 && r === 1 ? undefined : "fill-muted"} />
      )),
    )}
    <Panel x={182} y={74} w={90} h={66} />
    <circle cx="204" cy="96" r="11" fill="none" stroke="currentColor" strokeWidth="2" />
    <Check x={199} y={96} />
    <Line x={222} y={89} w={38} />
    <Line x={222} y={99} w={26} h={4} />
    <Line x={194} y={120} w={66} />
  </>
);

const learning = (
  <>
    {/* lesson player with progress and a course list */}
    <Window x={36} y={24} w={172} h={134} />
    <rect x={46} y={52} width="152" height="78" rx="6" className="fill-muted" />
    <Dot cx={122} cy={91} r={18} />
    <path d="M117 82l15 9-15 9z" className="fill-card" />
    <Accent x={46} y={140} w={152} h={6} o={0.2} />
    <Accent x={46} y={140} w={94} h={6} />
    {[24, 70, 116].map((y, i) => (
      <g key={y}>
        <Panel x={218} y={y} w={66} h={42} />
        <Accent x={228} y={y + 10} w={22} h={8} o={1 - i * 0.3} />
        <Line x={228} y={y + 27} w={44} />
      </g>
    ))}
  </>
);

const ART = {
  smartHome: ["text-emerald-500", smartHome],
  firmware: ["text-teal-500", firmware],
  erp: ["text-amber-500", erp],
  commerce: ["text-violet-500", commerce],
  distributionSite: ["text-sky-500", distributionSite],
  academy: ["text-indigo-500", academy],
  checkout: ["text-rose-500", checkout],
  crm: ["text-blue-500", crm],
  exam: ["text-orange-500", exam],
  learning: ["text-fuchsia-500", learning],
} satisfies Record<string, [string, ReactNode]>;

export type ProjectArtName = keyof typeof ART;

export function ProjectArt({ name }: { name: ProjectArtName }) {
  const [accent, drawing] = ART[name];
  return (
    <div className={`relative h-44 overflow-hidden border-b border-border bg-muted/40 ${accent}`}>
      <div className="absolute inset-0 bg-current opacity-[0.07]" />
      <svg viewBox="20 8 280 164" aria-hidden="true" focusable="false" className="relative size-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105">
        {drawing}
      </svg>
    </div>
  );
}
