---
'@p-j/geocodejson-ban': major
'@p-j/geocodejson-googleapis': major
'@p-j/geocodejson-opencage': major
---

Ship ES modules alongside CommonJS and modernize the runtime. The exported functions, constants and types are unchanged.

- `import` now loads native ES modules, `require` keeps loading CommonJS, each with matching type declarations
- `geocode` uses the native `fetch`, the `cross-fetch` dependency is gone
- The unused `geojson` runtime dependency is replaced by `@types/geojson`, the types the declarations refer to
- **Breaking:** Node.js 22 or later is required
- **Breaking:** only the package root can be imported, deep imports such as `@p-j/geocodejson-ban/dist/geocodejson-ban` are no longer available
- **Breaking:** in Node.js ES modules, use named imports. `import geocoder from '@p-j/geocodejson-ban'` only worked as a side effect of the packages being CommonJS
