import { defineConfig } from 'tsdown'

export default defineConfig({
  // geocodejson-types ships a hand-written index.d.ts and has nothing to build
  workspace: ['packages/geocodejson-ban', 'packages/geocodejson-googleapis', 'packages/geocodejson-opencage'],
  entry: 'src/index.ts',
  format: ['esm', 'cjs'],
  platform: 'neutral',
  dts: true,
  sourcemap: true,
  // Validate that the published manifests resolve correctly, for both the code and the types
  publint: { strict: true },
  attw: { profile: 'strict', level: 'error' },
})
