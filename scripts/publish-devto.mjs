// Cross-posts blog posts to dev.to, with the canonical URL pointing back here.
//
// Runs in the Publish workflow alongside the Pages deploy. Every post in
// BLOG_POSTS (app/data.ts) is sent. A post is matched to its dev.to copy by
// canonical URL: created the first time, updated after that.
//
//   node --experimental-strip-types scripts/publish-devto.mjs            # publish
//   node --experimental-strip-types scripts/publish-devto.mjs --dry-run  # preview, sends nothing
//
// Needs DEVTO_API_KEY (dev.to → Settings → Extensions → DEV Community API Keys).

import { readFile } from 'node:fs/promises'
import { BLOG_POSTS } from '../app/data.ts'
import { WEBSITE_URL } from '../lib/constants.ts'

const API = 'https://dev.to/api'
const DRY_RUN = process.argv.includes('--dry-run')
const API_KEY = process.env.DEVTO_API_KEY

// MDX -> plain Markdown that dev.to understands
function toMarkdown(mdx) {
  const lines = mdx.replace(/\r\n/g, '\n').split('\n')
  const out = []
  let inExport = false
  let inFence = false

  for (const line of lines) {
    if (/^(```|~~~)/.test(line)) inFence = !inFence
    if (!inFence) {
      // Drop `export const x = { ... }` blocks and imports (MDX-only)
      if (inExport) {
        if (/^\}\)?\s*;?\s*$/.test(line)) inExport = false
        continue
      }
      if (/^export\s/.test(line)) {
        if (!/^\}\)?\s*;?\s*$/.test(line) && line.trim().endsWith('{')) inExport = true
        continue
      }
      if (/^import\s/.test(line)) continue
    }
    out.push(line)
  }

  let md = out.join('\n')

  // MDX comments
  md = md.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
  // The title is sent separately; drop the page's own H1
  md = md.replace(/^\s*# .*\n/, '')
  // <Cover src alt caption /> -> image + caption
  md = md.replace(/<Cover\s+([\s\S]*?)\/>/g, (_, attrs) => {
    const get = (k) => attrs.match(new RegExp(`${k}=["']([^"']*)["']`))?.[1] ?? ''
    const caption = get('caption')
    return `![${get('alt')}](${get('src')})${caption ? `\n*${caption}*` : ''}`
  })
  // Root-relative links and images -> absolute, so they work on dev.to
  md = md.replace(/\]\(\//g, `](${WEBSITE_URL}/`)
  md = md.replace(/src=(["'])\//g, `src=$1${WEBSITE_URL}/`)

  // Any JSX component left would show up as raw text on dev.to
  const outsideFences = md.replace(/(```|~~~)[\s\S]*?\1/g, '')
  const jsx = outsideFences.match(/^\s*<[A-Z][\w.]*/m)
  if (jsx) {
    throw new Error(
      `Unsupported MDX component "${jsx[0].trim()}" - teach toMarkdown() how to convert it`,
    )
  }

  return md.trim() + '\n'
}

const devtoTags = (tags) =>
  tags.map((t) => t.toLowerCase().replace(/[^a-z0-9]/g, '')).filter(Boolean).slice(0, 4)

const sameUrl = (a, b) => (a ?? '').replace(/\/+$/, '') === (b ?? '').replace(/\/+$/, '')

async function api(method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      'api-key': API_KEY,
      accept: 'application/vnd.forem.api-v1+json',
      'content-type': 'application/json',
      'user-agent': 'blog-publisher',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    throw new Error(`${method} ${path} -> ${res.status} ${await res.text()}`)
  }
  return res.json()
}

async function myArticles() {
  const all = []
  for (let page = 1; ; page++) {
    const batch = await api('GET', `/articles/me/all?per_page=1000&page=${page}`)
    all.push(...batch)
    if (batch.length < 1000) return all
  }
}

async function main() {
  const posts = BLOG_POSTS
  if (!API_KEY && !DRY_RUN) {
    console.log('::notice::DEVTO_API_KEY secret is not set; skipping dev.to.')
    return
  }

  const existing = DRY_RUN && !API_KEY ? [] : await myArticles()

  for (const post of posts) {
    const canonical = `${WEBSITE_URL}${post.link}`
    const mdx = await readFile(new URL(`../app/blog/${post.uid}/page.mdx`, import.meta.url), 'utf8')
    const article = {
      title: post.title,
      body_markdown: toMarkdown(mdx),
      description: post.description,
      canonical_url: canonical,
      main_image: `${canonical}og.png`,
      tags: devtoTags(post.tags),
      published: true,
    }
    const match = existing.find((a) => sameUrl(a.canonical_url, canonical))

    if (DRY_RUN) {
      console.log(`--- ${match ? `would update #${match.id}` : 'would create'}: ${post.title}`)
      console.log(JSON.stringify({ ...article, body_markdown: '(below)' }, null, 2))
      console.log(article.body_markdown)
      continue
    }

    if (!match) {
      const created = await api('POST', '/articles', { article })
      console.log(`Created: ${created.url}`)
    } else if (
      match.title === article.title &&
      (match.body_markdown ?? '').trim() === article.body_markdown.trim() &&
      match.description === article.description
    ) {
      console.log(`Unchanged: ${match.url}`)
    } else {
      const updated = await api('PUT', `/articles/${match.id}`, { article })
      console.log(`Updated: ${updated.url}`)
    }
    // stay well under dev.to's rate limits
    await new Promise((r) => setTimeout(r, 3000))
  }
}

main().catch((err) => {
  console.error(`::error::${err.message}`)
  process.exit(1)
})
