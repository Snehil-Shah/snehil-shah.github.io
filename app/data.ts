type BlogPost = {
  title: string
  description: string
  link: string
  date: string // YYYY-MM-DD, used for the sitemap
  uid: string // must match the folder name in app/blog/
  tags: string[] // used on dev.to, which keeps the first 4
}

type ExternalPost = {
  title: string
  description: string
  link: string // full URL of the post on their site
  publication: string // whose blog it's on, e.g. 'Supabase Blog'
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

// My own writing, hosted here. Newest first.
// Each post lives at app/blog/<slug>/page.mdx
export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'I fuzzed the Elixir ecosystem for 30 minutes',
    description:
      'What happened when I pointed ex_fuzz at the Elixir ecosystem.',
    link: '/blog/fuzzing-the-elixir-ecosystem/',
    date: '2026-12-15',
    uid: 'fuzzing-the-elixir-ecosystem',
    tags: ['elixir', 'testing', 'fuzzing', 'opensource'],
  },
]

// Posts I've written for other people's blogs. Newest first.
// The section stays hidden while this list is empty.
export const EXTERNAL_POSTS: ExternalPost[] = [
  {
    title: 'Insuring your data: Our experience with replicating Firestore',
    description:
      'Building a CDC pipeline for realtime Firestore replication in another region.',
    link: 'https://engineering.plumhq.com/replicating-firestore',
    publication: 'Engineering at Plum',
    uid: 'replicating-firestore',
  },
  {
    title: 'Introducing a new gadget for detecting deadlocks',
    description:
      'Chasing potential deadlocks with an eBPF and WebAssembly based gadget.',
    link: 'https://inspektor-gadget.io/blog/2024/12/deadlock-gadget-lfx-mentorship/',
    publication: 'Inspektor Gadget',
    uid: 'deadlock-gadget',
  },
  {
    title: 'Welcoming colors to the REPL!',
    description:
      'Syntax highlighting and custom theming for the stdlib REPL.',
    link: 'https://blog.stdlib.io/welcoming-colors-to-the-repl/',
    publication: 'Numerical Bits by stdlib',
    uid: 'colors-to-the-repl',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    link: 'https://github.com/Snehil-Shah',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/snehil-shah-dev',
  },
  {
    label: 'X',
    link: 'https://x.com/SnehilShah',
  },
  {
    label: 'Bluesky',
    link: 'https://bsky.app/profile/snehil-shah.bsky.social',
  },
]
