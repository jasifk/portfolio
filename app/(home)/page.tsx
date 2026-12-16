import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { siteConfig } from "@/config/site"
import { projects } from "@/config/work"

const stats = [
  { value: "7+", label: "Years building" },
  { value: "10+", label: "Projects shipped" },
  { value: "3", label: "Teams led" },
]

const stack = [
  { area: "Languages", tools: "TypeScript, JavaScript, SQL, Python" },
  { area: "Backend", tools: "Node.js, Express, RabbitMQ, Redis, REST, OAuth" },
  { area: "Data", tools: "PostgreSQL, MySQL, MongoDB" },
  { area: "Cloud", tools: "AWS (Lambda, SNS/SQS, EKS, S3, RDS), Docker, CircleCI" },
  { area: "Frontend", tools: "React, Next.js, React Native, Angular" },
]

const socials = [
  { label: "LinkedIn", href: siteConfig.links.linkedIn },
  { label: "GitHub", href: siteConfig.links.github },
  { label: "X", href: siteConfig.links.x },
]

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

// Structured data so search engines can show a rich result for the person
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/profile-pic.jpg`,
  jobTitle: "Backend Tech Lead",
  worksFor: { "@type": "Organization", name: "Winmore", url: "https://winmore.io" },
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs: [siteConfig.links.linkedIn, siteConfig.links.github, siteConfig.links.x],
  knowsAbout: ["Node.js", "TypeScript", "AWS", "PostgreSQL", "Microservices"],
}

// Flip to true to show the "Open to select projects" status in the hero
const SHOW_AVAILABILITY = false

function rise(delayMs: number) {
  return { animationDelay: `${delayMs}ms` }
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* ===== HERO ===== */}
      <section className="py-20 sm:pb-24 sm:pt-28">
        <div className="animate-rise flex items-center gap-3" style={rise(0)}>
          <Image
            src="/profile-pic.jpg"
            alt="Jasif Shameem"
            width={44}
            height={44}
            priority
            className="size-11 rounded-full object-cover object-top grayscale-[20%]"
          />
          <div className="leading-tight">
            <p className="text-sm font-medium">Jasif Shameem</p>
            <p className="text-sm text-muted">Tech Lead at Winmore</p>
          </div>
        </div>

        <h1
          className="animate-rise mt-10 text-balance text-[2.375rem] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[3.25rem]"
          style={rise(80)}
        >
          Backend tech lead building the systems behind{" "}
          <span className="font-serif font-normal italic tracking-[-0.01em] text-accent">
            global logistics pricing.
          </span>
        </h1>

        <p
          className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-muted"
          style={rise(160)}
        >
          At Winmore, I lead the backend of an AI-native platform where
          forwarders, brokers and carriers price freight and run their tenders.
          7+ years of Node.js, TypeScript and AWS, from the first commit to
          production.
        </p>

        <div
          className="animate-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm"
          style={rise(240)}
        >
          <a
            href={`mailto:${siteConfig.links.email}`}
            className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 font-medium text-canvas transition-opacity hover:opacity-85"
          >
            Get in touch
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          {SHOW_AVAILABILITY && (
            <span className="inline-flex items-center gap-2 text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/50" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Open to select projects
            </span>
          )}
        </div>
      </section>

      {/* ===== SELECTED WORK ===== */}
      <section id="work" className="scroll-mt-8 border-t border-line py-16">
        <h2 className="ed-label">Selected work</h2>
        <div className="mt-10 space-y-16">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block"
            >
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={750}
                  sizes="(min-width: 672px) 624px, 100vw"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-medium tracking-tight">
                  {project.name}
                </h3>
                <span className="shrink-0 text-sm text-muted">
                  {project.role}
                </span>
              </div>
              <p className="mt-1 text-muted">{project.summary}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium">
                Read case study
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="scroll-mt-8 border-t border-line py-16">
        <h2 className="ed-label">About</h2>
        <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed">
          <p>
            I&apos;m a backend tech lead and full-stack engineer based in
            Kerala, India. For over seven years I&apos;ve designed and built the
            parts of products people don&apos;t see: APIs, message queues,
            databases and the cloud infrastructure that keeps them running.
          </p>
          <p className="text-muted">
            Most of my work lives in the Node.js ecosystem, with TypeScript and
            Express on top of PostgreSQL, Redis and RabbitMQ. I do my best work
            in small startup teams, close to product, turning loose ideas into
            software that holds up.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-3 border-y border-line py-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-serif text-4xl leading-none">{stat.value}</dd>
              <dd className="mt-2 text-xs text-muted sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>

        <dl className="mt-10 space-y-3 text-sm">
          {stack.map((row) => (
            <div
              key={row.area}
              className="grid grid-cols-[6.5rem_1fr] gap-4 sm:grid-cols-[8rem_1fr]"
            >
              <dt className="text-muted">{row.area}</dt>
              <dd>{row.tools}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="scroll-mt-8 border-t border-line py-16">
        <h2 className="ed-label">Contact</h2>
        <p className="mt-8 text-balance text-2xl font-medium leading-snug tracking-[-0.02em] sm:text-3xl">
          Have a hard backend problem, or a product to build?{" "}
          <span className="font-serif font-normal italic text-accent">
            Let&apos;s talk.
          </span>
        </p>
        <a
          href={`mailto:${siteConfig.links.email}`}
          className="ed-link mt-6 inline-block text-lg"
        >
          {siteConfig.links.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 transition-colors hover:text-ink"
              >
                {s.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
