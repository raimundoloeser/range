import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import { build } from 'vite'

await build()
const output = resolve('dist')
const files = (await readdir(output, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile())
  .map((entry) => './' + relative(output, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
  .sort()

const hash = createHash('sha256')
for (const file of files) {
  hash.update(file)
  hash.update(await readFile(join(output, file)))
}
const worker = await readFile(new URL('./sw.js', import.meta.url), 'utf8')
hash.update(worker)
await writeFile(join(output, 'sw.js'), worker
  .replace('BUILD_VERSION', hash.digest('hex').slice(0, 16))
  .replace('BUILD_FILES', JSON.stringify(files)))
