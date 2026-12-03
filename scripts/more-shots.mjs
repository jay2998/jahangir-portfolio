import { chromium } from 'playwright'
import { mkdirSync } from 'fs'

const OUT = 'public/images/projects'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
})

const jobs = [
  { url: 'https://zeescents.com', prefix: 'zeescents', count: 4 },
  { url: 'https://decl.com.pk', prefix: 'decl-website', count: 4 },
]

for (const job of jobs) {
  const page = await ctx.newPage()
  try {
    await page.goto(job.url, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForTimeout(5000)
    const height = await page.evaluate(() => document.body.scrollHeight)
    console.log(job.prefix, 'height', height)
    for (let i = 0; i < job.count; i++) {
      const y = Math.floor(height * (i / job.count))
      await page.evaluate(yy => window.scrollTo(0, yy), y)
      await page.waitForTimeout(2800)
      const name = i === 0 ? `${job.prefix}.jpg` : `${job.prefix}-${i + 1}.jpg`
      await page.screenshot({ path: `${OUT}/${name}`, type: 'jpeg', quality: 82 })
      console.log('shot', name)
    }
  } catch (e) {
    console.log('FAIL', job.prefix, e.message.split('\n')[0])
  }
  await page.close()
}
await browser.close()
