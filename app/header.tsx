'use client'
import { TextEffect } from '@/components/ui/text-effect'
import Image from 'next/image'
import Link from 'next/link'

export function Header() {
  return (
    <header className="mb-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link href="/" className="block flex-shrink-0">
          <div className="relative h-12 w-12 overflow-hidden rounded-[15px] bg-zinc-100 transition-opacity hover:opacity-80 dark:bg-zinc-800">
            <Image
              src="/profile.png"
              alt="Snehil Shah"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </div>
        </Link>
        <div>
          <Link
            href="/"
            className="font-medium text-black transition-opacity hover:opacity-80 dark:text-white"
          >
            Snehil Shah
          </Link>
          <TextEffect
            as="p"
            preset="fade"
            per="char"
            className="text-zinc-600 dark:text-zinc-500"
            delay={0.5}
          >
            I&apos;m a computer science guy with a dormant passion for audio DSP
            and synthesis.
          </TextEffect>
        </div>
      </div>
    </header>
  )
}
