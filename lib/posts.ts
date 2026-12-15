import type { Metadata } from 'next'
import { BLOG_POSTS } from '@/app/data'
import { AUTHOR, TWITTER_HANDLE } from '@/lib/constants'

type PreviewImage = { url: string; width: number; height: number; alt: string }

// A post's page metadata (search results, link previews), built from its entry
// in BLOG_POSTS (app/data.ts), so the title and description live in one place.
// Without an image, the preview uses the post's generated title card (og.png).
export function postMetadata(uid: string, image?: PreviewImage): Metadata {
  const post = BLOG_POSTS.find((p) => p.uid === uid)
  if (!post) throw new Error(`No post "${uid}" in BLOG_POSTS (app/data.ts)`)

  const preview = image ?? {
    url: `${post.link}og.png`,
    width: 1200,
    height: 630,
    alt: post.title,
  }

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.link },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: post.link,
      publishedTime: post.date,
      authors: [AUTHOR],
      images: [preview],
    },
    twitter: {
      card: 'summary_large_image',
      creator: TWITTER_HANDLE,
      title: post.title,
      description: post.description,
      images: [preview.url],
    },
  }
}
