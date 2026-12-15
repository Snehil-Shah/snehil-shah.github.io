import { ogCard } from '@/lib/og'
import { BLOG_POSTS } from '@/app/data'

// Exported at build time to /blog/<slug>/og.png, the post's preview card.
export const dynamic = 'force-static'

const post = BLOG_POSTS.find(
  (p) => p.uid === 'fuzzing-the-elixir-ecosystem',
)!

export function GET() {
  return ogCard({
    title: post.title,
    subtitle: 'Snehil Shah',
  })
}
