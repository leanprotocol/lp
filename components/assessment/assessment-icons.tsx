// components/assessment/assessment-icons.tsx
// Line icons and the hanging price tag used on /assessment (from the design).

import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

function Line({ size = 20, children, ...rest }: P & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowIcon = (p: P) => (
  <Line size={18} strokeWidth={2.2} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Line>
);
export const CheckIcon = (p: P) => (
  <Line size={20} strokeWidth={2.4} stroke="#C9A84C" {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Line>
);
export const ClockIcon = (p: P) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Line>
);
export const TeamIcon = (p: P) => (
  <Line {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
    <path d="M21 20c0-2.6-1.6-4.8-4-5.6" />
  </Line>
);
export const DoctorIcon = (p: P) => (
  <Line {...p}>
    <path d="M6 3H5a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
    <path d="M9 15a6 6 0 0 0 12 0v-3" />
    <circle cx="21" cy="10" r="2" />
  </Line>
);
export const LabIcon = (p: P) => (
  <Line {...p}>
    <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
    <path d="M7 15h10" />
  </Line>
);
export const HomeIcon = (p: P) => (
  <Line {...p}>
    <path d="M3 11l9-7 9 7" />
    <path d="M5 10v10h14V10" />
  </Line>
);
export const ShieldIcon = (p: P) => (
  <Line {...p}>
    <path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z" />
    <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
  </Line>
);
export const DocIcon = (p: P) => (
  <Line size={17} {...p}>
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6M8 13h8M8 17h5" />
  </Line>
);
export const PlusIcon = (p: P) => (
  <Line size={16} strokeWidth={2.4} {...p}>
    <path d="M12 5v14M5 12h14" />
  </Line>
);
export const CloseIcon = (p: P) => (
  <Line size={18} strokeWidth={2.2} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Line>
);
export const TickIcon = (p: P) => (
  <Line size={20} strokeWidth={2.6} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Line>
);

/** The gold price tag that hangs off the video frame. `uid` keeps the
 *  gradient ids unique on the page. */
export function PriceTag({ price, uid }: { price: string; uid: string }) {
  const g = `${uid}-gold`;
  const r = `${uid}-ring`;
  const s = `${uid}-gleam`;
  const c = `${uid}-clip`;
  return (
    <div className="af-tag">
      <svg role="img" aria-label={`Price: ${price}`} viewBox="0 0 110 164">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#DECB97" />
            <stop offset=".5" stopColor="#C9A84C" />
            <stop offset="1" stopColor="#A69047" />
          </linearGradient>
          <linearGradient id={r} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F9F7F2" />
            <stop offset=".5" stopColor="#C9A84C" />
            <stop offset="1" stopColor="#837941" />
          </linearGradient>
          <linearGradient id={s} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F9F7F2" stopOpacity="0" />
            <stop offset=".5" stopColor="#F9F7F2" stopOpacity=".55" />
            <stop offset="1" stopColor="#F9F7F2" stopOpacity="0" />
          </linearGradient>
          <clipPath id={c}>
            <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" />
          </clipPath>
        </defs>
        <path d="M55 1 C49 17 47 36 55 56" fill="none" stroke="#F9F7F2" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M55 1 C61 15 63 38 55 56" fill="none" stroke="#A8BEB7" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" fill={`url(#${g})`} />
        <g clipPath={`url(#${c})`}>
          <rect className="af-shine" x="10" y="20" width="44" height="170" fill={`url(#${s})`} transform="translate(-140 0)" />
        </g>
        <path d="M32.5 46 H77.5 L100 68 V150 Q100 154 96 154 H14 Q10 154 10 150 V68 Z" fill="none" stroke="#193231" strokeOpacity=".45" strokeWidth="1.2" strokeDasharray="3.5 3" />
        <circle cx="55" cy="58" r="10" fill="none" stroke={`url(#${r})`} strokeWidth="3.4" />
        <circle cx="55" cy="58" r="6.8" fill="#193231" />
        <text x="55" y="114" textAnchor="middle" fontWeight="800" fontSize="27" letterSpacing="-.6" fill="#F9F7F2" fillOpacity=".45">
          {price}
        </text>
        <text x="55" y="113" textAnchor="middle" fontWeight="800" fontSize="27" letterSpacing="-.6" fill="#193231">
          {price}
        </text>
        <line x1="26" y1="128" x2="84" y2="128" stroke="#193231" strokeOpacity=".5" strokeWidth="1.3" />
      </svg>
    </div>
  );
}
