import fs from 'node:fs'
import path from 'node:path'
import type { DefaultTheme } from 'vitepress'

const SKIP = new Set(['attachments', 'templates'])

export function buildSidebar(dir: string, base = ''): DefaultTheme.SidebarItem[] {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.') && !e.name.startsWith('_') && !SKIP.has(e.name))
    .sort((a, b) =>
      Number(b.isDirectory()) - Number(a.isDirectory()) || a.name.localeCompare(b.name, 'da'))
    .flatMap((e): DefaultTheme.SidebarItem[] => {
      const full = path.join(dir, e.name)
      if (e.isDirectory()) {
        return [{ text: e.name, collapsed: true, items: buildSidebar(full, `${base}/${e.name}`) }]
      }
      if (!e.name.endsWith('.md') || e.name === 'index.md') return []
      const name = e.name.slice(0, -3)
      return [{ text: name, link: encodeURI(`${base}/${name}`) }]
    })
}
