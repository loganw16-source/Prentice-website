# Prentice Cup

A responsive website built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

```bash
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

## Editing the site

- **Shared text and navigation:** edit `content/site.ts`.
- **Page text:** edit the matching `app/<page>/page.tsx` file. The home page is `app/page.tsx`.
- **Colors:** edit the CSS variables at the top of `app/globals.css` (`--ink`, `--cream`, `--lime`, and `--orange`).
- **Images:** add image files to `public/`, then use Next.js `Image`, e.g. `<Image src="/team.jpg" alt="Team celebrating" width={1200} height={800} />`.
- **Navigation:** update the `navigation` array in `content/site.ts`. The desktop and mobile menus update together.

The contact form uses a `mailto:` action, so no database or server is required. Replace the placeholder contact details in `content/site.ts` before publishing.
