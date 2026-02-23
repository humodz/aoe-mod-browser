import { readFileSync } from 'node:fs'

const mods = JSON.parse(readFileSync('result.json'))

for (const mod of mods) {
  if (mod.description !== mod.modDescription) {
    console.log(mod.modId, mod.modName)
  }
}
