type Props = {
  className?: string;
  ariaHidden?: boolean;
};

export function HelixMark({ className, ariaHidden = true }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M4 4 C 12 8, 12 16, 20 20" />
      <path d="M4 20 C 12 16, 12 8, 20 4" />
    </svg>
  );
}
