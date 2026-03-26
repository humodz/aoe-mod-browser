export interface ModInfo {
  modId: number
  modName: string
  description: string
  modVersion: number
  modType: string
  modTags: string[]
  creatorName: string
  creatorAvatarUrl: string
  createDate: string
  lastUpdate: string
  modFileSize: number
  popular: number
  downloads: number
  installs: number
  likes: number
  ratings: Ratings
  thumbnail: string
}

export interface Ratings {
  rating: Rating
}

export interface Rating {
  average: number
  totalCount: number
}

export interface Author {
  id: string
  name: string
  img: string
}

export function getModsUrl(game: string) {
  console.log('!!! get', game);
  // return `mods/${game}.json`
  return `https://humodz.github.io/aoe-mods/mods/${game}.json`
}

export function computeAuthorId(mod: ModInfo) {
  const params = new URLSearchParams({ n: mod.creatorName, i: mod.creatorAvatarUrl })
  params.sort()
  return params.toString()
}

export function getAuthor(mod: ModInfo): Author {
  return {
    id: computeAuthorId(mod),
    name: mod.creatorName,
    img: mod.creatorAvatarUrl
  }
}

export async function fetchQuery<T>(input: RequestInfo | URL, init?: RequestInit) {
  const res = await fetch(input, init)

  if (!res.ok) {
    throw new Error(`Request failed ${res.status} ${res.statusText}`)
  }

  const contentType = res.headers.get('Content-Type');
  const jsonType = 'application/json';

  if (!contentType?.startsWith(jsonType)) {
    throw new Error(`Expected ${jsonType} but got ${contentType} from ${res.url}`)
  }

  return await res.json() as T
}
