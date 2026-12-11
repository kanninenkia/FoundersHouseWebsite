import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    // Built code goes in /static/ with content hashes in the file names, so
    // browsers can cache it for a year (see public/_headers). Kept separate
    // from /assets/, which holds the site's own photos and is not hashed.
    assetsDir: 'static',
  },
})
