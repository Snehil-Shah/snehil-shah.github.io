'use client'
import { motion } from 'motion/react'
import Link from 'next/link'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { BLOG_POSTS, EXTERNAL_POSTS } from './data'

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = {
  duration: 0.3,
}

type ListEntry = {
  title: string
  description: string
  link: string
  uid: string
  external: boolean
  publication?: string
}

const OWN_ENTRIES: ListEntry[] = BLOG_POSTS.map((post) => ({
  ...post,
  external: false,
}))

const EXTERNAL_ENTRIES: ListEntry[] = EXTERNAL_POSTS.map((post) => ({
  title: post.title,
  description: post.description,
  publication: post.publication,
  link: post.link,
  uid: post.uid,
  external: true,
}))

function PostList({ entries }: { entries: ListEntry[] }) {
  return (
    <div className="flex flex-col space-y-0">
      <AnimatedBackground
        enableHover
        className="h-full w-full rounded-lg bg-zinc-100 dark:bg-zinc-900/80"
        transition={{
          type: 'spring',
          bounce: 0,
          duration: 0.2,
        }}
      >
        {entries.map((entry) => {
          const content = (
            <div className="flex flex-col space-y-1">
              {/* Publication sits right of the title; below it on phones */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h4 className="font-normal dark:text-zinc-100">
                  {entry.title}
                </h4>
                {entry.publication && (
                  <span className="shrink-0 text-sm text-zinc-400 dark:text-zinc-500">
                    {entry.publication}
                  </span>
                )}
              </div>
              <p className="text-zinc-500 dark:text-zinc-400">
                {entry.description}
              </p>
            </div>
          )
          // Full-width rows (the inner wrapper too) so publications line up
          // on the right edge
          const className = '-mx-3 flex rounded-xl px-3 py-3 *:w-full'

          return entry.external ? (
            <a
              key={entry.uid}
              className={className}
              href={entry.link}
              target="_blank"
              rel="noopener noreferrer"
              data-id={entry.uid}
            >
              {content}
            </a>
          ) : (
            <Link
              key={entry.uid}
              className={className}
              href={entry.link}
              data-id={entry.uid}
            >
              {content}
            </Link>
          )
        })}
      </AnimatedBackground>
    </div>
  )
}

function InlineLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-zinc-900 underline decoration-zinc-300 decoration-1 underline-offset-[3px] transition-colors duration-200 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-600 dark:hover:decoration-zinc-100"
    >
      {children}
    </a>
  )
}

export default function Personal() {
  return (
    <motion.main
      className="space-y-24"
      variants={VARIANTS_CONTAINER}
      initial="hidden"
      animate="visible"
    >
      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <div className="flex-1 space-y-4">
          <p className="text-zinc-600 dark:text-zinc-400">
            Welcome to my blog. This is where you can find all my writing.
          </p>
          <p className="text-zinc-600 dark:text-zinc-400">
            I spend a good chunk of time in open-source working on Postgres
            infra/tooling, distributed systems, performance engineering, and
            Elixir. I&apos;m the creator and maintainer of{' '}
            <InlineLink href="https://github.com/Snehil-Shah/ex_fuzz">
              ExFuzz
            </InlineLink>
            ,{' '}
            <InlineLink href="https://github.com/Snehil-Shah/pg_dispatch">
              pg_dispatch
            </InlineLink>
            , and{' '}
            <InlineLink href="https://github.com/Snehil-Shah/LibreSprite-MCP">
              LibreSprite-MCP
            </InlineLink>{' '}
            (among other tools), and I contribute to projects like{' '}
            <InlineLink href="https://github.com/supabase/supavisor">
              Supavisor
            </InlineLink>
            ,{' '}
            <InlineLink href="https://github.com/supabase/realtime">
              Realtime
            </InlineLink>
            ,{' '}
            <InlineLink href="https://github.com/elixir-ecto/postgrex">
              Postgrex
            </InlineLink>

            , and wherever else my curiosity takes me.
          </p>
          <p className="text-zinc-600 dark:text-zinc-400">
            See my{' '}
            <InlineLink href="https://github.com/Snehil-Shah">GitHub</InlineLink>{' '}
            for all of what I build, and my{' '}
            <InlineLink href="https://www.linkedin.com/in/snehil-shah-dev">
              LinkedIn
            </InlineLink>{' '}
            for everything with my name on it.
          </p>
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-3 text-lg font-medium">I write</h3>
        <PostList entries={OWN_ENTRIES} />
      </motion.section>

      {EXTERNAL_ENTRIES.length > 0 && (
        <motion.section
          variants={VARIANTS_SECTION}
          transition={TRANSITION_SECTION}
        >
          <h3 className="mb-3 text-lg font-medium">Elsewhere</h3>
          <PostList entries={EXTERNAL_ENTRIES} />
        </motion.section>
      )}
    </motion.main>
  )
}
