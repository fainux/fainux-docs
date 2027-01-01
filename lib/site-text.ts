// The home page's words.

export const site = {
  tagline: 'a Windows- and Linux-compatible operating system written in Rust',
  description:
    'fainux is an x64 operating system written from scratch in Rust, from the kernel to the desktop. It runs unmodified Windows programs, unmodified Windows kernel drivers and unmodified Linux programs, side by side. Built on neither Linux nor Wine.',
  badge: 'Early feasibility probe · started December 2026',
  heroTitle: ['Windows and Linux programs,', 'on one OS written from scratch.'],
  heroBody:
    'An x64 operating system written from scratch in Rust. Unmodified Windows programs, Windows drivers and Linux programs run side by side, on neither the Linux kernel nor Wine.',
  getStarted: 'Get started',
  whatRuns: 'What runs',
  source: 'Source',
  desktopAlt:
    'The fainux desktop as it runs: the Start menu, GNOME System Monitor, bash in Linux Terminal and Windows 11’s Notepad, side by side',
  showcase: {
    name: 'fainux',
    est: 'Est 2026',
    line: ['One OS, two ABIs.', 'Windows and Linux programs.'],
    button: 'Read the docs',
  },
  stats: {
    formats: ['binary formats', '.exe · .sys · ELF'],
    programs: ['programs, unmodified', 'from Windows 11, Linux and third parties'],
    drivers: ['Windows drivers', 'Microsoft’s, Intel’s, Realtek’s, Red Hat’s…'],
    ltp: ['of LTP’s system call tests', 'of those Linux itself passes'],
  },
  pillarsTitle: 'Four ideas behind it',
  pillars: [
    {
      icon: 'window',
      title: 'Binary-compatible with NT',
      line: 'Programs built with MSVC, MinGW or Rust print exactly what they print on Windows.',
      chips: ['PE loader', 'ntdll', 'kernel32', 'user32', 'gdi32', 'COM'],
    },
    {
      icon: 'terminal',
      title: 'Linux programs beside them',
      line: 'The same kernel speaks the Linux x86-64 ABI, as WSL 1 does, with an X server of its own.',
      chips: ['glibc · musl', 'fork', 'epoll', 'X11', 'namespaces', 'Docker'],
    },
    {
      icon: 'chip',
      title: 'Real Windows drivers',
      line: 'A driver model laid out like Windows’, so vendors’ .sys files load as they ship.',
      chips: ['I/O manager', 'PnP', 'KMDF', 'Storport', 'NDIS', 'dxgkrnl'],
    },
    {
      icon: 'scales',
      title: 'Checked against the real thing',
      line: 'Every test runs under fainux and natively, and the output is compared character by character.',
      chips: ['clean-room', 'SDK headers', 'black-box', 'oracle'],
    },
  ] as { icon: string; title: string; line: string; chips: string[] }[],
  agentsTitle: 'Built for AI agents',
  agentsBody:
    'Computer use from inside the machine: an agent installed in fainux, or one elsewhere over HTTPS, gets the screen as structure, not only pixels, acts on elements and is told what changed, knows when the machine is done, and looks into a running program. fainux-agent.exe serves it all as MCP or from the command line.',
  agentsMore: 'AI agents and computer use',
  agents: [
    {
      icon: 'eye',
      title: 'See',
      line: 'Every window with its class and text, the text programs drew (Qt 5’s too), and the accessibility trees screen readers get from Chromium, VS Code, WPF and WinUI.',
      chips: ['observe', 'windows', 'texts', 'uia', 'screenshot'],
    },
    {
      icon: 'pointer',
      title: 'Act',
      line: 'Clicks in a window’s own coordinates, keys and text in any language past the input method, the wheel and drags as a hand makes them, the clipboard’s text, files and pictures, and actions on accessibility elements by path.',
      chips: ['act', 'click', 'type', 'scroll', 'drag', 'clipboard', 'uia_do'],
    },
    {
      icon: 'clock',
      title: 'Wait',
      line: 'No guessed sleeps: idle when the programs rest and the screen holds still, a window by its text, and events for programs started, crashed and message boxes shown.',
      chips: ['settle', 'wait_window', 'events'],
    },
    {
      icon: 'wrench',
      title: 'Look inside',
      line: 'A program’s calls into DLLs with their arguments, breakpoints, its threads’ stacks, logging switches and the kernel’s own debugging lines, all while it runs; and the whole machine saved and restored.',
      chips: ['apitrace', 'break', 'stack', 'flag', 'kdebug', 'snapshot'],
    },
  ] as { icon: string; title: string; line: string; chips: string[] }[],
  agentsTasks:
    'Done end to end by an agent alone: 7-Zip, WinMerge, Audacity and GIMP from their installers on, Notepad’s Save As in Chinese, a web form in Chromium with scrolling, dragging and pasting, VS Code’s editor and terminal, DingTalk’s sign-in.',
  archTitle: 'How it is built',
  archBody:
    'Windows programs call fainux’s own system DLLs, Linux programs bring their own libraries, and both make system calls into one kernel, Fasbin, which also hosts unmodified Windows drivers.',
  archMore: 'Architecture',
  appsTitle: 'What runs, unmodified',
  appsBody: 'Official builds, copied or downloaded as they are, with no patches to the programs.',
  allPrograms: 'Search every supported app',
  galleryTitle: 'Screenshots',
  gallery: [
    {
      src: 'firefox.webp',
      title: 'Firefox for Linux',
      alt: 'Firefox for Linux on fainux, showing fainux.org',
      caption: 'Mozilla’s Firefox for Linux, unmodified, drawn by fainux’s own X server, with its own taskbar button.',
    },
    {
      src: 'gnome.webp',
      title: 'GTK 3 and GTK 4',
      alt: 'gedit and GNOME System Monitor on fainux',
      caption: 'GNOME’s gedit (GTK 3) and System Monitor (GTK 4), its numbers from fainux’s /proc and /sys.',
    },
    {
      src: 'blender.webp',
      title: 'Blender 5.3',
      alt: 'Blender 5.3 on fainux',
      caption: 'Blender 5.3, Cycles rendering in the viewport on four processors, through Mesa’s llvmpipe.',
    },
    {
      src: 'quake.webp',
      title: 'QuakeSpasm',
      alt: 'QuakeSpasm on fainux',
      caption: 'QuakeSpasm on OpenGL with no GPU: 225 frames a second on four processors.',
    },
  ],
  driversTitle: 'Drivers that load as they are',
  drivers: [
    { vendor: 'Microsoft', what: 'USB, with hot-plug', files: ['USBXHCI.SYS', 'USBHUB3.SYS', 'USBSTOR.SYS'] },
    { vendor: 'Microsoft', what: 'NVMe, with NTFS read and written', files: ['stornvme.sys'] },
    {
      vendor: 'Intel · Realtek · VMware',
      what: 'Ethernet, through NDIS',
      files: ['e1i68x64.sys', 'rt640x64.sys', 'vmxnet3.sys'],
    },
    { vendor: 'Red Hat', what: 'virtio display and disk', files: ['viogpudo.sys', 'viostor.sys'] },
    {
      vendor: 'Sysinternals',
      what: 'Process Explorer’s and Process Monitor’s own',
      files: ['PROCEXP152.SYS', 'PROCMON26.SYS'],
    },
    { vendor: 'Microsoft', what: 'The first two, still in the demo', files: ['null.sys', 'beep.sys'] },
  ],
  progressTitle: 'How far along',
  progressBody:
    'How much of what mainstream programs need is there, as of 2026-12-31: estimates, each area weighted by how often programs use it.',
  progressDetails: 'What each number covers',
  progress: [
    {
      title: 'Windows',
      total: 40,
      note: 'Win32, COM, .NET 8 and WinUI 3 run; 3D only in software',
      rows: [
        ['Kernel basics', 75],
        ['C runtime', 75],
        ['Windows and GDI', 60],
        ['Languages and locales', 60],
        ['Networking', 55],
        ['COM and OLE', 50],
        ['Installers', 40],
        ['Driver model', 40],
        ['.NET', 35],
        ['Input methods', 35],
        ['Graphics APIs', 30],
        ['Audio and video', 30],
        ['Printing', 0],
      ],
    },
    {
      title: 'Linux',
      total: 30,
      note: 'Command-line programs about 70%, desktop programs about 25%',
      rows: [
        ['Processes, signals, terminals', 80],
        ['Files', 70],
        ['System calls', 65],
        ['X11', 65],
        ['Sandboxes and containers', 65],
        ['Networking', 55],
        ['Wayland', 0],
        ['D-Bus', 0],
        ['Sound', 0],
        ['Debugging (ptrace)', 0],
      ],
    },
    {
      title: 'Platform',
      total: 35,
      note: 'Shared by both: hardware, installation and the GPU',
      rows: [
        ['Robustness', 55],
        ['Installation', 50],
        ['Redistribution', 50],
        ['Real hardware', 35],
        ['GPU acceleration', 5],
      ],
    },
  ] as { title: string; total: number | null; note: string; rows: [string, number][] }[],
  conformanceTitle: 'Measured against the real thing',
  conformanceBody: 'Test suites fainux’s authors did not write, judged by what real Linux and Windows 11 pass.',
  conformanceMore: 'Every test and why it fails',
  ctaTitle: 'Boot it yourself',
  ctaBody:
    'The release is a zip with a disk image, open-source programs and scripts for QEMU on Linux, WSL, macOS and Windows; a smaller build boots in a web page.',
  ctaButton: 'Try it',
  footer:
    'fainux is licensed under the Apache License 2.0. Windows is a trademark of Microsoft; Linux is a registered trademark of Linus Torvalds. fainux is not affiliated with Microsoft or the Linux Foundation.',
};
