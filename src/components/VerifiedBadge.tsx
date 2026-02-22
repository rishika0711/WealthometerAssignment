export function VerifiedBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-4 py-2 shadow-sm">
      <svg
        width="14"
        height="11"
        viewBox="0 0 12 9"
        fill="none"
        className="text-white"
      >
        <path
          d="M1 4.5L4.5 8L11 1.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-sm font-semibold text-white">Verified Analysis</span>
    </div>
  );
}