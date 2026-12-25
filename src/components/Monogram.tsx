/** Brand mark: E and J in one piece, joined at the base, with the tip of the J as the arrival point. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg className={`mono ${className}`} viewBox="11.5 12 76 76" aria-hidden="true">
      <path
        d="M47 25H22V75H60A17 17 0 0 0 77 58V33M22 50H44"
        fill="none"
        stroke="currentColor"
        strokeWidth="11"
      />
      <path className="mono-tip" d="M71.5 19.5H82.5V30H71.5Z" />
    </svg>
  );
}
