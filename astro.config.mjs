import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { imageMetadata } from 'astro/assets/utils';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';
import { componentGroups } from './src/componentGroups.mjs';
import { actionGroups } from './src/actionGroups.mjs';
import { tutorials } from './src/tutorials.mjs';
import { ranking } from './src/search.mjs';

function reference(section, label, ja, groups) {
  return {
    label,
    collapsed: true,
    translations: { ja },
    items: [
      section,
      ...groups.map(group => ({
        label: group.label,
        translations: { ja: group.ja },
        collapsed: true,
        items: group.items.map(slug => section + '/' + slug),
      })),
    ],
  };
}

// Preserve published anchors when a heading is renamed or translated.
function headingIds() {
  return (tree) => {
    for (const node of tree.children) {
      if (node.type !== 'heading') continue;
      const text = node.children.at(-1);
      const match = text?.value?.match(/ \{#([\p{L}\p{M}\d_-]+)\}$/u);
      if (!match) continue;
      text.value = text.value.slice(0, match.index);
      node.data = { hProperties: { id: match[1] } };
    }
  };
}

// Public screenshots bypass Astro's image pipeline. Reserve their space before
// they load so a link to a later heading lands in the right place.
function screenshotSizes() {
  return async function visit(node) {
    if (node.type === 'image' && node.url.startsWith('/img/')) {
      const file = new URL('./static' + node.url, import.meta.url);
      const { width, height } = await imageMetadata(readFileSync(file));
      node.data ??= {};
      node.data.hProperties = {
        ...node.data.hProperties,
        width,
        height,
        loading: 'lazy',
      };
    }
    if (node.children) await Promise.all(node.children.map(visit));
  };
}

export default defineConfig({
  site: 'https://vrcfury.com',
  publicDir: './static',
  trailingSlash: 'always',
  markdown: { processor: unified({ remarkPlugins: [headingIds, screenshotSizes] }) },
  redirects: {
    '/blog': '/',
    '/ja/blog': '/ja/',
  },
  integrations: [
    starlight({
      title: 'VRCFury',
      plugins: [starlightImageZoom({ showCaptions: false })],
      favicon: '/img/vrcfury-favicon.svg',
      logo: {
        src: './static/img/vrcfury-banner.svg',
        replacesTitle: true,
      },
      customCss: ['./src/custom.css'],
      pagefind: {
        index: {
          excludeSelectors: [
            // Pagefind still uses the title, but won't link to it again as a subsection.
            'h1#_top',
            'h1#_top span',
            // The app picker always opens on Creator Companion. Index the
            // introduction instead of combining both sets of instructions.
            '.install [data-app]',
            '#how-to-install-vrcfury',
          ],
        },
        ranking,
      },
      components: {
        SiteTitle: './src/components/DocsSiteTitle.astro',
        Hero: './src/components/DocsHero.astro',
        PageTitle: './src/components/PageTitle.astro',
        Search: './src/components/DocsSearch.astro',
        Footer: './src/components/DocsFooter.astro',
        Sidebar: './src/components/DocsSidebar.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/VRCFury/VRCFury' },
        { icon: 'discord', label: 'Discord', href: 'https://vrcfury.com/discord' },
      ],
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語' },
      },
      head: [
        // Chrome can cancel a navigation transition before external stylesheets load.
        {
          tag: 'style',
          attrs: { media: '(prefers-reduced-motion: no-preference)' },
          content: '@view-transition { navigation: auto; }',
        },
        {
          tag: 'script',
          content: readFileSync(new URL('./src/locale.js', import.meta.url), 'utf8'),
        },
      ],
      sidebar: [
        '',
        'download',
        'getting-started',
        {
          label: 'Guides',
          collapsed: true,
          translations: { ja: 'ガイド' },
          items: [
            'guides',
            ...tutorials.map(guide => guide.id),
            'artists',
            'quest',
            'worlds',
          ],
        },
        reference('components', 'Components', 'コンポーネント', componentGroups),
        reference('actions', 'Actions', 'アクション', actionGroups),
        {
          label: 'SPS',
          collapsed: true,
          items: [
            'sps',
            'sps/plug',
            'sps/socket',
            'sps/animations',
            'sps/channels',
            'sps/menus',
            'sps/compatibility',
            'sps/performance',
            'sps/haptics',
            'sps/testing',
            'sps/upgrade',
            'sps/constraints',
          ],
        },
        {
          label: 'Troubleshooting',
          collapsed: true,
          translations: { ja: 'トラブルシューティング' },
          items: [
            'faq',
            'broken-wd',
            'script-errors',
            'common-questions',
          ],
        },
        {
          label: 'Technical Reference',
          collapsed: true,
          translations: { ja: '技術資料' },
          items: ['technical/nomenclature', 'technical/wd', 'api', 'fixes'],
        },
        'branding',
        {
          label: 'Support Discord',
          translations: { ja: 'サポート用Discord' },
          link: 'https://vrcfury.com/discord',
        },
      ],
    }),
  ],
});
