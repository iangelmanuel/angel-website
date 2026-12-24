<div align="center">

<img src="public/img/logo.webp" width="112" height="112" alt="Angel DM logo">

# Angel DM

### Bilingual portfolio (ES/EN) with two designs you can switch from the same URL

[![CI](https://github.com/iangeldm/angel-website/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iangeldm/angel-website/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-1.11.1-10B981)](CHANGELOG.md)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)](https://gsap.com/)
[![License](https://img.shields.io/badge/license-MIT-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Visit the site**](https://angel-website-pi.vercel.app) &nbsp;•&nbsp;
[**Getting started**](#getting-started) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

[<img src="public/img/angel-website.webp" width="880" alt="Hero in the TERMINAL design: profile photo, introduction and links to the projects and the CV">](https://angel-website-pi.vercel.app)

</div>

---

## What it is

The personal site of Angel De La Torre: who he is, what he has built and how to
contact him, in Spanish and English. Every project, certificate and piece of
business data lives in the repository and is resolved at build time.

- **Two designs over the same HTML**: `src/libs/design.ts` picks TERMINAL (`/`, pixel art) or FORMAL (`/formal`, classic) from the route.
- **One source of translations**: `src/i18n/ui.ts` holds each text once, by language and by design.
- **One configuration object**: `src/config/site.ts` (`SITE`) has contact, social links, services, FAQ and SEO.
- **Content under version control**: projects and certificates are Content Collections.

## Stack

[Astro](https://astro.build/) with static output, [React](https://react.dev/) only in
the islands that need state and [TypeScript](https://www.typescriptlang.org/) in
the whole project. [Tailwind CSS](https://tailwindcss.com/) does the styling and
[GSAP](https://gsap.com/) the animation. The contact form is validated with
React Hook Form and sends the emails with [Resend](https://resend.com/) from an
Astro Action.

## Getting started

Requirements:

- **Node.js** 26.13.0 or later (the version is in `.nvmrc`)
- **pnpm** 12.30.1 (set in `packageManager`; don't use npm or yarn)

```bash
git clone https://github.com/iangeldm/angel-website.git
cd angel-website
pnpm install
cp .env.template .env
pnpm dev
```

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `pnpm dev`            | Development server on `http://localhost:4321` |
| `pnpm build`          | Production build                              |
| `pnpm preview`        | Serve the production build locally            |
| `pnpm start`          | Serve the production build                    |
| `pnpm check`          | Type check                                    |
| `pnpm sync`           | Regenerate Astro's types                      |
| `pnpm eslint`         | Lint                                          |
| `pnpm prettier`       | Format the code                               |
| `pnpm prettier:check` | Check the formatting without writing          |

## Add a project

Create one file per language with the same image and the same schema
(`src/content.config.ts`):

```yaml
# src/content/projects/es/my-project.md
---
title: "My Project"
description: "What it solves, in one sentence."
publishDate: 2026-09-07
technologies: ["Astro", "TypeScript"]
githubUrl: { url: "https://github.com/iangeldm/my-project", isPrivate: false }
liveUrl: "https://my-project.vercel.app"
image: "../../assets/projects/my-project.webp"
featured: true
status: "completed" # completed | in-progress | planned | paused | beta
---
The detail of the project, in Markdown.
```

Repeat the file in `src/content/projects/en/` and put the image in
`src/content/assets/projects/`. No code changes are needed.

## Documentation

| Document                             | Contents                                           |
| ------------------------------------ | -------------------------------------------------- |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute: bugs, branches, commits and PRs |
| [`SECURITY.md`](SECURITY.md)         | How to report a vulnerability privately            |
| [`CHANGELOG.md`](CHANGELOG.md)       | History of changes                                 |
| [`PRODUCT.md`](PRODUCT.md)           | Product: users, purpose and principles             |

## Support the project

If Angel DM is useful to you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20Angel%20DM-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

- Code under the [MIT](LICENSE) license.
- Fonts (Geist Pixel, JetBrains Mono, Nunito) under the SIL Open Font License.

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

</div>
