// The wishlist's words: what Windows users have wanted for years, and where fainux stands on each.

/** granted: fainux does it. partly: some of it. open: up for grabs. */
export type WishStatus = 'granted' | 'partly' | 'open';

/** How high the fruit hangs: low takes days in one program, mid weeks, top a part of the system. */
export type Height = 'low' | 'mid' | 'top';

export type Wish = {
  title: string;
  /** What Windows does, or doesn't. */
  windows: string;
  /** What fainux does, or would do. */
  fainux: string;
  status: WishStatus;
  height: Height;
  /** Where in fainux's source to start. */
  where: string[];
};

export const wishlist = {
  title: 'The Windows wishlist',
  description:
    'Things Windows users have asked for for years, that are possible and never shipped. fainux has its own kernel, window manager and desktop, so it can grant them. Some are done; the rest are up for grabs.',
  badge: 'Low-hanging fruit, picked in the open',
  heroTitle: ['Windows never got round to these.', 'fainux can.'],
  heroBody:
    'Things Windows users have wanted for twenty years that never shipped. fainux owns everything from the kernel to the taskbar, so nothing stands in the way: pick a fruit, send a pull request, and it is yours.',
  claim: 'Claim it',
  suggest: 'Suggest a wish',
  howTo: 'How to take part',
  counts: { granted: 'granted', partly: 'partly there', open: 'up for grabs' },
  treeNote: 'Every wish is a fruit, at the height it hangs: green ones are picked. Click one to read it.',

  status: { granted: 'Granted', partly: 'Partly there', open: 'Up for grabs' },
  onWindows: 'On Windows',
  onFainux: 'On fainux',
  startIn: 'Start in',

  grantedTitle: 'Already granted',
  grantedBody: 'Wishes fainux grants today, most of them because it was built that way from the first day.',

  heights: {
    low: {
      title: 'Low-hanging fruit',
      body: 'A few days in one program or one part of the kernel. A good first pull request.',
    },
    mid: {
      title: 'Higher up the tree',
      body: 'A few weeks, across a couple of parts of the system.',
    },
    top: {
      title: 'The top of the tree',
      body: 'The big ones: a new part of the system, and the headline of a release.',
    },
  },

  wishes: [
    // Granted
    {
      title: 'Delete or replace a file that is open',
      windows:
        '“The action can’t be completed because the file is open in another program.” A file in use cannot be deleted, renamed over or replaced.',
      fainux:
        'Deleting or replacing a file always works. Programs that have it open keep reading what they had, as on Linux, and the space is freed when the last of them closes it.',
      status: 'granted',
      height: 'mid',
      where: ['kernel/src/ntfs.rs'],
    },
    {
      title: 'Linux programs without a virtual machine',
      windows:
        'WSL 1, which ran Linux programs on the NT kernel itself, gets no new features. WSL 2 runs a Linux kernel in a virtual machine, and its graphical programs come through WSLg.',
      fainux:
        'One kernel speaks both the NT and the Linux system calls. An X server of fainux’s own draws GTK, Qt and Firefox for Linux as ordinary windows, each with its own taskbar button.',
      status: 'granted',
      height: 'top',
      where: ['kernel/src/linux.rs', 'tests/src/xserver/'],
    },
    {
      title: 'One set of files, at full speed, both ways',
      windows:
        'WSL 2 reaches C: through a network file-system protocol (9P), many times slower than its own disk; its own files live in a virtual disk image.',
      fainux:
        'Windows’ drives are /c, /d … for Linux programs, and Linux’s / is drive Z: for Windows programs, File Explorer’s “Linux”. Both go through the same kernel, so a file saved on one side is there on the other at once.',
      status: 'granted',
      height: 'mid',
      where: ['kernel/src/lxdrive.rs', 'kernel/src/vfs.rs'],
    },
    {
      title: 'A local account, nothing to sign in to online',
      windows:
        'Windows 11 Home and Pro ask for a Microsoft account and an internet connection during setup, and Microsoft keeps closing the ways around it.',
      fainux:
        'Accounts are local, kept in the SAM where Windows keeps them, with User Account Control as on Windows. There is nothing online to sign in to.',
      status: 'granted',
      height: 'mid',
      where: ['kernel/src/sam.rs', 'kernel/src/uac.rs'],
    },
    {
      title: 'Linux partitions in File Explorer',
      windows:
        'Windows cannot read an ext4 partition. Under WSL 2, `wsl --mount` can, as an administrator, through the virtual machine.',
      fainux:
        'fainux’s own ext4 volume is drive Z:, read and written by Windows and Linux programs alike. Still to do: any ext4 partition on the disk, such as a dual-boot Linux’s, as a drive letter of its own.',
      status: 'partly',
      height: 'mid',
      where: ['kernel/src/ext4.rs', 'kernel/src/lxdrive.rs'],
    },

    // Low-hanging fruit
    {
      title: 'The taskbar on any edge',
      windows:
        'Windows 11 took away moving the taskbar to the top or the sides. Putting it back is among the most voted requests in the Feedback Hub.',
      fainux:
        'The taskbar is an ordinary Win32 program of fainux’s own: a setting for the edge, and the windows’ work area following it.',
      status: 'open',
      height: 'low',
      where: ['tests/src/explorer.c', 'kernel/src/wm.rs'],
    },
    {
      title: 'Folder sizes in File Explorer',
      windows:
        'File Explorer has never shown how big a folder is in its Size column; people install WinDirStat or WizTree for it.',
      fainux:
        'File Explorer is fainux’s own: fill the Size column for folders, in the background, so the list never waits for it.',
      status: 'open',
      height: 'low',
      where: ['tests/src/explorer.c'],
    },
    {
      title: 'Suspend a program from Task Manager',
      windows:
        'Task Manager can end a program but not pause it; for that you need Resource Monitor or Process Explorer.',
      fainux: 'Task Manager already shows which processes are suspended. Add Suspend and Resume beside End task.',
      status: 'open',
      height: 'low',
      where: ['tests/src/taskmgr.c'],
    },
    {
      title: 'Always on top, for any window',
      windows: 'Only programs that offer it can stay on top; for the rest there is PowerToys.',
      fainux: 'The window manager is in fainux’s kernel: an “Always on top” item in every window’s system menu.',
      status: 'open',
      height: 'low',
      where: ['kernel/src/wm.rs', 'dlls/user32/src/menu.rs'],
    },
    {
      title: 'See who has a file open',
      windows:
        'Finding which program holds a file takes Resource Monitor’s search or Process Explorer’s “Find handle”.',
      fainux:
        'The kernel knows every handle: an “Open in” list in a file’s Properties, with a button to switch to each program.',
      status: 'open',
      height: 'low',
      where: ['kernel/src/ob.rs', 'tests/src/explorer.c'],
    },
    {
      title: 'Paths longer than 260 characters, everywhere',
      windows:
        'Long paths need both a system policy and a manifest in each program, and File Explorer itself still stops at 260 characters.',
      fainux:
        'Make sure nothing in fainux’s DLLs, its File Explorer or its Open and Save dialogs stops at MAX_PATH, and prove it with a test.',
      status: 'open',
      height: 'low',
      where: ['dlls/ntdll/src', 'dlls/kernel32/src/file.rs', 'tests/src/explorer.c'],
    },

    // Higher up the tree
    {
      title: 'Run a program in another language’s code page',
      windows:
        'Japanese games and older Chinese programs show mojibake unless the whole system’s locale is changed. Microsoft’s AppLocale stopped at Windows XP, and the UTF-8 option is still marked Beta.',
      fainux:
        'fainux already has a code page of its own (GBK). Make it per program: “Run as Japanese, Traditional Chinese, Korean or UTF-8” in its Properties, with no tool like Locale Emulator.',
      status: 'open',
      height: 'mid',
      where: ['dlls/kernel32/src', 'kernel/src/registry.rs'],
    },
    {
      title: 'Tabs for any window',
      windows: 'Microsoft tried tabs for every window, called Sets, in Insider builds in 2018, and withdrew them.',
      fainux:
        'The window manager is fainux’s own: drop one window’s title bar onto another’s and they share a frame with tabs, whatever programs they are.',
      status: 'open',
      height: 'mid',
      where: ['kernel/src/wm.rs', 'dlls/user32/src/snap.rs'],
    },
    {
      title: 'Virtual desktops, one monitor at a time',
      windows: 'Switching virtual desktops switches every monitor at once; asked for since Windows 10.',
      fainux: 'Virtual desktops in fainux’s window manager, from the start switched per monitor.',
      status: 'open',
      height: 'mid',
      where: ['kernel/src/wm.rs', 'tests/src/explorer.c'],
    },
    {
      title: 'Uninstall that leaves nothing behind',
      windows:
        'Uninstallers leave files in AppData and keys in the registry; Revo Uninstaller and friends exist for that.',
      fainux:
        'The registry and the file systems are fainux’s own: record what each installer writes, and take back exactly that when the program is removed.',
      status: 'open',
      height: 'mid',
      where: ['kernel/src/registry.rs', 'kernel/src/ntfs.rs', 'tests/src/settings.c'],
    },
    {
      title: 'Search every file name at once',
      windows:
        'Windows Search indexes slowly and misses things; people install Everything, which reads NTFS’s own tables.',
      fainux:
        'fainux’s NTFS driver reads the MFT itself: keep every name in memory and search it as you type, in Start and in File Explorer.',
      status: 'open',
      height: 'mid',
      where: ['kernel/src/ntfs.rs', 'tests/src/explorer.c'],
    },

    // The top of the tree
    {
      title: 'A bad driver does not keep the machine from starting',
      windows:
        'In July 2024 one faulty CrowdStrike driver stopped about 8.5 million Windows machines at boot; each had to be fixed by hand in Safe Mode. Windows 8 hid “Last Known Good Configuration”.',
      fainux:
        'fainux loads .sys drivers itself. Remember which driver the last boot crashed in, skip it after a second crash, and say so on the desktop. Then go further: unload a driver that faults instead of stopping the machine.',
      status: 'open',
      height: 'top',
      where: ['kernel/src/io.rs', 'kernel/src/pnp.rs', 'kernel/src/scm.rs'],
    },
    {
      title: '16-bit programs on a 64-bit system',
      windows:
        '64-bit Windows has never run 16-bit programs, and Windows 11 comes only in 64-bit, so old games, installers and business programs from the Windows 3.1 days cannot run at all.',
      fainux:
        'Win16 programs are 16-bit protected-mode code, which an x64 processor runs in compatibility mode from 16-bit segments in an LDT, and fainux owns its LDT. An NE loader and the 16-bit KERNEL, USER and GDI on top of the 32-bit ones; DOS programs after that, in an emulator.',
      status: 'open',
      height: 'top',
      where: ['kernel/src/arch.rs', 'kernel/src/pe.rs'],
    },
    {
      title: 'Updates without restarting',
      windows:
        'Updates replace files in use at the next restart, so Windows asks to restart, and sometimes restarts on its own.',
      fainux:
        'Files in use can already be replaced. Take it the rest of the way: restart only the services and programs that loaded what changed, and keep the rest running.',
      status: 'open',
      height: 'top',
      where: ['kernel/src/scm.rs', 'kernel/src/process.rs'],
    },
  ] satisfies Wish[],

  steps: [
    {
      title: 'Pick a wish',
      body: 'One that is up for grabs. The low-hanging ones are good first pull requests.',
    },
    {
      title: 'Claim it',
      body: '“Claim it” opens an issue with the wish’s name, so two people don’t pick the same fruit.',
    },
    {
      title: 'Build it, with a test',
      body: 'fainux’s tests run under fainux and under Windows and compare the output, so a wish comes with proof that it works.',
    },
    {
      title: 'It’s yours',
      body: 'When the pull request is merged, the wish moves to “Already granted”, with your name on it.',
    },
  ],

  spareGranted: {
    title: 'The next one could be yours',
    body: 'Every wish below that gets picked moves up here, with the name of whoever picked it.',
    link: 'Pick a wish',
  },
  spareOpen: {
    title: 'Your wish here',
    body: 'Something Windows never did that belongs on this list?',
    link: 'Suggest a wish',
  },

  ctaTitle: 'Missing a wish?',
  ctaBody:
    'Something Windows has made you wait for, that ought to be possible? Tell us. The best wishes are ones many people share and Windows could do, but never did.',
};
