// How fainux helps an AI agent, at a glance: requests go from the agent over MCP to tools/agent.py, down a
// serial line into the machine's agent port, and on to the kernel or to user32 in each program's process;
// the screen comes back as structure (windows, drawn text, accessibility trees) and as events.

const mono = 'var(--font-mono)';

type Box = { x: number; y: number; w: number; h: number; title: string; sub: string[]; key?: boolean };

// Narrow boxes and wide gaps: the packets go under the boxes and show whole between them.
const boxes: Box[] = [
  { x: 12, y: 150, w: 150, h: 116, title: 'AI agent', sub: ['Claude Code, or', 'any MCP client'] },
  { x: 300, y: 150, w: 156, h: 116, title: 'tools/agent.py', sub: ['MCP server and', 'CLI, in WSL'] },
  { x: 596, y: 150, w: 128, h: 116, title: 'agent port', sub: ['COM2: lines in,', 'JSON out'], key: true },
  {
    x: 748,
    y: 44,
    w: 242,
    h: 100,
    title: 'Fasbin kernel',
    sub: ['processes, threads, input,', 'apitrace, breakpoints'],
    key: true,
  },
  {
    x: 748,
    y: 166,
    w: 242,
    h: 100,
    title: 'user32, per process',
    sub: ['window trees, drawn text,', 'UIA and MSAA trees'],
  },
  {
    x: 748,
    y: 288,
    w: 242,
    h: 100,
    title: 'Programs, unmodified',
    sub: ['Chromium, VS Code, Qt,', 'WPF, WinUI, Win32, X11'],
  },
];

// The lanes: requests along the upper one, answers back along the lower one.
const toKernel = 'M162 190 H724 C736 190 736 94 748 94';
const toUser32 = 'M162 190 H748';
const fromUser32 = 'M748 236 H162';
const fromKernel = 'M748 120 C736 120 736 236 724 236 H162';

const requests = [
  { label: 'windows', path: toUser32 },
  { label: 'click 640 300', path: toKernel },
  { label: 'uia 1424:0x30052', path: toUser32 },
  { label: 'type hello', path: toKernel },
  { label: 'apitrace app.exe', path: toKernel },
];
const answers = [
  { label: 'window tree', path: fromUser32 },
  { label: 'events', path: fromKernel },
  { label: 'UIA tree', path: fromUser32 },
  { label: 'idle', path: fromKernel },
  { label: 'drawn text', path: fromUser32 },
];

const DUR = 10; // seconds for one round: five packets each way, one setting out every two seconds

function Packet({ label, path, begin, answer }: { label: string; path: string; begin: number; answer?: boolean }) {
  const w = label.length * 7 + 16;
  return (
    <g opacity={0}>
      <rect
        x={-w / 2}
        y={-10}
        width={w}
        height={20}
        rx={10}
        fill={answer ? 'var(--color-fd-background)' : 'var(--color-fd-primary)'}
        stroke="var(--color-fd-primary)"
        strokeWidth={1.2}
      />
      <text
        y={4}
        textAnchor="middle"
        fontFamily={mono}
        fontSize={11.5}
        fill={answer ? 'var(--color-fd-primary)' : 'var(--color-fd-primary-foreground)'}
      >
        {label}
      </text>
      {/* each packet crosses in a third of the round, then waits for its turn again */}
      <animateMotion
        dur={`${DUR}s`}
        begin={`${begin}s`}
        repeatCount="indefinite"
        path={path}
        calcMode="linear"
        keyPoints="0;1;1"
        keyTimes="0;0.32;1"
      />
      <animate
        attributeName="opacity"
        values="0;1;1;0;0"
        keyTimes="0;0.03;0.29;0.32;1"
        dur={`${DUR}s`}
        begin={`${begin}s`}
        repeatCount="indefinite"
      />
    </g>
  );
}

export function AgentFlow({ className }: { className?: string }) {
  return (
    <div className={`overflow-x-auto ${className ?? ''}`}>
      <svg
        viewBox="0 0 1000 410"
        className="block w-full min-w-[640px]"
        role="img"
        aria-label="An AI agent talks MCP to tools/agent.py, which talks to fainux's agent port over a serial line; the port asks the kernel and each program's user32, and the windows, text, accessibility trees and events come back the same way."
      >
        {/* The machine */}
        <rect
          x={568}
          y={12}
          width={426}
          height={390}
          fill="none"
          stroke="var(--key-border)"
          strokeDasharray="5 5"
          rx={6}
        />
        <text x={582} y={34} fontFamily={mono} fontSize={12} fill="var(--color-fd-muted-foreground)">
          fainux, in QEMU
        </text>

        {/* The lanes */}
        {[toKernel, toUser32, fromUser32, fromKernel].map((d) => (
          <g key={d}>
            <path d={d} fill="none" stroke="var(--color-fd-border)" strokeWidth={1.5} />
            <path
              d={d}
              fill="none"
              stroke="var(--color-fd-primary)"
              strokeOpacity={0.45}
              strokeWidth={1.5}
              strokeDasharray="4 6"
              className="flow"
            />
          </g>
        ))}
        {/* user32 and the programs: WM_GETOBJECT, GDI's records; the kernel's input reaches them too */}
        <path
          d="M869 266 V288"
          stroke="var(--color-fd-primary)"
          strokeWidth={1.5}
          strokeDasharray="4 6"
          className="flow"
        />
        <path d="M990 94 C998 94 998 338 990 338" fill="none" stroke="var(--color-fd-border)" strokeWidth={1.5} />

        {/* What the lanes carry */}
        {[
          [231, 168, 'MCP'],
          [526, 168, 'serial'],
          [231, 262, 'JSON'],
          [526, 262, 'JSON'],
        ].map(([x, y, t]) => (
          <text
            key={`${x}${y}`}
            x={x}
            y={y}
            textAnchor="middle"
            fontFamily={mono}
            fontSize={11}
            fill="var(--color-fd-muted-foreground)"
          >
            {t}
          </text>
        ))}

        {/* The packets, under the boxes: they go into one and come out of the next; none for readers who ask for less motion */}
        <g className="agent-packets">
          {requests.map((r, i) => (
            <Packet key={r.label} label={r.label} path={r.path} begin={(i * DUR) / 5} />
          ))}
          {answers.map((a, i) => (
            <Packet key={a.label} label={a.label} path={a.path} begin={(i * DUR) / 5 + DUR / 10 + 1.6} answer />
          ))}
        </g>

        {boxes.map((b) => (
          <g key={b.title}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={6}
              fill={b.key ? 'var(--key-bg)' : 'var(--color-fd-card)'}
              stroke={b.key ? 'var(--key-border)' : 'var(--color-fd-border)'}
              strokeWidth={1.2}
            />
            <text
              x={b.x + 14}
              y={b.y + 30}
              fontFamily={mono}
              fontSize={14}
              fontWeight={600}
              fill={b.key ? 'var(--color-fd-primary)' : 'var(--color-fd-foreground)'}
            >
              {b.title}
            </text>
            {b.sub.map((s, i) => (
              <text
                key={s}
                x={b.x + 14}
                y={b.y + 56 + i * 18}
                fontFamily={mono}
                fontSize={11.5}
                fill="var(--color-fd-muted-foreground)"
              >
                {s}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
