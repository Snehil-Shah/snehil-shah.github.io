import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import createMDX from '@next/mdx'
import rehypeShiki from '@shikijs/rehype'
import remarkGfm from 'remark-gfm'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the project root (a stray package-lock.json higher up confuses Next)
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  // GitHub Pages serves static files only: export the whole site to ./out
  output: 'export',
  // /blog/post -> /blog/post/index.html, which GitHub Pages serves cleanly
  trailingSlash: true,
  // The image optimizer needs a server; serve images as-is instead
  images: { unoptimized: true },
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // GitHub-flavored Markdown: tables, strikethrough, autolinks
    remarkPlugins: [remarkGfm],
    // Syntax highlighting at build time (supports Elixir, unlike sugar-high).
    // Both themes are emitted; globals.css switches to the dark one in dark mode.
    rehypePlugins: [
      [
        rehypeShiki,
        {
          themes: { light: 'github-light', dark: 'github-dark' },
          defaultColor: 'light',
        },
      ],
    ],
  },
})

export default withMDX(nextConfig)
