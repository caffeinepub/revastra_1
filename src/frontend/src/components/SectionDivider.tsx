/**
 * Decorative saffron-colored SVG divider between sections.
 * A repeating pattern of small dots/diamonds.
 */
export default function SectionDivider() {
  return (
    <div className="w-full overflow-hidden">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="16"
        viewBox="0 0 400 16"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        role="img"
        aria-label="Section divider"
      >
        <defs>
          <pattern
            id="saffron-dots"
            x="0"
            y="0"
            width="20"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="4"
              cy="8"
              r="1.5"
              fill="oklch(0.68 0.18 55)"
              opacity="0.55"
            />
            <circle
              cx="12"
              cy="4"
              r="1"
              fill="oklch(0.80 0.16 80)"
              opacity="0.40"
            />
            <circle
              cx="12"
              cy="12"
              r="1"
              fill="oklch(0.80 0.16 80)"
              opacity="0.40"
            />
          </pattern>
        </defs>
        <rect width="100%" height="16" fill="url(#saffron-dots)" />
      </svg>
    </div>
  );
}
