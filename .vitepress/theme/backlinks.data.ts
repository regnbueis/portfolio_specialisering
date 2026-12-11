import { createContentLoader } from 'vitepress'
import path from 'node:path'
import { toKey } from './toKey'

export type Ref = { url: string; title: string }
export type Backlinks = Record<string, Ref[]>

declare const data: Backlinks
export { data }


export default createContentLoader('**/*.md', {
  includeSrc: true,
  transform(pages): Backlinks {
    // notenavn (uden mappe) -> nøgle
    const byName = new Map<string, string>()
    for (const p of pages) byName.set(path.posix.basename(toKey(p.url)), toKey(p.url))

    const result: Backlinks = {}
    for (const p of pages) {
      const self = toKey(p.url)
      const title = (p.frontmatter.title ?? path.posix.basename(decodeURI(p.url))) || 'Forside'
      for (const m of p.src!.matchAll(/(!?)\[\[([^\]|#^]+)/g)) {
        if (m[1] === '!') continue // embeds (billeder m.m.) tæller ikke som links
        const name = path.posix.basename(m[2].trim().replace(/\.md$/, '').toLowerCase())
        const target = byName.get(name)
        if (!target || target === self) continue
        const list = (result[target] ??= [])
        if (!list.some((r) => r.url === p.url)) list.push({ url: p.url, title })
      }
    }
    return result
  },
})
