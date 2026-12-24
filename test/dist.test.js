// Guards the public API of the built packages, loaded the way Node consumers load them.
// Requires `pnpm build` to have run first.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { describe, it } from 'node:test'

const PUBLIC_API = {
  '@p-j/geocodejson-ban': ['BANBaseUrl', 'geocode', 'getFetchArgs', 'parse', 'parseResult'],
  '@p-j/geocodejson-googleapis': ['geocode', 'getFetchArgs', 'googleBaseUrl', 'parse'],
  '@p-j/geocodejson-opencage': [
    'ALIASES',
    'geocode',
    'getFetchArgs',
    'getFirstMatchingKey',
    'opencageBaseUrl',
    'parse',
    'parseResult',
  ],
}

for (const [name, expected] of Object.entries(PUBLIC_API)) {
  describe(name, () => {
    const manifestUrl = new URL(`../packages/${name.replace('@p-j/', '')}/package.json`, import.meta.url)
    const require = createRequire(manifestUrl)

    it('exposes its API through import', async () => {
      const entry = require(manifestUrl.pathname).exports['.'].import.default
      const module = await import(new URL(entry, manifestUrl).href)
      assert.deepEqual(Object.keys(module).toSorted(), expected)
    })

    it('exposes its API through require', () => {
      const entry = require.resolve(name)
      assert.match(entry, /\.cjs$/)
      assert.deepEqual(Object.keys(require(entry)).toSorted(), expected)
    })
  })
}
