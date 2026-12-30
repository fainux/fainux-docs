// The home page's words.

export const site = {
  tagline: 'a Windows- and Linux-compatible operating system written in Rust',
  description:
    'fainux is an x64 operating system written from scratch in Rust, from the kernel to the desktop. It runs unmodified Windows programs, unmodified Windows kernel drivers and unmodified Linux programs, side by side. Built on neither Linux nor Wine.',
  badge: 'Early feasibility probe · started December 2026',
  heroTitle: ['Windows and Linux programs,', 'on one OS written from scratch.'],
  heroBody:
    'fainux is an x64 operating system in Rust that aims to be binary-compatible with both Windows and Linux. It boots on UEFI or installs to a disk, signs you in to a desktop of its own, and runs unmodified .exe programs, unmodified .sys drivers and unmodified Linux ELF programs, side by side. The kernel, both system call layers, the system DLLs, the desktop and the X server are all its own: it is not built on the Linux kernel or Wine.',
  getStarted: 'Get started',
  whatRuns: 'What runs',
  source: 'Source',
  desktopAlt: 'The fainux desktop, booted from the release image',
  showcase: {
    name: 'fainux',
    est: 'Est 2026',
    line: ['One OS, two ABIs.', 'Windows and Linux programs.'],
    button: 'Read the docs',
  },
  stats: [
    { value: 'Unmodified', label: '.exe, .sys and ELF files from Windows, Linux and third parties' },
    { value: 'Rust', label: 'kernel, NT and Linux system calls, and the system DLLs' },
    {
      value: 'x64 · x86 · ELF',
      label: '64-bit and 32-bit (WoW64) Windows programs, static and dynamic Linux programs',
    },
    { value: 'SMP', label: 'threads on every processor, preempted by the APIC timer' },
  ],
  pillarsTitle: 'Four ideas behind it',
  pillars: [
    {
      title: 'Binary-compatible with NT',
      body: 'A PE loader, NT system calls behind ntdll.dll, and kernel32, user32, gdi32 and friends rewritten in Rust. Programs built with MSVC, MinGW or Rust print exactly what they print on Windows.',
    },
    {
      title: 'Linux programs beside them',
      body: 'The same kernel speaks the Linux x86-64 ABI, as WSL 1 does: glibc’s and musl’s ld.so, fork, signals, futexes, terminals, sockets, epoll and inotify. An X server of fainux’s own draws GTK, Qt and Firefox for Linux on the same desktop.',
    },
    {
      title: 'Real Windows drivers',
      body: 'An I/O manager, Plug and Play, KMDF, Storport, NDIS and a small dxgkrnl laid out like Windows’, so Microsoft’s USB and NVMe drivers, Intel’s and Realtek’s Ethernet drivers and Red Hat’s virtio drivers load unmodified.',
    },
    {
      title: 'Checked against Windows and Linux',
      body: 'An oracle runs every test under fainux and natively (Linux programs in WSL) and compares the output character by character. Written clean-room: from public documentation, SDK and WDK headers and black-box comparison.',
    },
  ],
  archTitle: 'How it is built',
  archBody:
    'Windows programs call fainux’s own system DLLs, Linux programs bring their own libraries, and both make system calls into one kernel, Fasbin, which also hosts unmodified Windows drivers.',
  archMore: 'Architecture',
  appsTitle: 'What runs, unmodified',
  appsBody: 'Official builds, copied or downloaded as they are, with no patches to the programs.',
  appGroups: [
    {
      title: 'From Windows 11',
      items: ['Notepad', 'cmd.exe', 'Registry Editor', 'Character Map', 'tar', 'curl', 'winver'],
    },
    {
      title: 'From Linux',
      items: [
        'Firefox',
        'gedit · Mousepad (GTK 3)',
        'GNOME System Monitor (GTK 4)',
        'FeatherPad (Qt 6) · Tk',
        'bash · nano · vi',
        'busybox’s 276 tools',
      ],
    },
    {
      title: 'Big applications',
      items: ['Chromium', 'Visual Studio Code', 'LibreOffice', 'Blender', 'Godot editor', 'Notepad++'],
    },
    { title: 'Games and media', items: ['Quake (OpenGL)', 'Chocolate Doom', 'ffplay', 'SumatraPDF', 'NetSurf'] },
    {
      title: 'Runtimes and UI stacks',
      items: [
        '.NET 8 · PowerShell 7',
        'Windows Forms',
        'Python · Tk',
        'WinUI 3',
        'Direct3D 11 (WARP)',
        'Vulkan (lavapipe) · DXVK',
      ],
    },
    {
      title: 'Tools and installers',
      items: ['Process Explorer', 'Process Monitor', 'PuTTY', 'WinSCP', 'NSIS and Inno Setup'],
    },
  ],
  allPrograms: 'The full list',
  galleryTitle: 'Screenshots',
  gallery: [
    {
      src: 'firefox.webp',
      alt: 'Firefox for Linux on fainux, showing fainux.org',
      caption: 'Mozilla’s Firefox for Linux, unmodified, drawn by fainux’s own X server, with its own taskbar button.',
    },
    {
      src: 'gnome.webp',
      alt: 'gedit and GNOME System Monitor on fainux',
      caption: 'GNOME’s gedit (GTK 3) and System Monitor (GTK 4), its numbers from fainux’s /proc and /sys.',
    },
    {
      src: 'blender.webp',
      alt: 'Blender 5.3 on fainux',
      caption: 'Blender 5.3, Cycles rendering in the viewport on four processors, through Mesa’s llvmpipe.',
    },
    {
      src: 'quake.webp',
      alt: 'QuakeSpasm on fainux',
      caption: 'QuakeSpasm on OpenGL with no GPU: 225 frames a second on four processors.',
    },
  ],
  driversTitle: 'Drivers that load as they are',
  drivers: [
    ['USBXHCI.SYS · USBHUB3.SYS · USBSTOR.SYS', 'Microsoft’s USB stack, with hot-plug, keyboards, mice and sticks'],
    ['stornvme.sys', 'Microsoft’s NVMe miniport on fainux’s Storport, with NTFS read and written'],
    [
      'e1i68x64.sys · rt640x64.sys · vmxnet3.sys',
      'Intel’s, Realtek’s and VMware’s Ethernet drivers through fainux’s NDIS',
    ],
    ['viogpudo.sys · viostor.sys', 'Red Hat’s virtio display and disk drivers'],
    ['PROCEXP152.SYS · PROCMON26.SYS', 'Process Explorer’s and Process Monitor’s own kernel drivers'],
    ['null.sys · beep.sys', 'the first two, and still in the demo'],
  ],
  progressTitle: 'How far along',
  progressBody:
    'How much of what most mainstream programs need is there, as of 2026-12-29. Estimates, not measurements: each area is weighted by how often programs use what is in it.',
  progressDetails: 'What each number covers',
  progress: [
    {
      title: 'Windows',
      total: 40,
      note: 'Win32, COM, .NET 8 and WinUI 3 run; 3D only in software',
      rows: [
        ['Kernel basics', 75],
        ['Windows and GDI', 60],
        ['C runtime', 60],
        ['Networking', 55],
        ['COM and OLE', 50],
        ['Installers', 45],
        ['Driver model', 40],
        ['.NET', 35],
        ['Graphics APIs', 30],
        ['Audio and video', 30],
        ['Input methods', 5],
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
        ['System calls', 60],
        ['Networking', 55],
        ['X11', 55],
        ['Sandboxes and containers', 5],
        ['Wayland', 0],
        ['D-Bus', 0],
        ['Sound', 0],
        ['Debugging (ptrace)', 0],
      ],
    },
    {
      title: 'Platform',
      total: null,
      note: 'Shared by both: hardware, installation and the GPU',
      rows: [
        ['Installation', 50],
        ['Robustness', 45],
        ['Real hardware', 35],
        ['Redistribution', 30],
        ['GPU acceleration', 5],
      ],
    },
  ] as { title: string; total: number | null; note: string; rows: [string, number][] }[],
  ctaTitle: 'Boot it yourself',
  ctaBody: 'The release is a small zip with a disk image and scripts for QEMU on Linux, WSL, macOS and Windows.',
  ctaButton: 'Try it',
  footer:
    'fainux is licensed under the Apache License 2.0. Windows is a trademark of Microsoft; Linux is a registered trademark of Linus Torvalds. fainux is not affiliated with Microsoft or the Linux Foundation.',
};
