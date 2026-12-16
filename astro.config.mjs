import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { componentGroups } from './src/componentGroups.mjs';

// Preserve published anchors when a heading is renamed or translated.
function headingIds() {
  return (tree) => {
    for (const node of tree.children) {
      if (node.type !== 'heading') continue;
      const text = node.children.at(-1);
      const match = text?.value?.match(/ \{#([\w-]+)\}$/);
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
      logo: { src: './static/img/vrcf.png' },
      customCss: ['./src/custom.css'],
      components: { PageTitle: './src/components/PageTitle.astro' },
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
          label: 'Components',
          translations: { ja: 'コンポーネント' },
          items: [
            'components',
            ...componentGroups.map(({ label, ja, items }) => ({
              label,
              translations: { ja },
              collapsed: true,
              items: items.map(slug => 'components/' + slug),
            })),
          ],
        },
        'actions',
        {
          label: 'FAQ',
          translations: { ja: 'よくある質問' },
          items: [
            'faq',
            'artists',
            'broken-wd',
            'clothes',
            'quest',
            'script-errors',
            'common-questions',
            'api',
          ],
        },
        {
          label: 'SPS',
          items: ['sps', 'sps/upgrade', 'sps/constraints'],
        },
        'worlds',
        {
          label: 'Technical Notes',
          translations: { ja: '技術資料' },
          items: ['technical/wd', 'fixes'],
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
