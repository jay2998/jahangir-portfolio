// Registers jahangir.is-a.dev -> Vercel via the is-a-dev/register repo
import { execSync } from 'child_process'

function getToken() {
  const out = execSync('git credential fill', {
    input: 'protocol=https\nhost=github.com\n\n',
  }).toString()
  return out.match(/password=(.+)/)[1].trim()
}

const TOKEN = getToken()
const API = 'https://api.github.com'
const H = {
  Authorization: `Bearer ${TOKEN}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'portfolio-setup',
}

async function api(method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { ...H, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  let json
  try { json = JSON.parse(text) } catch { json = text }
  return { status: res.status, json }
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms))

// 1. Check the domain isn't already taken
const existing = await api('GET', '/repos/is-a-dev/register/contents/domains/jahangir.json')
if (existing.status === 200) {
  console.log('jahangir.is-a.dev is already registered!')
  process.exit(1)
}
console.log('domain available:', existing.status)

// 2. Fork the register repo
let fork = await api('POST', '/repos/is-a-dev/register/forks')
console.log('fork status:', fork.status)
if (fork.status === 202 || fork.status === 200) {
  // wait for fork to be ready
  for (let i = 0; i < 15; i++) {
    await sleep(2000)
    const check = await api('GET', '/repos/jay2998/register')
    if (check.status === 200) { console.log('fork ready'); break }
  }
} else {
  console.log('fork response:', JSON.stringify(fork.json).slice(0, 300))
  process.exit(1)
}

// 3. Get default branch of upstream
const up = await api('GET', '/repos/is-a-dev/register')
const branch = up.json.default_branch
console.log('default branch:', branch)

// 4. Create domains/jahangir.json in the fork (points to Vercel)
const domainJson = {
  owner: { username: 'jay2998' },
  records: { CNAME: 'cname.vercel-dns.com' },
}
const fileBody = {
  message: 'Add jahangir.is-a.dev',
  content: Buffer.from(JSON.stringify(domainJson, null, 2) + '\n').toString('base64'),
  branch,
}
const put = await api('PUT', '/repos/jay2998/register/contents/domains/jahangir.json', fileBody)
console.log('create file status:', put.status)
if (put.status !== 201) {
  console.log(JSON.stringify(put.json).slice(0, 500))
  process.exit(1)
}

// 5. Open PR against upstream
const pr = await api('POST', '/repos/is-a-dev/register/pulls', {
  title: 'Add jahangir.is-a.dev',
  head: 'jay2998:' + branch,
  base: branch,
  body: [
    '## Description',
    'Adds `jahangir.is-a.dev` pointing to my Vercel-hosted portfolio (https://jahangir-portfolio.vercel.app).',
    '',
    '## Checklist',
    '- [x] I own the GitHub account `jay2998`',
    '- [x] The subdomain is not already taken',
    '- [x] The record points to my project (CNAME -> cname.vercel-dns.com)',
    '- [x] This is for a developer portfolio site',
  ].join('\n'),
})
console.log('PR status:', pr.status)
if (pr.status === 201) {
  console.log('PR URL:', pr.json.html_url)
} else {
  console.log(JSON.stringify(pr.json).slice(0, 500))
}
