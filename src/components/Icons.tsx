import type { ReactElement } from 'react';
import type { InkIcon } from '../data';

const paths: Record<InkIcon, ReactElement> = {
  golf: (
    <>
      <path d="M8 21V3l9 4-9 4" />
      <ellipse cx="12" cy="21" rx="7" ry="1.5" />
    </>
  ),
  cooking: (
    <>
      <path d="M3 11h18" />
      <path d="M5 11v6a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-6" />
      <path d="M9 7c0-1.5 1-1.5 1-3" />
      <path d="M14 7c0-1.5 1-1.5 1-3" />
    </>
  ),
  tennis: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.6 5.6c3.2 3.2 3.2 9.6 0 12.8" />
      <path d="M18.4 5.6c-3.2 3.2-3.2 9.6 0 12.8" />
    </>
  ),
  cat: (
    <>
      <path d="M5 10V4l4 3h6l4-3v6" />
      <path d="M5 10c0 5.5 3 9 7 9s7-3.5 7-9" />
      <path d="M9.5 12.5v.01" />
      <path d="M14.5 12.5v.01" />
      <path d="M11 15h2l-1 1z" />
      <path d="M3 14h4" />
      <path d="M17 14h4" />
    </>
  ),
};

export function Icon({ name, size = 24, strokeWidth = 1.5 }: { name: InkIcon; size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
