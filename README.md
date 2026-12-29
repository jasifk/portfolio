# jasif.me

Personal site of Jasif Shameem, backend tech lead. It has a short intro and case studies of the systems I've built.

**Live at [www.jasif.me](https://www.jasif.me)**

[![Home page of jasif.me](.github/screenshot.png)](https://www.jasif.me)

## Built with

- [Next.js 15](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS, with light and dark themes
- Geist, Geist Mono and Instrument Serif
- Hosted on Vercel

## Run it locally

You need Node.js 22 or newer and [pnpm](https://pnpm.io) 9.

```bash
pnpm install
pnpm dev
```

Then open [localhost:3000](http://localhost:3000). No environment variables are needed.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm preview` | Build for production and serve it locally |
| `pnpm typecheck` | Check types |
| `pnpm lint` | Run ESLint |
| `pnpm format:write` | Format with Prettier |

## Where things are

| Path | Contents |
| --- | --- |
| `config/site.ts` | Name, titles, descriptions, site URL and social links |
| `config/work.ts` | Case study content |
| `app/(home)` | Home page and the `/work/[slug]` case study pages |
| `app/api/og` | Generates the link preview images |
| `app/sitemap.ts` | Generates the sitemap |
| `lib/structured-data.ts` | Schema.org data for search engines |
| `styles/globals.css` | Theme colors for light and dark mode |

## Add a case study

1. Put a screenshot in `public/`.
2. Add an entry to `projects` in `config/work.ts`.

The page, link preview image, structured data and sitemap entry are all generated from that entry. When you change content later, update its `updated` date so search engines see the change. The home page's date is in `config/site.ts`.

## Credits

Started from the [shadcn/ui Next.js template](https://github.com/shadcn-ui/next-template) (MIT).
