import mods from './mods-clean.json' with { type: 'json' }

function getAuthorId(mod) {
  return new URLSearchParams({
    name: mod.creatorName,
    img: mod.creatorAvatarUrl,
  }).toString()
}

function getName(authorId) {
  return new URLSearchParams(authorId).get('name')
}

function cmp(a, b) {
  return a < b ? -1 : a > b ? 1 : 0
}

const authorsMap = new Map()

for (const mod of mods) {
  const key = getAuthorId(mod)

  const old = authorsMap.get(key) ?? 0
  authorsMap.set(key, old + mod.downloads)
}

const authors = Array.from(authorsMap)
  .sort((a, b) => -cmp(a[1], b[1]))
  .map(([author, downloads]) => [getName(author), downloads])

console.log(authors.slice(0, 20))
