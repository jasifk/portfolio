import Link from "next/link"

import { ThemeToggle } from "@/components/editorial/theme-toggle"

const nav = [
  { title: "Work", href: "/#work" },
  { title: "About", href: "/#about" },
  { title: "Contact", href: "/#contact" },
]

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-6 pt-8 sm:pt-12">
      <Link
        href="/"
        className="text-sm font-medium tracking-tight text-ink transition-colors hover:text-accent"
      >
        Jasif Shameem
      </Link>
      <nav className="flex items-center gap-5 text-sm text-muted sm:gap-7">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="transition-colors hover:text-ink"
          >
            {item.title}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  )
}
