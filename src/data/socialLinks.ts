export interface SocialLink {
  name: string
  url: string
  icon: string
  category: 'stream' | 'social'
  verifiedOn: string
}

export const ARTIST = {
  name: 'Jackson Yandell',
  site: 'https://www.jacksonyandell.com',
  studioSite: 'https://jamusicart.com',
  description: 'Jackson Yandell is the guitar-driven songwriting duo of lifelong friends Chris Jackson and Jay Yandell.',
  members: ['Chris Jackson', 'Jay Yandell'],
} as const

const verifiedOn = '2026-12-30'

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: 'Spotify', url: 'https://open.spotify.com/artist/1mIPstqsyaiH144ohKX6Fp', icon: 'spotify', category: 'stream', verifiedOn },
  { name: 'Apple Music', url: 'https://music.apple.com/us/artist/jackson-yandell/1737699772', icon: 'apple-music', category: 'stream', verifiedOn },
  { name: 'Amazon Music', url: 'https://music.amazon.com/artists/B0CYYSGXSW/jackson-yandell', icon: 'amazon-music', category: 'stream', verifiedOn },
  { name: 'YouTube Music', url: 'https://music.youtube.com/channel/UCjdUGF0kVgZvYM4LI65UJ4w', icon: 'youtube', category: 'stream', verifiedOn },
  { name: 'YouTube', url: 'https://www.youtube.com/@JacksonYandell', icon: 'youtube', category: 'social', verifiedOn },
  { name: 'Instagram', url: 'https://www.instagram.com/jacksonyandell', icon: 'instagram', category: 'social', verifiedOn },
  { name: 'Facebook', url: 'https://www.facebook.com/JacksonYandellMusic', icon: 'facebook', category: 'social', verifiedOn },
  { name: 'TikTok', url: 'https://www.tiktok.com/@jackson.yandell', icon: 'tiktok', category: 'social', verifiedOn },
  { name: 'Threads', url: 'https://www.threads.com/@jacksonyandell', icon: 'threads', category: 'social', verifiedOn },
  { name: 'X', url: 'https://x.com/YandellJackson', icon: 'x', category: 'social', verifiedOn },
  { name: 'Linktree', url: 'https://linktr.ee/jacksonyandell', icon: 'linktree', category: 'social', verifiedOn },
]
