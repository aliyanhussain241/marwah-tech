import { m } from "motion/react";

export function ArrowRightIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function PlayIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

export function CheckIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ToggleTick({ drawn, className = "" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <m.path
        d="M15.5 24.5l5.8 5.8L33 18.5"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: drawn ? 1 : 0, opacity: drawn ? 1 : 0.45 }}
        transition={{
          pathLength: { duration: drawn ? 0.36 : 0.2, ease: [0.65, 0, 0.35, 1] },
          opacity: { duration: 0.16 },
        }}
      />
    </svg>
  );
}

const BARS = [
  { x: 4.5, rest: 4.5, active: 7 },
  { x: 10.5, rest: 7.5, active: 11 },
  { x: 16.5, rest: 10.5, active: 15 },
];
const BASE = 19.5;

export function ChartBarsIcon({ active, className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      {BARS.map((bar, index) => {
        const height = active ? bar.active : bar.rest;
        return (
          <m.rect
            key={bar.x}
            x={bar.x}
            width="3.2"
            rx="1.6"
            initial={false}
            animate={{ y: BASE - height, height }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
              delay: active ? 0.12 + index * 0.09 : (BARS.length - 1 - index) * 0.05,
            }}
          />
        );
      })}
    </svg>
  );
}

export function HintArrowIcon({ delay, className = "" }) {
  return (
    <svg viewBox="0 0 40 26" fill="none" className={className} aria-hidden="true">
      <m.path
        d="M2 5.5C13 1.5 27 3.5 34.5 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1], delay }}
      />
      <m.path
        d="M28.2 15.4l6.6 2.4 1.1-6.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.25, ease: "easeOut", delay: delay + 0.5 }}
      />
    </svg>
  );
}

const ARC_PATHS = {
  left: { d: "M2 2C30 4 56 26 58 58", dot: [58, 58] },
  right: { d: "M58 2C57 30 36 56 4 60", dot: [4, 60] },
};

export function ConnectorArc({ side, delay, className = "", style }) {
  const { d, dot } = ARC_PATHS[side];
  return (
    <svg
      viewBox="0 0 62 64"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <m.path
        d={d}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] }}
      />
      <m.circle
        cx={dot[0]}
        cy={dot[1]}
        r="3.2"
        className="pv-arc-dot"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 18, delay: delay + 0.55 }}
      />
    </svg>
  );
}

export function BuiltForIcon({ kind, className = "" }) {
  switch (kind) {
    case "retail":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M3 9l1.5-5h15L21 9" />
          <path d="M4 9v11h16V9" />
          <path d="M9 20v-6h6v6" />
        </svg>
      );
    case "traders":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case "manufacturers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M2 20h20" />
          <path d="M4 20V8l5 3V8l5 3V4h6v16" />
          <path d="M16 14h2" />
          <path d="M16 10h2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 7h1" />
          <path d="M14 7h1" />
          <path d="M9 11h1" />
          <path d="M14 11h1" />
          <path d="M9 21v-4h6v4" />
        </svg>
      );
  }
}
