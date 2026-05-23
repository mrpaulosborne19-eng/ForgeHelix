export function HelixCorner({
  size = 240,
  opacity = 0.18,
  className,
}: {
  size?: number;
  opacity?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      style={{ opacity }}
      className={className}
      aria-hidden
    >
      <path d="M30 30 C 120 80, 120 160, 210 210" />
      <path d="M30 210 C 120 160, 120 80, 210 30" />
      <path
        d="M50 60 C 130 100, 130 140, 210 180"
        strokeWidth="0.5"
        opacity="0.6"
      />
      <path
        d="M30 80 C 120 110, 120 130, 210 160"
        strokeWidth="0.5"
        opacity="0.6"
      />
    </svg>
  );
}
