import { chromium } from 'playwright'

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
})
const page = await ctx.newPage()
await page.goto('https://tanveertraders.com', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
await page.waitForTimeout(5000)

// shot 1: hero/top
await page.screenshot({ path: 'public/images/projects/tanveer-traders.jpg', type: 'jpeg', quality: 82 })

// scroll and capture lower sections for the album
const height = await page.evaluate(() => document.body.scrollHeight)
for (let i = 1; i <= 2; i++) {
  await page.evaluate(y => window.scrollTo(0, y), Math.floor(height * (i / 3)))
  await page.waitForTimeout(2500)
  await page.screenshot({ path: `public/images/projects/tanveer-traders-${i + 1}.jpg`, type: 'jpeg', quality: 82 })
}
console.log('done, page height', height)
await browser.close()
