import { LocalTime } from "@/components/editorial/local-time"

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-2xl flex-col gap-2 border-t border-line px-6 py-10 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Jasif Shameem</p>
      <p>
        Kerala, India · <LocalTime />
      </p>
    </footer>
  )
}
