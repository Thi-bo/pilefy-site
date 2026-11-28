// Publie dist/ sur la branche gh-pages (GitHub Pages, source « Deploy from a branch »).
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const remote = execSync('git remote get-url origin', { cwd: root }).toString().trim()
const run = (cmd) => execSync(cmd, { cwd: dist, stdio: 'inherit' })

fs.rmSync(path.join(dist, '.git'), { recursive: true, force: true })
run('git init -q -b gh-pages')
run('git add -A')
run(`git commit -q -m "Publication du site ${new Date().toISOString().slice(0, 16)}"`)
run(`git push -q -f ${remote} gh-pages`)
fs.rmSync(path.join(dist, '.git'), { recursive: true, force: true })
console.log('Site publié sur la branche gh-pages.')
