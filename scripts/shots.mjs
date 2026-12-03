import { chromium } from 'playwright'
import { mkdirSync } from 'fs'

const OUT = 'public/images/projects'
mkdirSync(OUT, { recursive: true })

const shots = [
  { url: 'https://eventitt.vercel.app', name: 'eventitt-home', wait: 6000 },
  { url: 'https://eventitt.vercel.app/admin', name: 'eventitt-admin', wait: 6000 },
  { url: 'https://eventitt.vercel.app/vendor', name: 'eventitt-vendor', wait: 6000 },
  { url: 'https://tanveer-traders.vercel.app', name: 'tanveer-traders', wait: 6000 },
  { url: 'https://decl.com.pk', name: 'decl-website', wait: 6000 },
  { url: 'https://zeescents.com', name: 'zeescents', wait: 6000 },
]

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
})
for (const s of shots) {
  const page = await ctx.newPage()
  try {
    await page.goto(s.url, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForTimeout(s.wait)
    await page.screenshot({ path: `${OUT}/${s.name}.jpg`, type: 'jpeg', quality: 80 })
    console.log('OK', s.name)
  } catch (e) {
    console.log('FAIL', s.name, e.message.split('\n')[0])
    try { await page.screenshot({ path: `${OUT}/${s.name}-fail.jpg`, type: 'jpeg', quality: 80 }) } catch {}
  }
  await page.close()
}
await browser.close()
