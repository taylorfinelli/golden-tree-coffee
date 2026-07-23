/**
 * The Golden Tree roundel.
 *
 * Drawn to the brief in the graphic guidelines: minimal, vintage, stamp-like.
 * The hanging blossoms nod to the golden shower tree; the ring makes it read
 * as a stamp at signage and cup sizes as well as in the nav.
 */
export default function TreeMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="24"
        cy="24"
        r="21"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.5"
      />
      {/* canopy */}
      <path
        d="M12.5 23c0-6.2 5.1-11.2 11.5-11.2S35.5 16.8 35.5 23"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16.5 27c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* trunk + branches */}
      <path
        d="M24 37.5V22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M24 29l-4.3-4.3M24 26.2l4.3-4.3"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* blossoms */}
      <circle cx="14.2" cy="27.2" r="1.05" fill="currentColor" />
      <circle cx="33.8" cy="27.2" r="1.05" fill="currentColor" />
      <circle cx="24" cy="15.2" r="1.05" fill="currentColor" />
      {/* ground line */}
      <path
        d="M17.5 37.5h13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
