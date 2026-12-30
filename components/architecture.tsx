import { basePath } from '@/lib/shared';

// fainux's architecture diagram, drawn by tools/archsvg.py in fainux's repository: one file
// for each theme, switched by the site's own light and dark, not the system's.
export function ArchitectureDiagram({ className = '' }: { className?: string }) {
  const alt =
    "The architecture of fainux: Windows programs on fainux's system DLLs and Linux programs on their own libraries, both making system calls into the Fasbin kernel, which hosts unmodified Windows drivers";
  return (
    <div className={className}>
      <img
        src={`${basePath}/architecture.svg`}
        alt={alt}
        width={1040}
        height={860}
        className="block h-auto w-full dark:hidden"
      />
      <img
        src={`${basePath}/architecture-dark.svg`}
        alt={alt}
        width={1040}
        height={860}
        className="hidden h-auto w-full dark:block"
      />
    </div>
  );
}
