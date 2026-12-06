export default function ChiliMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8.5 4.5c1-1 2.3-1.5 3-.8.6.6.3 1.7-.3 2.6 2.8-.6 5.6.4 7 2.6 1.7 2.7 1 7-2.2 10.2-3.4 3.4-8 4-10.7 1.3-2.6-2.6-2.2-7 .9-10.2A10 10 0 0 1 8.5 4.5Z"
        fill="currentColor"
      />
      <path
        d="M9 5c.6-.8 1.3-1.2 1.7-.9"
        stroke="var(--background)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
