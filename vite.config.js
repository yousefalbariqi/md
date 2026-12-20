import { defineConfig } from 'vite'
import { readFile } from 'node:fs/promises'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import marketingPosts from './plugins/marketing-posts.js'
const markdownText = {
  name: 'markdown-source-text',
  enforce: 'pre',
  async resolveId(source, importer) {
    if (!source.endsWith('?source-text')) return
    const resolved = await this.resolve(source.slice(0, -12), importer, { skipSelf: true })
    if (resolved) return '\0markdown-text:' + resolved.id + '.txt'
  },
  async load(id) {
    if (!id.startsWith('\0markdown-text:')) return
    const path = id.slice(15, -4)
    this.addWatchFile(path)
    return 'export default ' + JSON.stringify(await readFile(path, 'utf8'))
  }
}
export default defineConfig({ base: './', plugins: [markdownText, mdx({ exclude: /[?&]raw(?:&|$)/, include: /\.md$/, format: 'md', providerImportSource: '@mdx-js/react', remarkPlugins: [remarkGfm, marketingPosts] }), mdx({ exclude: /[?&]raw(?:&|$)/, include: /\.mdx$/,  providerImportSource: '@mdx-js/react', remarkPlugins: [remarkGfm, marketingPosts] }), react()] })
