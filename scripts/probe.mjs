import { chromium } from 'playwright'
import { mkdirSync } from 'fs'

const OUT = 'public/images/projects'
mkdirSync(OUT, { recursive: true })

const shots = [
  { url: 'https://itstore.vercel.app', name: 'probe-itstore', wait: 5000 },
  { url: 'https://clothing-brand.vercel.app', name: 'probe-clothing', wait: 5000 },
  { url: 'https://clothingapp.vercel.app', name: 'probe-clothingapp', wait: 5000 },
  { url: 'https://herbal.vercel.app', name: 'probe-herbal', wait: 5000 },
  { url: 'https://realuxiagold.vercel.app', name: 'probe-realuxia', wait: 5000 },
  { url: 'https://eventittapp.vercel.app', name: 'probe-eventittapp', wait: 5000 },
  { url: 'https://zeescentsapp.vercel.app', name: 'probe-zeescentsapp', wait: 5000 },
]

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
for (const s of shots) {
  const page = await ctx.newPage()
  try {
    await page.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForTimeout(s.wait)
    const title = await page.title()
    console.log(s.name, '=>', title)
    await page.screenshot({ path: `${OUT}/${s.name}.jpg`, type: 'jpeg', quality: 70 })
  } catch (e) {
    console.log('FAIL', s.name, e.message.split('\n')[0])
  }
  await page.close()
}
await browser.close()
