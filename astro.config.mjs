import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { componentGroups } from './src/componentGroups.mjs';
import { actionGroups } from './src/actionGroups.mjs';
import { tutorials } from './src/tutorials.mjs';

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

export default defineConfig({
  site: 'https://vrcfury.com',
  publicDir: './static',
  trailingSlash: 'always',
  markdown: { processor: unified({ remarkPlugins: [headingIds] }) },
  redirects: {
    '/blog': '/',
    '/ja/blog': '/ja/',
  },
  integrations: [
    starlight({
      title: 'VRCFury',
      favicon: '/img/vrcf.png',
      logo: {
        src: './static/img/banner.png',
        replacesTitle: true,
      },
      customCss: ['./src/custom.css'],
      components: {
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/DocsFooter.astro',
        Sidebar: './src/components/DocsSidebar.astro',
      },
      editLink: { baseUrl: 'https://github.com/VRCFury/vrcfury.com/edit/main/' },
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
            'sps/compatibility',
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
        {
          label: 'Support Discord',
          translations: { ja: 'サポート用Discord' },
          link: 'https://vrcfury.com/discord',
        },
      ],
    }),
  ],
});
