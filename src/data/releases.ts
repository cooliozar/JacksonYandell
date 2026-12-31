export type PlatformLink = {
  name: string
  url: string
}

export type Artwork = {
  src: string
  size: number
}

export type OfficialVideo = {
  title: string
  url: string
  verifiedOn: string
  thumbnail?: { src: string; alt: string; position?: 'top' }
}

type Credits = {
  songwriters?: readonly string[]
  producers?: readonly string[]
  performers?: readonly { name: string; role: string }[]
  additional?: readonly { role: string; names: readonly string[] }[]
}

type Publication =
  | { status: 'pre-release'; preSaveUrl: string }
  | { status: 'released'; availabilityVerifiedOn: string; links: readonly [PlatformLink, ...PlatformLink[]] }

export type Release = {
  slug: string
  title: string
  releaseDate: string
  artwork: Artwork
  description?: string
  credits?: Credits
  videos?: readonly OfficialVideo[]
  metadataVerifiedOn: string
  publication: Publication
}

const verifiedOn = '2026-12-30'

const apple = (path: string): PlatformLink => ({
  name: 'Apple Music',
  url: `https://music.apple.com/us/album/${path}`,
})
const spotify = (id: string): PlatformLink => ({
  name: 'Spotify',
  url: `https://open.spotify.com/track/${id}`,
})
const youtubeMusic = (id: string): PlatformLink => ({
  name: 'YouTube Music',
  url: `https://music.youtube.com/browse/${id}`,
})
const amazon = (id: string): PlatformLink => ({
  name: 'Amazon Music',
  url: `https://music.amazon.com/albums/${id}`,
})

function single(
  slug: string,
  title: string,
  releaseDate: string,
  links: [PlatformLink, ...PlatformLink[]],
  credits: Credits,
): Release {
  return {
    slug,
    title,
    releaseDate,
    artwork: { src: `/artwork/${slug}.jpg`, size: 640 },
    credits,
    metadataVerifiedOn: verifiedOn,
    publication: { status: 'released', availabilityVerifiedOn: verifiedOn, links },
  }
}

