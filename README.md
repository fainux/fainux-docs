# fainux-docs

The website of [fainux](https://github.com/fainux/fainux), an x64 operating system written in Rust that runs unmodified Windows programs and drivers and unmodified Linux programs. Built with [Fumadocs](https://fumadocs.dev) on Next.js and exported as a static site.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site in out/
pnpm lint
```

## Layout

```
app/(home)/page.tsx          the home page
app/docs/                    the docs pages
app/api/search/route.ts      the static search index (Orama)
content/docs/                the docs, in MDX
lib/site-text.ts             the home page's words
lib/layout.shared.tsx        the navigation bar
public/screenshots/          screenshots taken from fainux
```

## Deploy

The site is at [fainux.org](https://fainux.org), hosted on Vercel. `.github/workflows/vercel.yml` deploys it on every push to `master`; Vercel builds the static export (`out/`). `scripts/flatten-segments.mjs` runs after `next build`: Next 16 writes prefetch segments as `__next.X/a/__PAGE__.txt` but requests `__next.X.a.__PAGE__.txt`, so it copies each one to the dotted name.

To build for a sub-path instead of a domain root:

```bash
NEXT_PUBLIC_BASE_PATH=/fainux-docs pnpm build
```

(In Git Bash, prefix it with `MSYS_NO_PATHCONV=1` and run `./node_modules/.bin/next build`, or Git Bash turns the path into a Windows one.)

## License

The site's code is under the Apache License 2.0, like fainux. Windows is a trademark of Microsoft; fainux is not affiliated with Microsoft.
