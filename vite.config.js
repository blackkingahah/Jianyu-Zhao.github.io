import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import process from 'node:process'
import { renderSiteMetadata } from './scripts/site-metadata.js'
import { arxivDevPlugin } from './scripts/arxiv-dev.js'
import { optimizeImagesPlugin } from './scripts/optimize-images.js'

const buildDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date()).replaceAll('-', '/')

const [repoOwner = '', repoName = ''] = (process.env.GITHUB_REPOSITORY || '').split('/')
const isRootPagesRepo = Boolean(repoOwner && repoName && repoName.toLowerCase() === `${repoOwner.toLowerCase()}.github.io`)
const base = repoName ? (isRootPagesRepo ? '/' : `/${repoName}/`) : '/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), arxivDevPlugin(), optimizeImagesPlugin(), {
    name: 'site-metadata',
    transformIndexHtml(html) {
      const site = JSON.parse(fs.readFileSync(new URL('./config/site.json', import.meta.url), 'utf8'))
      return renderSiteMetadata(html, site)
    },
  }],
  define: {
    'import.meta.env.VITE_BUILD_DATE': JSON.stringify(buildDate),
  },
  server:{
    host: '0.0.0.0',
  },
  base
})
