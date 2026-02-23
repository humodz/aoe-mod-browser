import pick from 'lodash/pick.js'
import { readFileSync, writeFileSync } from 'node:fs'

const mods = JSON.parse(readFileSync('result.json'))

const props = [
  'modId',
  'modName',
  'description',
  'modVersion',
  'modType',
  'modTags',
  'creatorName',
  'creatorAvatarUrl',
  'createDate',
  'lastUpdate',
  'modFileSize',
  'popular',
  'downloads',
  'installs',
  'likes',
  'ratings.rating.average',
  'ratings.rating.totalCount',
  'thumbnail',
]

const cleaned = mods.map((mod) => pick(mod, props))

writeFileSync('mods-clean.json', JSON.stringify(cleaned, null, 2))
