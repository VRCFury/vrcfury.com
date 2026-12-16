# VRCFury documentation

The site uses [Astro Starlight](https://starlight.astro.build/).

### Installation

```
$ pnpm install --frozen-lockfile
```

### Local Development

```
$ pnpm start
```

Open `/` and `/ja/` on the same development server. Both update as you edit.
The site uses the browser's language preferences until you choose a language in the header.

English pages live in `src/content/docs/`. For Japanese, use the same relative path
under `src/content/docs/ja/`. Untranslated pages automatically show the English
content with a notice. Preserve published heading links with `## Heading {#existing-id}`.
The sidebar order lives in `astro.config.mjs`.

### Production preview

Run `pnpm build` and then `pnpm preview` to test the generated site and search.
Pagefind builds its index during the production build. GitHub Pages publishes `dist/`.
