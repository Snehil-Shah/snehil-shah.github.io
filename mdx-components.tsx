import type { MDXComponents } from 'mdx/types'
import { Cover } from '@/components/cover'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    // External links open in a new tab; links within the site stay in place
    a: ({ href, ...props }: React.ComponentProps<'a'>) => {
      const external = /^https?:\/\//.test(href ?? '')
      return external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
      ) : (
        <a href={href} {...props} />
      )
    },
    Cover,
  }
}
