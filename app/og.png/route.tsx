import { ogCard } from '@/lib/og'

// Exported at build time to /og.png (a real .png file, so GitHub Pages
// serves it as image/png for link previews).
export const dynamic = 'force-static'

export function GET() {
  return ogCard({
    title: 'Snehil Shah',
    subtitle: 'Postgres, distributed systems, performance & Elixir',
  })
}
