import * as fs from 'node:fs'
import * as path from 'node:path'
import { defineLoader } from 'vitepress'
import type { Result } from '../parsers/vue'
import { parse } from '../parsers/vue'

const root = path.join(import.meta.dirname, '../../..')
const docs = path.join(root, 'docs')

export interface DataItem {
  file: string,
  result: Result | undefined,
}

declare const data: DataItem[]
export { data }

export default defineLoader({
  watch: ['../../../src/**/*.vue'],
  async load(watchedFiles): Promise<DataItem[]> {
    const items: DataItem[] = []
    // Parsing resolves types through a module-level cache shared by every file.
    // Resolving several components at once makes two files race on the same
    // imported declaration (e.g. `SizeProps`), which then fails to resolve, so
    // the files are parsed one by one on purpose.
    for (const file of watchedFiles) {
      const source = path.join(docs, file)
      const code = await fs.promises.readFile(source, 'utf8')
      const result = await parse(code, source)
      items.push({
        file: path.relative(root, source).replaceAll('\\', '/'),
        result,
      })
    }
    return items
  },
})
