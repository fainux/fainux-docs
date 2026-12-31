import type { JSX, SVGProps } from 'react';

// Line icons drawn for the site, 24 units square, in the current color: one weight, square ends,
// to sit with Plex Mono and the ruled paper.

type P = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** A window with a title bar: Windows programs. */
export const WindowIcon = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="16" rx="1.5" />
    <path d="M3 8.5h18M6 6.25h.01M8.5 6.25h.01" />
  </Svg>
);

/** A terminal prompt: Linux programs. */
export const TerminalIcon = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="16" rx="1.5" />
    <path d="m7 10 3 2.5L7 15M12.5 15.5H17" />
  </Svg>
);

/** A chip with pins: drivers and hardware. */
export const ChipIcon = (p: P) => (
  <Svg {...p}>
    <rect x="6" y="6" width="12" height="12" rx="1" />
    <rect x="9.5" y="9.5" width="5" height="5" />
    <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" />
  </Svg>
);

/** Scales: checked against the real thing. */
export const ScalesIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 3v18M7 21h10M5 7h14M12 5V3" />
    <path d="m5 7-3 7a3 3 0 0 0 6 0L5 7ZM19 7l-3 7a3 3 0 0 0 6 0l-3-7Z" />
  </Svg>
);

/** A document with a folded corner. */
export const FileIcon = (p: P) => (
  <Svg {...p}>
    <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5Z" />
    <path d="M14 3v5h5" />
  </Svg>
);

/** Stacked layers: big applications. */
export const LayersIcon = (p: P) => (
  <Svg {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5" />
  </Svg>
);

/** A game pad: games and media. */
export const GamepadIcon = (p: P) => (
  <Svg {...p}>
    <path d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3a2.5 2.5 0 0 1-4.3 1.2L15 15H9l-2 2.2A2.5 2.5 0 0 1 2.7 16l-.6-3A5 5 0 0 1 7 7Z" />
    <path d="M7.5 10v3M6 11.5h3M15.5 11h.01M17.5 12.5h.01" />
  </Svg>
);

/** A cube: runtimes and UI stacks. */
export const CubeIcon = (p: P) => (
  <Svg {...p}>
    <path d="m12 2.5 8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z" />
    <path d="m3.5 7.25 8.5 4.75 8.5-4.75M12 12v9.5" />
  </Svg>
);

/** A wrench: tools and installers. */
export const WrenchIcon = (p: P) => (
  <Svg {...p}>
    <path d="M14.5 6.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 1-2-5.4l2.6 2.6 2.3-.5.5-2.3-2.6-2.6a4 4 0 0 1-2.8 6.2" />
  </Svg>
);

/** A disk: storage and file systems. */
export const DiskIcon = (p: P) => (
  <Svg {...p}>
    <ellipse cx="12" cy="5.5" rx="8" ry="2.5" />
    <path d="M4 5.5v13c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5" />
  </Svg>
);

/** A monitor: the desktop. */
export const MonitorIcon = (p: P) => (
  <Svg {...p}>
    <rect x="2.5" y="4" width="19" height="13" rx="1.5" />
    <path d="M8 21h8M12 17v4" />
  </Svg>
);

/** A shield: security and services. */
export const ShieldIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6l-8-3Z" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </Svg>
);

/** Branching lines: processes and threads. */
export const ThreadsIcon = (p: P) => (
  <Svg {...p}>
    <path d="M6 3v18M6 8c0 3 4 3 6 5s2 4 2 8M6 8c0 4 8 2 12 6v7" />
  </Svg>
);

/** A globe: networking. */
export const GlobeIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
  </Svg>
);

/** A hand pointing: pick one. */
export const PointerIcon = (p: P) => (
  <Svg {...p}>
    <path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V10m0-1a1.5 1.5 0 0 1 3 0v1.5m0-.5a1.5 1.5 0 0 1 3 0v4.5a6.5 6.5 0 0 1-6.5 6.5h-.6a6 6 0 0 1-4.6-2.2L4 15.5a1.6 1.6 0 0 1 2.4-2.1L9 15.5" />
  </Svg>
);

/** A flag: claim it. */
export const FlagIcon = (p: P) => (
  <Svg {...p}>
    <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
  </Svg>
);

/** A flask: build it, with a test. */
export const FlaskIcon = (p: P) => (
  <Svg {...p}>
    <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
    <path d="M7 15h10" />
  </Svg>
);

/** A star: it's yours. */
export const StarIcon = (p: P) => (
  <Svg {...p}>
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9L12 3Z" />
  </Svg>
);

/** An eye: what an agent sees. */
export const EyeIcon = (p: P) => (
  <Svg {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);

/** A clock: waiting until the machine is done. */
export const ClockIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
);

export const CheckIcon = (p: P) => (
  <Svg {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const CrossIcon = (p: P) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);

export const ArrowIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4 12h16m-6-6 6 6-6 6" />
  </Svg>
);

/** The icons the site's text names by key. */
export const icons: Record<string, (p: P) => JSX.Element> = {
  window: WindowIcon,
  terminal: TerminalIcon,
  chip: ChipIcon,
  scales: ScalesIcon,
  layers: LayersIcon,
  gamepad: GamepadIcon,
  cube: CubeIcon,
  wrench: WrenchIcon,
  disk: DiskIcon,
  monitor: MonitorIcon,
  shield: ShieldIcon,
  threads: ThreadsIcon,
  globe: GlobeIcon,
  file: FileIcon,
  pointer: PointerIcon,
  eye: EyeIcon,
  clock: ClockIcon,
};

/** An icon by its key, for MDX: `<Icon name="chip" />`. */
export function Icon({ name, ...props }: P & { name: string }) {
  const I = icons[name];
  return I ? <I {...props} /> : null;
}
