import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))
const dist = fileURLToPath(new URL('./dist/', import.meta.url))
const staticFiles = [
  'index.html',
  'love-flower-standalone.html',
  'music.mp3',
]

await mkdir(dist, { recursive: true })

for (const file of staticFiles) {
  await copyFile(join(root, file), join(dist, file))
}

console.log(`Copied ${staticFiles.length} static files to dist`)