export const RELEASES: readonly Release[] = [
  {
    slug: 'the-last-night',
    title: 'The Last Night',
    releaseDate: '2026-12-31',
    artwork: { src: '/artwork/the-last-night.jpg', size: 1080 },
    credits: {
      songwriters: ['Chris Jackson', 'Jay Yandell'],
      producers: ['Chris Jackson', 'Jay Yandell'],
      performers: [
        { name: 'Chris Jackson', role: 'Guitars' },
        { name: 'Jay Yandell', role: 'Vocals' },
      ],
    },
    videos: [
      {
        title: 'The Last Night — Release Teaser',
        url: 'https://www.youtube.com/shorts/OKD1g7WGPc0',
        verifiedOn,
        thumbnail: {
          src: '/artwork/the-last-night-teaser.jpg',
          alt: 'The Last Night teaser still with the artist and single title',
        },
      },
    ],
    metadataVerifiedOn: verifiedOn,
    publication: {
      status: 'released',
      availabilityVerifiedOn: '2026-12-31',
      links: [
        spotify('4sJu5KczE58VnE2LRI61mL'),
        apple('the-last-night-single/6846916913'),
        amazon('B0HVZ7DDKJ'),
        youtubeMusic('MPREb_QXz9LiCsi4L'),
        { name: 'HyperFollow', url: 'https://distrokid.com/hyperfollow/jacksonyandell/the-last-night' },
      ],
    },
  },
  single('we-are-one', 'We Are One', '2026-10-17', [
    spotify('5MjkRS6SFquNlRM9b6GkMU'),
    apple('we-are-one-single/6817242513'),
    youtubeMusic('MPREb_x4X0otZMNnL'),
    amazon('B0HLCZWTGB'),
  ], {
    songwriters: ['Jay Yandell', 'Chris Jackson'],
    performers: [
      { name: 'Jay Yandell', role: 'Vocals' },
      { name: 'Chris Jackson', role: 'Electric guitar' },
    ],
    additional: [{ role: 'Mixing engineers', names: ['Chris Jackson', 'Jay Yandell'] }],
  }),
  {
    ...single('death-perception', 'Death Perception (feat. Paul Renna)', '2025-12-25', [
      spotify('2Izz8bV4gPlXxEUPHzablm'),
      apple('death-perception-feat-paul-renna-single/1849041857'),
      youtubeMusic('MPREb_elgAHemuY9s'),
      amazon('B0FXN93HYP'),
    ], {
      songwriters: ['Chris Jackson'],
      performers: [
        { name: 'Chris Jackson', role: 'Acoustic guitar' },
        { name: 'Paul Renna', role: 'Vocals' },
        { name: 'Jay Yandell', role: 'Vocal accompaniment' },
      ],
      additional: [{ role: 'Co-executive producer', names: ['Jay Yandell'] }],
    }),
    videos: [
      {
        title: 'Death Perception — Official Music Video',
        url: 'https://www.youtube.com/watch?v=JHPovC2WNhU',
        verifiedOn,
        thumbnail: {
          src: '/artwork/death-perception-video.jpg',
          alt: 'Death Perception music video poster',
          position: 'top',
        },
      },
    ],
  },
  single('one-more-hello', 'One More Hello', '2025-07-11', [
    spotify('4iWPmG9u16VUww7TuGUfOS'),
    apple('one-more-hello-single/1821700609'),
    youtubeMusic('MPREb_00E9kAi7KbX'),
  ], {
    songwriters: ['Chris Jackson', 'Jay Yandell'],
    performers: [
      { name: 'Chris Jackson', role: 'Electric guitar' },
      { name: 'Jay Yandell', role: 'Bass' },
    ],
    additional: [{ role: 'Executive producers', names: ['Jay Yandell', 'Chris Jackson'] }],
  }),
  single('smoke', 'Smoke', '2025-04-11', [
    spotify('7508cNjk2Pb7w92Y0GLZ26'),
    apple('smoke-single/1807673323'),
    youtubeMusic('MPREb_rdijoaI8o9S'),
    amazon('B0F49VRWBK'),
  ], {
    songwriters: ['Jay Yandell', 'Chris Jackson'],
    performers: [
      { name: 'Chris Jackson', role: 'Acoustic guitar' },
      { name: 'Jay Yandell', role: 'Piano' },
    ],
    additional: [{ role: 'Mastering engineer', names: ['Chris Jackson'] }],
  }),
  single('high-tide', 'High Tide', '2025-02-28', [
    spotify('1uq4UsRIlq53ujo6opW1A9'),
    apple('high-tide-single/1794301139'),
    youtubeMusic('MPREb_vf16IID7yXI'),
    amazon('B0DVQCSXLM'),
  ], {
    songwriters: ['Chris Jackson', 'Jay Yandell'],
    performers: [
      { name: 'Jay Yandell', role: 'Bass' },
      { name: 'Chris Jackson', role: 'Electric guitar' },
    ],
    additional: [
      { role: 'Engineer', names: ['Chris Jackson'] },
      { role: 'Co-executive producer', names: ['Jay Yandell'] },
    ],
  }),
  single('what-do-you-know-gnl', 'What Do You Know? (GnL)', '2024-08-23', [
    spotify('3jVy1XR5IBgsH1ywDqRqaA'),
    apple('what-do-you-know-gnl-single/1760339119'),
    youtubeMusic('MPREb_YVcehmKDpOH'),
    amazon('B0DBGLLCXJ'),
  ], {
    songwriters: ['Chris Jackson', 'Jay Yandell'],
  }),
  single('hide-away', 'Hide Away', '2024-04-26', [
    spotify('4xZj54q2H2lWeoivuyrazX'),
    apple('hide-away-single/1739906889'),
    youtubeMusic('MPREb_eFvmX3CW0pK'),
    amazon('B0CZZTFYX4'),
  ], {
    songwriters: ['Chris Jackson', 'Jay Yandell'],
  }),
  single('kings-horses', "King's Horses", '2024-04-26', [
    spotify('6zIm3dNJTfvUG706Msn29E'),
    apple('kings-horses-single/1737712306'),
    youtubeMusic('MPREb_UNE0oQwqhA0'),
    amazon('B0CYZJMSPN'),
  ], {
    songwriters: ['Chris Jackson', 'Jay Yandell'],
  }),
]

const campaign = { featuredSlug: 'the-last-night' } as const
const featured = RELEASES.find((release) => release.slug === campaign.featuredSlug)
if (!featured) throw new Error(`Unknown featured release: ${campaign.featuredSlug}`)
export const FEATURED_RELEASE = featured

export const DISCOGRAPHY = RELEASES
  .filter((release) => release.publication.status === 'released')
  .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate) || a.title.localeCompare(b.title))

export const OFFICIAL_VIDEOS = RELEASES.flatMap((release) => release.videos ?? [])

export const STUDIO_UPDATE = {
  title: 'King Nightmare',
  status: 'In production',
  artwork: { src: '/artwork/king-nightmare.jpg', width: 426, height: 640 },
  verifiedOn,
} as const

export function releasePath(release: Pick<Release, 'slug'>) {
  return `/releases/${release.slug}`
}

export function formatReleaseDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date))
}
