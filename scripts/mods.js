import { readFileSync, writeFileSync } from 'node:fs'

const cookie = readFileSync('cookie.txt', 'utf-8')

async function getMods(body) {
  const res = await fetch('https://api.ageofempires.com/api/v4/mods/Find', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { cookie },
  })

  if (!res.ok) {
    writeFileSync('error.json', await res.text().catch((e) => e.message))
    throw new Error('Request failed with status ' + res.status)
  }

  return await res.json()
}

const req = {
  start: 1,
  count: 200,
  q: '',
  game: 2,
  modid: 0,
  filter: 0,
  status: '',
  tags: [],
  sort: 'lastUpdate',
  order: 'DESC',
}

const pages = []
let i = 0

while (true) {
  i += 1
  console.log('fetching page ' + i)
  const res = await getMods({ ...req, start: i })
  if (res.modList.length === 0) {
    break
  }
  pages.push(res.modList)
}

const mods = pages.flat()
writeFileSync('result.json', JSON.stringify(mods, null, 2))
