---
'@p-j/geocodejson-types': patch
---

Drop the `geojson` peer dependency. The types only ever relied on `@types/geojson`, which is already a dependency.
