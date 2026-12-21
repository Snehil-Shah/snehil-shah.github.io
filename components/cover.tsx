'use client'
import { MotionConfig, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

// Same entrance as the home page's sections (VARIANTS_SECTION in app/page.tsx)
const VARIANTS = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION = {
  duration: 0.3,
}

export function Cover({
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
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <figure>
      {/* Readers who ask for reduced motion get the fade without the rise */}
      <MotionConfig reducedMotion="user">
        <motion.div
          data-cover
          initial="hidden"
          animate={loaded ? 'visible' : 'hidden'}
          variants={VARIANTS}
          transition={TRANSITION}
        >
          {/* priority: covers sit at the top of the page, so fetch them first */}
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority
            onLoad={() => setLoaded(true)}
            className="my-0 h-auto w-full rounded-xl"
          />
        </motion.div>
      </MotionConfig>
      {/* Without JavaScript the fade never runs, so show the image as is */}
      <noscript>
        <style>
          {
            '[data-cover]{opacity:1!important;transform:none!important;filter:none!important}'
          }
        </style>
      </noscript>
      <figcaption className="text-center">{caption}</figcaption>
    </figure>
  )
}
