import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const manifest = JSON.parse(readFileSync(resolve(root, 'config/assets.json'), 'utf8'))

for (const [id, asset] of Object.entries(manifest)) {
  assert.equal(asset.publish, true, `${id} is not approved for this preview build`)
  assert.match(asset.alt, /\S/, `${id} requires alt text`)
  assert.equal(existsSync(resolve(root, 'public', asset.src.replace(/^\//, ''))), true, `${id} file is missing`)
  for (const variant of asset.variants) {
    assert.equal(existsSync(resolve(root, 'public', variant.src.replace(/^\//, ''))), true, `${id} variant is missing`)
  }
}

console.log(`PASS: ${Object.keys(manifest).length} public assets are approved for the V0.2 preview build.`)
