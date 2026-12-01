import { Link } from "@tanstack/react-router";

interface Props {
  href: string;
  label: string;
}

export function NavLink({ href, label }: Props) {
  return (
    <Link
      to={href}
      className="group relative font-mono text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
      activeProps={{ className: "!text-foreground font-semibold" }}
      activeOptions={{ exact: href === "/" }}
    >
      {label}
      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[color:var(--brand-secondary)] transition-transform duration-200 group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
    </Link>
  );
}
