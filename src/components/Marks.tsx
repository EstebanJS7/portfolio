import type { ReactNode } from "react";

/** Simple one-colour marks for the Apyte ecosystem and its products. They paint with currentColor. */
const marks: Record<string, ReactNode> = {
  // A centre and what turns around it.
  apyte: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="12" cy="3" r="1.9" />
      <circle cx="19.8" cy="16.5" r="1.9" />
      <circle cx="4.2" cy="16.5" r="1.9" />
    </>
  ),
  // Paw.
  mymbapp: (
    <>
      <ellipse cx="12" cy="16" rx="5" ry="4.2" />
      <circle cx="5.2" cy="10.6" r="2.1" />
      <circle cx="9.3" cy="6.2" r="2.2" />
      <circle cx="14.7" cy="6.2" r="2.2" />
      <circle cx="18.8" cy="10.6" r="2.1" />
    </>
  ),
  // Price tag.
  nemuapp: (
    <path
      fillRule="evenodd"
      d="M12.6 2.5H20a1.5 1.5 0 0 1 1.5 1.5v7.4a1.5 1.5 0 0 1-.44 1.06l-8.6 8.6a1.5 1.5 0 0 1-2.12 0l-7.4-7.4a1.5 1.5 0 0 1 0-2.12l8.6-8.6a1.5 1.5 0 0 1 1.06-.44ZM16.5 9.4a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8Z"
    />
  ),
  // Sheet of paper with entries.
  kuatiapp: (
    <path
      fillRule="evenodd"
      d="M6.5 2.5h8.2l4.8 4.8v12.7a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1.5-1.5ZM8 10.2v1.8h8v-1.8H8Zm0 3.6v1.8h8v-1.8H8Zm0 3.6v1.8h5v-1.8H8Z"
    />
  ),
  // Clay oven: a dome with its mouth.
  tatakuapp: (
    <path
      fillRule="evenodd"
      d="M12 4a9 9 0 0 1 9 9v5.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.500V13a9 9 0 0 1 9-9Zm0 8.500a3.500 3.500 0 0 0-3.500 3.500v4h7v-4a3.500 3.500 0 0 0-3.500-3.500Z"
    />
  ),
};

export function Mark({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {marks[id]}
    </svg>
  );
}
