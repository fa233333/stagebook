import Link from "next/link";

const links = [
  { href: "/", label: "总览" },
  { href: "/stages", label: "阶段" },
  { href: "/handoff", label: "交接" },
  { href: "/eligibility", label: "资格" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-base font-semibold tracking-tight">
          Stagebook
        </Link>
        <nav className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 min-w-11 items-center px-2 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
