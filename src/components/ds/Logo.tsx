export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className ?? "h-7 w-7"}
      role="img"
      aria-label="Jithin Narayanan logo"
    >
      <rect width="64" height="64" rx="14" className="fill-[color:var(--brand-primary)]" />
      <text
        x="32"
        y="43"
        fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
        fontSize="28"
        fontWeight="700"
        textAnchor="middle"
        fill="var(--brand-secondary)"
      >
        JN
      </text>
    </svg>
  );
}
