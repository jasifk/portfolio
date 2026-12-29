import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import { siteConfig } from "@/config/site"
import { getProject, projects, type ArchitectureLayer } from "@/config/work"
import { caseStudyJsonLd } from "@/lib/structured-data"
import { JsonLd } from "@/components/json-ld"

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Params
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}

  const title = `${project.name} case study`
  const url = `/work/${project.slug}`
  const image = `/api/og?${new URLSearchParams({
    title: project.name,
    subtitle: project.summary,
  })}`

  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: siteConfig.name,
      title: `${title} · ${siteConfig.name}`,
      description: project.summary,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${siteConfig.name}`,
      description: project.summary,
      images: [image],
      creator: siteConfig.xHandle,
    },
  }
}

function Architecture({
  layers,
  note,
}: {
  layers: ArchitectureLayer[]
  note?: string
}) {
  return (
    <figure className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <ol className="space-y-0">
        {layers.map((layer, i) => (
          <li key={layer.label}>
            <div className="grid grid-cols-[7rem_1fr] items-center gap-4 sm:grid-cols-[9rem_1fr]">
              <span className="ed-label !text-[0.65rem]">{layer.label}</span>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {i < layers.length - 1 && (
              <div className="grid grid-cols-[7rem_1fr] gap-4 sm:grid-cols-[9rem_1fr]">
                <span />
                <span
                  aria-hidden
                  className="ml-4 h-5 w-px bg-gradient-to-b from-line to-muted/60"
                />
              </div>
            )}
          </li>
        ))}
      </ol>
      {note && (
        <figcaption className="mt-5 text-xs text-muted">{note}</figcaption>
      )}
    </figure>
  )
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]

  const meta = [
    { label: "Role", value: project.role },
    ...(project.team ? [{ label: "Team", value: project.team }] : []),
    { label: "Stack", value: project.stack.join(", ") },
  ]

  return (
    <article className="pb-20 pt-16 sm:pt-20">
      <JsonLd data={caseStudyJsonLd(project)} />
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-3.5" />
        All work
      </Link>

      <header className="mt-10">
        <p className="ed-label">Case study</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.035em] sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 text-balance text-lg leading-relaxed text-muted">
          {project.summary}
        </p>

        <dl className="mt-10 space-y-3 border-y border-line py-6 text-sm">
          {meta.map((m) => (
            <div
              key={m.label}
              className="grid grid-cols-[6.5rem_1fr] gap-4 sm:grid-cols-[8rem_1fr]"
            >
              <dt className="text-muted">{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[6.5rem_1fr] gap-4 sm:grid-cols-[8rem_1fr]">
            <dt className="text-muted">Live</dt>
            <dd>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="ed-link inline-flex items-center gap-0.5"
              >
                {project.link.replace(/^https?:\/\//, "")}
                <ArrowUpRight className="size-3.5" />
              </a>
            </dd>
          </div>
        </dl>
      </header>

      {/* Bleeds slightly wider than the text column on larger screens */}
      <div className="mt-12 overflow-hidden rounded-xl border border-line bg-surface sm:-mx-12">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={1000}
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>

      <div className="mt-14 space-y-12 text-[1.0625rem] leading-relaxed">
        <section>
          <h2 className="ed-label">The problem</h2>
          <p className="mt-4">{project.challenge}</p>
        </section>

        <section>
          <h2 className="ed-label">What I did</h2>
          <p className="mt-4">{project.approach}</p>
          <ul className="mt-6 space-y-2.5 text-base">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
                />
                {h}
              </li>
            ))}
          </ul>
        </section>

        {project.architecture && (
          <section>
            <h2 className="ed-label">Architecture</h2>
            <div className="mt-5">
              <Architecture
                layers={project.architecture}
                note={project.architectureNote}
              />
            </div>
          </section>
        )}

        <section>
          <h2 className="ed-label">Outcome</h2>
          <p className="mt-4">{project.outcome}</p>
        </section>
      </div>

      {next && next.slug !== project.slug && (
        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-center justify-between border-t border-line pt-8"
        >
          <span>
            <span className="ed-label block">Next case study</span>
            <span className="mt-2 block text-2xl font-medium tracking-tight">
              {next.name}
            </span>
          </span>
          <ArrowRight className="size-5 text-muted transition-all group-hover:translate-x-1 group-hover:text-ink" />
        </Link>
      )}
    </article>
  )
}
