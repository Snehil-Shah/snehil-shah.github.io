import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Cover: ({
      src,
      alt,
      caption,
      width,
      height,
    }: {
      src: string
      alt: string
      caption: string
      // The image's real pixel size: lets the browser reserve its space
      // before it loads, so the text below doesn't jump down
      width: number
      height: number
    }) => {
      return (
        <figure>
          {/* priority: covers sit at the top of the page, so fetch them first */}
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="text-center">{caption}</figcaption>
        </figure>
      )
    },
  }
}
