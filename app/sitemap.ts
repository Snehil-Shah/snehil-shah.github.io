import type { MetadataRoute } from 'next'
import { WEBSITE_URL } from '@/lib/constants'
import { BLOG_POSTS } from './data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${WEBSITE_URL}/` },
    ...BLOG_POSTS.map((post) => ({
      url: `${WEBSITE_URL}${post.link}`,
      lastModified: post.date,
    })),
  ]
}
