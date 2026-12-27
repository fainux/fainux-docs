import type { SVGProps } from 'react';

// Three petals, after the lotus on fainux's desktop.
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="fainux-petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc0ff" />
          <stop offset="1" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <path d="M16 27C9 24 4.5 18.5 4 11c5 .8 9.4 4 12 8.6Z" fill="url(#fainux-petal)" opacity=".7" />
      <path d="M16 27c7-3 11.5-8.5 12-16-5 .8-9.4 4-12 8.6Z" fill="url(#fainux-petal)" opacity=".7" />
      <path
        d="M16 3c4.6 4.2 6.6 9.4 6 14.6-.6 4.4-2.6 7.6-6 9.4-3.4-1.8-5.4-5-6-9.4C9.4 12.4 11.4 7.2 16 3Z"
        fill="url(#fainux-petal)"
      />
    </svg>
  );
}
