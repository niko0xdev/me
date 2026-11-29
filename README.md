# <N/> 0xniko.me

8-bit pixel-art portfolio built with Next.js, styled after the Claude Code terminal.

**Live**: [0xniko.space](https://0xniko.space)

## Stack

- **Framework**: Next.js 15 (App Router, static export)
- **UI**: shadcn/ui + Tailwind CSS v4
- **Language**: TypeScript
- **Linter**: Biome
- **Runtime**: Bun
- **Deploy**: GitHub Pages via GitHub Actions

## Development

```bash
bun install
bun dev
```

## Build

```bash
bun run build
```

Static output goes to `out/`.

## Licence

MIT

## Contributing

Open an issue for a reproducible problem or content correction. Include the page or section and the expected behaviour. Run `bun run check` and `bun run build` before opening a focused pull request.

Changes merged into `main` deploy to GitHub Pages. The public domain, sitemap, and blog link are configured in `src/data/site.ts`.
