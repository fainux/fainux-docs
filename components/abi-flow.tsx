import { ChipIcon, TerminalIcon, WindowIcon } from '@/components/icons';

// The home page's idea at a glance: three kinds of unmodified binaries, one kernel under them.

const inputs = [
  { ext: '.exe', what: 'Windows programs', via: 'NT system calls', Icon: WindowIcon },
  { ext: '.sys', what: 'Windows drivers', via: 'I/O requests', Icon: ChipIcon },
  { ext: 'ELF', what: 'Linux programs', via: 'Linux system calls', Icon: TerminalIcon },
];

export function AbiFlow() {
  return (
    <div className="w-full max-w-3xl">
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {inputs.map(({ ext, what, Icon }, i) => (
          <div
            key={ext}
            className="rise flex flex-col items-center gap-1.5 border bg-fd-card px-2 py-3 shadow-sm md:flex-row md:gap-3 md:px-4 md:text-left"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[var(--key-bg)] text-fd-primary">
              <Icon className="size-5" />
            </span>
            <span className="flex flex-col">
              <span className="font-mono text-base font-medium md:text-lg">{ext}</span>
              <span className="font-mono text-[10.5px] leading-4 text-fd-muted-foreground md:text-xs">{what}</span>
            </span>
          </div>
        ))}
      </div>

      {/* The calls, flowing down into the kernel. */}
      <svg viewBox="0 0 300 56" preserveAspectRatio="none" className="block h-14 w-full" aria-hidden="true">
        {[50, 150, 250].map((x, i) => (
          <g key={x}>
            <path
              d={`M${x} 0 C ${x} 28, ${150 + (x - 150) * 0.45} 28, ${150 + (x - 150) * 0.45} 56`}
              fill="none"
              stroke="var(--color-fd-border)"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={`M${x} 0 C ${x} 28, ${150 + (x - 150) * 0.45} 28, ${150 + (x - 150) * 0.45} 56`}
              fill="none"
              stroke="var(--color-fd-primary)"
              strokeWidth={1.5}
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
              className="flow"
              style={{ animationDelay: `${-i * 0.4}s` }}
            />
          </g>
        ))}
      </svg>
      <div className="hidden -mt-11 mb-5 grid-cols-3 md:grid">
        {inputs.map(({ via }) => (
          <span key={via} className="text-center font-mono text-[10.5px] text-fd-muted-foreground">
            <span className="bg-fd-background px-1.5">{via}</span>
          </span>
        ))}
      </div>

      <div className="relative mx-auto w-[70%] overflow-hidden border border-[var(--key-border)] bg-[var(--key-bg)] px-4 py-3 text-center">
        <div className="font-serif text-lg text-fd-primary italic md:text-xl">Fasbin, one kernel in Rust</div>
        <div className="mt-0.5 font-mono text-[10.5px] text-fd-muted-foreground md:text-xs">
          processes · memory · files · network · drivers
        </div>
      </div>
    </div>
  );
}
