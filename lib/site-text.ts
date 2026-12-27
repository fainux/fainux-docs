// The home page's words.

export const site = {
  tagline: 'a Windows-compatible kernel written in Rust',
  description:
    'fainux is an x64 kernel written from scratch in Rust that runs unmodified Windows programs and unmodified Windows kernel drivers. Not Linux, not Wine.',
  badge: 'Early feasibility probe · started December 2026',
  heroTitle: ['Windows programs and drivers,', 'on a kernel written from scratch.'],
  heroBody:
    'fainux is an x64 kernel in Rust that aims to be binary-compatible with Windows NT. It boots on UEFI and runs unmodified .exe programs and unmodified .sys drivers. The kernel, the system calls and the user-mode system DLLs are all its own: it is not built on Linux or Wine.',
  getStarted: 'Get started',
  whatRuns: 'What runs',
  source: 'Source',
  desktopAlt: 'The fainux desktop, booted from the release image',
  stats: [
    { value: 'Unmodified', label: '.exe and .sys files from Windows and third parties' },
    { value: 'Rust', label: 'kernel, NT system calls and the system DLLs' },
    { value: 'x64 · x86 · ELF', label: '64-bit, 32-bit (WoW64) and static Linux programs' },
    { value: 'SMP', label: 'threads on every processor, preempted by the APIC timer' },
  ],
  pillarsTitle: 'Three ideas behind it',
  pillars: [
    {
      title: 'Binary-compatible with NT',
      body: 'A PE loader, NT system calls behind ntdll.dll, and kernel32, user32, gdi32 and friends rewritten in Rust. Programs built with MSVC, MinGW or Rust print exactly what they print on Windows.',
    },
    {
      title: 'Real Windows drivers',
      body: 'An I/O manager, Plug and Play, Storport, NDIS and a small dxgkrnl laid out like Windows’, so Microsoft’s own USB, NVMe and network drivers and Red Hat’s virtio drivers load unmodified.',
    },
    {
      title: 'Checked against Windows',
      body: 'An oracle runs every test under fainux and natively and compares the output character by character. Written clean-room: from public documentation, SDK and WDK headers and black-box comparison.',
    },
  ],
  appsTitle: 'What runs, unmodified',
  appsBody: 'Official builds, copied or downloaded as they are, with no patches to the programs.',
  appGroups: [
    {
      title: 'From Windows 11',
      items: ['Notepad', 'cmd.exe', 'Registry Editor', 'Character Map', 'tar', 'curl', 'winver'],
    },
    {
      title: 'Big applications',
      items: ['Chromium', 'Visual Studio Code', 'LibreOffice', 'Blender', 'Godot editor', 'Notepad++'],
    },
    { title: 'Games and media', items: ['Quake (OpenGL)', 'Chocolate Doom', 'ffplay', 'SumatraPDF', 'NetSurf'] },
    {
      title: 'Runtimes and UI stacks',
      items: ['.NET 8 · PowerShell 7', 'Windows Forms', 'Python · Tk', 'WinUI 3', 'Direct3D 11 (WARP)'],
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
    ['stornvme.sys', 'Microsoft’s NVMe miniport on fainux’s Storport; NTFS read-only'],
    ['vmxnet3.sys', 'VMware’s network card through a small NDIS'],
    ['viogpudo.sys · viostor.sys', 'Red Hat’s virtio display and disk drivers'],
    ['PROCEXP152.SYS', 'Process Explorer’s own kernel driver'],
    ['null.sys · beep.sys', 'the first two, and still in the demo'],
  ],
  ctaTitle: 'Boot it yourself',
  ctaBody: 'The release is a small zip with a disk image and scripts for QEMU on Linux, WSL, macOS and Windows.',
  ctaButton: 'Try it',
  footer:
    'fainux is licensed under the Apache License 2.0. Windows is a trademark of Microsoft; fainux is not affiliated with Microsoft.',
};
