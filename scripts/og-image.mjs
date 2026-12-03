import { chromium } from 'playwright'

const html = `<!DOCTYPE html>
<html><head><style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500&family=DM+Mono:wght@400&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { width:1200px; height:630px; background:#080E1C; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden; font-family:'DM Sans',sans-serif; }
  .grid { position:absolute; inset:0;
    background-image:linear-gradient(rgba(201,168,76,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.05) 1px,transparent 1px);
    background-size:60px 60px; }
  .orb { position:absolute; border-radius:50%; filter:blur(80px); }
  .orb1 { width:600px;height:600px; top:-250px; left:-150px; background:radial-gradient(circle,rgba(201,168,76,.14),transparent 65%); }
  .orb2 { width:500px;height:500px; bottom:-250px; right:-100px; background:radial-gradient(circle,rgba(201,168,76,.08),transparent 65%); }
  .content { position:relative; z-index:2; text-align:center; padding:0 80px; }
  .mono { font-family:'DM Mono',monospace; font-size:15px; letter-spacing:.45em; color:rgba(201,168,76,.75); text-transform:uppercase; margin-bottom:28px; }
  h1 { font-family:'Playfair Display',serif; font-size:96px; font-weight:800; line-height:1; color:#E8E4D9; }
  h1 .gold { background:linear-gradient(120deg,#C9A84C,#E8C96A,#C9A84C); background-size:200% auto; -webkit-background-clip:text; background-clip:text; color:transparent; }
  .rule { width:140px; height:3px; margin:36px auto; background:linear-gradient(90deg,transparent,#C9A84C,#E8C96A,transparent); border-radius:2px; }
  .sub { font-family:'DM Mono',monospace; font-size:19px; letter-spacing:.25em; color:#7A8099; text-transform:uppercase; }
  .badge { display:inline-block; margin-top:44px; padding:12px 30px; border:1px solid rgba(201,168,76,.45); border-radius:999px; font-family:'DM Mono',monospace; font-size:14px; letter-spacing:.3em; color:#C9A84C; text-transform:uppercase; }
</style></head>
<body>
  <div class="grid"></div><div class="orb orb1"></div><div class="orb orb2"></div>
  <div class="content">
    <div class="mono">Portfolio · 2026</div>
    <h1>Jahangir <span class="gold">Ali</span></h1>
    <div class="rule"></div>
    <div class="sub">Full Stack Developer &amp; Network Engineer</div>
    <div class="badge">Available for Opportunities</div>
  </div>
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
await page.screenshot({ path: 'public/og-image.png', type: 'png' })
console.log('saved')
await browser.close()
