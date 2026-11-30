# Ulises Gatica — Digital Marketing & Web Design

Official business website. **Helping Your Business Generate More Leads.**

Built with [Astro](https://astro.build) (static output), TypeScript, and Tailwind CSS v4. Hosted on Netlify.

## Commands

| Command           | Action                                          |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Install dependencies                            |
| `npm run dev`     | Start the dev server at `localhost:4321`        |
| `npm run build`   | Type-check (`astro check`) and build to `dist/` |
| `npm run preview` | Preview the production build locally            |

Requires Node 22 (see `.nvmrc`).

## Project structure

```
src/
├── assets/brand/        Brand artwork (UG monogram — never redraw)
├── components/
│   ├── home/            Homepage sections (Hero, ServicesOverview, CtaBand)
│   ├── layout/          Header (with mobile menu) and Footer
│   └── ui/              Reusable pieces: Button, Container, Logo, SectionHeading,
│                        PageHeader, Placeholder, PendingSection, FlowLines, ServiceIcon
├── config/site.ts       Business name, tagline, navigation, contact details, socials
├── data/services.ts     The three core services
├── layouts/BaseLayout.astro   HTML shell, SEO meta, fonts, header + footer
├── pages/               One file per route: index, services, portfolio, about, contact, 404
└── styles/global.css    Tailwind import + Espresso & Champagne design tokens
```

## Where to update things

- **Business details, nav, contact info, social links:** `src/config/site.ts`.
  Contact channels set to `null` are hidden automatically, so only confirmed details appear.
- **Services:** `src/data/services.ts`.
- **Brand colors and fonts:** the `@theme` block in `src/styles/global.css`.
- **Logo:** `src/assets/brand/ug-monogram.png`. Replace the file (same name) when a clean,
  transparent logo export is ready.
- **Unfinished content:** search for `<Placeholder` and `<PendingSection` to find every spot
  still waiting on final copy.

## Brand: Espresso & Champagne

| Token       | Hex       | Use                               | Tailwind class        |
| ----------- | --------- | --------------------------------- | --------------------- |
| Espresso    | `#231A16` | Primary dark background           | `bg-espresso`         |
| Champagne   | `#C7A87A` | Highlights and accents            | `text-champagne`      |
| Cream       | `#F4E9DA` | Primary text and light background | `text-cream`          |
| Taupe       | `#8E7A68` | Secondary text and accents        | `text-taupe`          |

Taupe on Espresso is 4.2:1 contrast, so use it for large text, borders, and decoration.
For small secondary text, use `text-cream/75`.

Fonts (self-hosted via Fontsource): Cormorant Garamond for headings, Manrope for body text.

## Deployment (Netlify)

`netlify.toml` defines everything Netlify needs:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 22

To connect: in Netlify, choose **Add new site → Import an existing project → GitHub**, then
select this repository. Netlify reads the settings from `netlify.toml`. Every push to `main`
deploys to production, and every pull request gets a preview deploy.

`astro.config.mjs` reads Netlify's `URL` environment variable for canonical URLs. Set `site`
to the final domain once it is connected.

## Roadmap

- [x] Phase 1: project setup, brand tokens, layout, header/nav/footer, homepage structure, routes, Netlify config
- [ ] Section-by-section content: Services, Pricing, Portfolio, About
- [ ] Contact popup, Facebook Messenger, click-to-call, contact forms
- [ ] Clean transparent logo asset
