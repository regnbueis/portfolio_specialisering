import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'
import { BiDirectionalLinks } from '@nolebase/markdown-it-bi-directional-links'
import { buildSidebar } from './sidebar'

const notesDir = fileURLToPath(new URL('../notes', import.meta.url))

export default defineConfig({
  lang: 'da-DK',
  title: 'Min have',
  description: 'Noter der vokser',
  srcDir: 'notes',
  srcExclude: ['**/.obsidian/**', '**/.trash/**', '**/_*/**', '**/templates/**'],
  cleanUrls: true,
  lastUpdated: true,
  base: '/portfolio_specialisering/',   // kun hvis siden ikke ligger på roden af et domæne
  themeConfig: {
    sidebar: buildSidebar(notesDir),
    search: { provider: 'local' },
    outline: 'deep',
  },
  markdown: {
    config: (md) => {
      md.use(BiDirectionalLinks({ dir: notesDir }))
    },
  },
})
