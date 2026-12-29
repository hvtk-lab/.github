import {readFileSync, existsSync, readdirSync, realpathSync, statSync} from 'node:fs'
import {join, resolve, dirname, relative, isAbsolute} from 'node:path'
import MarkdownIt from 'markdown-it'
import Slugger from 'github-slugger'
import {chromium} from 'playwright-core'
import {createRequire} from 'node:module'

const root = realpathSync(process.argv[2] || '.')
const md = new MarkdownIt()
const template = readFileSync(new URL('../../templates/research.md', import.meta.url), 'utf8')
const required = [...template.matchAll(/^## (.+)$/gm)].map(m => m[1])
const pages = new Map(), diagrams = []
let links = 0
function fail(file, reason) {
  console.error(relative(root, file), reason)
  process.exitCode = 1
}
function inside(path) {
  const rel = relative(root, path)
  return !isAbsolute(rel) && !rel.startsWith('..')
}
function* files(dir) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const path = join(dir,entry.name)
    if (entry.isFile() && path.endsWith('.md')) yield path
    if (entry.isDirectory() && (dir !== root || ['docs','openspec'].includes(entry.name))
        && path !== join(root,'openspec/changes/archive')) yield* files(path)
  }
}
function page(file) {
  if (pages.has(file)) return pages.get(file)
  const source = readFileSync(file,'utf8')
  const tokens = md.parse(source,{})
  const slugger = new Slugger(), anchors = new Set(), sections = []
  for (const [i,t] of tokens.entries()) {
    if (t.type !== 'heading_open') continue
    const title = tokens[i+1].children.map(c=>c.content).join('')
    anchors.add(slugger.slug(title))
    if (t.tag === 'h2') sections.push({title,line:t.map[0]})
  }
  const result = {source,tokens,anchors,sections}
  pages.set(file,result)
  return result
}
function checkLink(file,url) {
  if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(url)) return
  links++
  const [raw,hash] = url.split('#')
  const path = decodeURIComponent(raw.split('?')[0])
  const target = path ? resolve(path.startsWith('/') ? root : dirname(file),path.replace(/^\/+/,'')) : file
  if (!inside(target) || !existsSync(target) || !inside(realpathSync(target))) return fail(file,'Missing or external path '+url)
  const doc = statSync(target).isDirectory() ? join(target,'README.md') : target
  if (hash && doc.endsWith('.md') && (!existsSync(doc) || !inside(realpathSync(doc)) || !page(doc).anchors.has(decodeURIComponent(hash))))
    fail(file,'Missing anchor '+url)
}
function checkMap(file,source) {
  const table = source.split(/^## Capability coverage\r?$/m)[1]?.split(/^## /m)[0] || ''
  const rows = table.split(/\r?\n/).filter(s=>s.startsWith('|')).slice(2)
  if (!rows.length) fail(file,'Missing capability coverage')
  for (const row of rows) {
    const cells = row.split('|').slice(1,-1).map(s=>s.trim())
    const [,spec,status,evidence] = cells
    const tagged = [...(evidence || '').matchAll(/\]\(https:\/\/github\.com\/hvtk-lab\/[\w-]+\/blob\/v[\d.]+\/src\/(main|test)\/[^)]+\)/g)]
    const paths = new Set(tagged.map(match=>match[1]))
    if (cells.length !== 4 || cells.some(s=>!s) || !/\]\(specs\/[\w-]+\/spec\.md\)/.test(spec)
        || !['Design','Tagged'].includes(status) || (status === 'Tagged' && paths.size !== 2))
      fail(file,'Invalid coverage row '+row)
  }
}
for (const file of files(root)) {
  const name = relative(root,file).replaceAll('\\','/')
  const {source,tokens,sections} = page(file)
  const blocks = tokens.filter(t=>t.type==='fence' && t.info.trim()==='mermaid')
  if (name.startsWith('docs/architecture/') && !blocks.length) fail(file,'Missing Mermaid diagram')
  for (const block of blocks) diagrams.push({file,body:block.content})
  if (name.startsWith('docs/research/') && !name.endsWith('/README.md')) {
    const lines = source.split(/\r?\n/)
    if (sections.length !== required.length) fail(file,'Expected research template headings')
    for (const [i,title] of required.entries()) {
      if (sections[i]?.title !== title || !lines.slice(sections[i].line+1,sections[i+1]?.line).join('').trim())
        fail(file,'Missing, empty or misplaced section '+title)
    }
  }
  if (name === 'openspec/feature-map.md') checkMap(file,source)
  for (const t of tokens) for (const c of t.children || []) {
    const url = c.attrGet('href') ?? c.attrGet('src')
    if (url != null) checkLink(file,url)
  }
}
const config = join(root,'openspec/config.yaml')
const featureMap = join(root,'openspec/feature-map.md')
const catalog = ['openspec/specs','openspec/changes','.openspec-store/store.yaml']
  .some(path=>existsSync(join(root,path)))
// Only the suite's single-line consumer declaration qualifies for the exemption.
if (existsSync(config) && readFileSync(config,'utf8').trim() === 'store: hero-ai') {
  if (catalog || existsSync(featureMap)) fail(config,'Keep shared specs, changes and the feature map in hero-ai-contract')
} else if ((catalog || existsSync(config)) && !existsSync(featureMap)) {
  fail(root,'Missing OpenSpec feature map')
}

if (diagrams.length) {
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const tab = await browser.newPage()
    await tab.route('**/*',r=>r.abort())
    const dist = dirname(createRequire(import.meta.url).resolve('mermaid'))
    await tab.addScriptTag({path:join(dist,'mermaid.min.js')})
    await tab.evaluate(()=>mermaid.initialize({startOnLoad:false,securityLevel:'strict'}))
    for (const [i,{file,body}] of diagrams.entries()) {
      try {
        await tab.evaluate(async ([id,code])=> {
          await mermaid.parse(code)
          await mermaid.render(id,code)
        }, ['diagram'+i,body])
      } catch(e) { fail(file,e.message) }
    }
  } finally { await browser.close() }
}
console.log(links,'local links checked,',diagrams.length,'Mermaid blocks checked')
