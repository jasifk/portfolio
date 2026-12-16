import { SiteFooter } from "@/components/editorial/site-footer"
import { SiteHeader } from "@/components/editorial/site-header"

interface HomeLayoutProps {
  children: React.ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6">{children}</main>
      <SiteFooter />
    </div>
  )
}
