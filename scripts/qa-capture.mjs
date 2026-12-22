import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'qa-screenshots');
const PORT = 5175;
const BASE_URL = `http://localhost:${PORT}`;

const EDGE_CANDIDATES = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

function findEdgePath() {
  for (const p of EDGE_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Microsoft Edge executable not found.');
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not become ready at ${url}`);
}

async function auditPage(page, label) {
  return page.evaluate(async (lbl) => {
    const imgs = Array.from(document.querySelectorAll('img'));
    // Force eager load check for lazy offscreen images during audit
    await Promise.all(
      imgs.map((img) => {
        if (img.loading === 'lazy') img.loading = 'eager';
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          const timer = setTimeout(resolve, 4000);
          img.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
          img.addEventListener('error', () => { clearTimeout(timer); resolve(); }, { once: true });
        });
      }),
    );
    const scrollWidth = document.documentElement.scrollWidth;
    const innerWidth = window.innerWidth;
    const overflow = scrollWidth > innerWidth;
    const brokenImgs = imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src') || 'unknown');
    return {
      label: lbl,
      scrollWidth,
      innerWidth,
      overflow,
      totalImgs: imgs.length,
      brokenImgs,
    };
  }, label);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const executablePath = findEdgePath();
  console.log(`Using Edge: ${executablePath}`);

  const previewProc = spawn(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'preview', '--port', String(PORT), '--strictPort'],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], shell: process.platform === 'win32' },
  );

  previewProc.stderr.on('data', (d) => {
    const text = d.toString().trim();
    if (text) console.error(`[vite] ${text}`);
  });

  const consoleErrors = [];
  const pageErrors = [];
  const audits = [];
  let browser;

  try {
    await waitForServer(BASE_URL);
    console.log(`Preview server ready at ${BASE_URL}`);

    browser = await chromium.launch({
      executablePath,
      headless: true,
      args: ['--no-sandbox', '--disable-gpu-sandbox'],
    });

    // Block external Payhip script only during offline reliability check? No — allow fonts/assets, just ignore external script network errors in audit report.
    // 1. DESKTOP (1440 x 900)
    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const dPage = await desktopCtx.newPage();
    dPage.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`[desktop] ${msg.text()}`);
    });
    dPage.on('pageerror', (err) => pageErrors.push(`[desktop] ${err.message}`));

    await dPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await dPage.waitForTimeout(600);
    audits.push(await auditPage(dPage, 'desktop-home-hero'));
    await dPage.screenshot({ path: path.join(OUT_DIR, 'desktop-1440-home-hero.png') });

    // Scroll to Catalog Tabs
    await dPage.locator('#catalog').scrollIntoViewIfNeeded();
    await dPage.waitForTimeout(550);
    audits.push(await auditPage(dPage, 'desktop-catalog-tabs'));
    await dPage.screenshot({ path: path.join(OUT_DIR, 'desktop-1440-catalog-tabs.png') });

    // Scroll to Royal Green Brand Pillar Band
    await dPage.locator('#standard').scrollIntoViewIfNeeded();
    await dPage.waitForTimeout(600);
    audits.push(await auditPage(dPage, 'desktop-royal-band'));
    await dPage.screenshot({ path: path.join(OUT_DIR, 'desktop-1440-royal-band.png') });

    // Navigate to Product Page (/books/the-quiet-advantage)
    await dPage.goto(`${BASE_URL}/books/the-quiet-advantage`, { waitUntil: 'networkidle' });
    await dPage.waitForTimeout(550);
    const hasDigitalDownloadCopy = await dPage.getByText('Instant digital download').first().isVisible();
    console.log(`CHECK "Instant digital download" visible: ${hasDigitalDownloadCopy}`);
    if (!hasDigitalDownloadCopy) throw new Error('Expected copy "Instant digital download" not found!');
    const quietPriceVisible = await dPage.getByText('$49').first().isVisible();
    const quietLiveBtnCount = await dPage.locator('a.payhip-buy-button[data-product="b2fqv"]').count();
    const quietDemoBtnCount = await dPage.locator('[data-checkout-mode="demo"]').count();
    console.log(`CHECK Quiet Advantage: $49=${quietPriceVisible}, b2fqv=${quietLiveBtnCount}, demo=${quietDemoBtnCount}`);
    if (!quietPriceVisible || quietLiveBtnCount < 1 || quietDemoBtnCount !== 0) {
      throw new Error('Quiet Advantage live Payhip wiring check failed!');
    }
    audits.push(await auditPage(dPage, 'desktop-product-page'));
    await dPage.screenshot({ path: path.join(OUT_DIR, 'desktop-1440-product-page.png') });

    // Click Add to Bag and capture Bag Drawer open
    await dPage.getByRole('button', { name: /Add to Bag/i }).first().click();
    await dPage.waitForTimeout(450);
    await dPage.screenshot({ path: path.join(OUT_DIR, 'desktop-1440-bag-drawer.png') });
    await dPage.getByRole('button', { name: 'Close bag' }).click();
    await dPage.waitForTimeout(200);

    // Verify LIVE Payhip key link on Free 2-Page Script Pack
    await dPage.goto(`${BASE_URL}/books/missed-call-quote-script-pack`, { waitUntil: 'networkidle' });
    await dPage.waitForTimeout(400);
    const freeScriptPrice = await dPage.getByText('$0').first().isVisible();
    const freeScriptBtnCount = await dPage.locator('a.payhip-buy-button[data-product="dzcla"]').count();
    console.log(`CHECK Free Script Pack: $0=${freeScriptPrice}, dzcla=${freeScriptBtnCount}`);
    if (!freeScriptPrice || freeScriptBtnCount < 1) {
      throw new Error('Free Script Pack live Payhip button (dzcla) not found!');
    }

    // Verify $2 Course Catch-Up Sprint Planner (mUuO3)
    await dPage.goto(`${BASE_URL}/books/course-catch-up-sprint-planner`, { waitUntil: 'networkidle' });
    await dPage.waitForTimeout(400);
    const plannerPrice = await dPage.getByText('$2').first().isVisible();
    const plannerBtnCount = await dPage.locator('a.payhip-buy-button[data-product="mUuO3"]').count();
    console.log(`CHECK Sprint Planner: $2=${plannerPrice}, mUuO3=${plannerBtnCount}`);
    if (!plannerPrice || plannerBtnCount < 1) {
      throw new Error('Sprint Planner $2 / mUuO3 check failed!');
    }

    // Verify LIVE Payhip key link on free starter sheet (1ZbQ2)
    await dPage.goto(`${BASE_URL}/books/course-catch-up-starter-sheet`, { waitUntil: 'networkidle' });
    await dPage.waitForTimeout(400);
    const starterPrice = await dPage.getByText('$0').first().isVisible();
    const livePayhipAttr = await dPage.locator('a.payhip-buy-button[data-product="1ZbQ2"]').count();
    console.log(`CHECK Starter Sheet: $0=${starterPrice}, 1ZbQ2=${livePayhipAttr}`);
    if (!starterPrice || livePayhipAttr < 1) {
      throw new Error('Starter Sheet $0 / 1ZbQ2 check failed!');
    }
    await desktopCtx.close();

    // 2. TABLET (820 x 1180)
    const tabletCtx = await browser.newContext({ viewport: { width: 820, height: 1180 } });
    const tPage = await tabletCtx.newPage();
    tPage.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`[tablet] ${msg.text()}`);
    });
    tPage.on('pageerror', (err) => pageErrors.push(`[tablet] ${err.message}`));

    await tPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await tPage.waitForTimeout(550);
    audits.push(await auditPage(tPage, 'tablet-home'));
    await tPage.screenshot({ path: path.join(OUT_DIR, 'tablet-820-home.png') });

    await tPage.goto(`${BASE_URL}/books/the-quiet-advantage`, { waitUntil: 'networkidle' });
    await tPage.waitForTimeout(550);
    audits.push(await auditPage(tPage, 'tablet-product'));
    await tPage.screenshot({ path: path.join(OUT_DIR, 'tablet-820-product.png') });
    await tabletCtx.close();

    // 3. MOBILE (390 x 844)
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mobileCtx.newPage();
    mPage.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`[mobile] ${msg.text()}`);
    });
    mPage.on('pageerror', (err) => pageErrors.push(`[mobile] ${err.message}`));

    await mPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await mPage.waitForTimeout(550);
    audits.push(await auditPage(mPage, 'mobile-home-hero'));
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-390-home-hero.png') });

    // Scrollable shelf tabs on mobile
    await mPage.evaluate(() => {
      const el = document.getElementById('catalog');
      if (el) window.scrollTo(0, Math.max(0, el.offsetTop - 64));
    });
    await mPage.waitForTimeout(550);
    audits.push(await auditPage(mPage, 'mobile-shelf-tabs'));
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-390-shelf-tabs.png') });

    // Open mobile nav drawer
    await mPage.evaluate(() => window.scrollTo(0, 0));
    await mPage.waitForTimeout(250);
    await mPage.getByRole('button', { name: 'Open navigation menu' }).click();
    await mPage.waitForTimeout(450);
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-390-nav-drawer.png') });
    await mPage.getByRole('button', { name: 'Close navigation menu' }).click();
    await mPage.waitForTimeout(250);

    // Product page scrolled past hero to reveal Sticky Checkout Bar
    await mPage.goto(`${BASE_URL}/books/the-quiet-advantage`, { waitUntil: 'networkidle' });
    await mPage.waitForTimeout(500);
    await mPage.evaluate(() => window.scrollTo(0, 1750));
    await mPage.waitForTimeout(700);
    audits.push(await auditPage(mPage, 'mobile-product-sticky'));
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-390-product-sticky.png') });
    await mobileCtx.close();

    console.log('\n=== AUDIT REPORT ===');
    let failed = false;
    for (const a of audits) {
      const status = a.overflow || a.brokenImgs.length > 0 ? 'FAIL' : 'PASS';
      if (status === 'FAIL') failed = true;
      console.log(
        `${status} | ${a.label.padEnd(24)} | scrollW=${a.scrollWidth} / innerW=${a.innerWidth} | imgs=${a.totalImgs} broken=${a.brokenImgs.length}`,
      );
      if (a.brokenImgs.length > 0) {
        console.log('   Broken:', a.brokenImgs);
      }
    }
    console.log(`Console errors: ${consoleErrors.length}`);
    if (consoleErrors.length) console.log(consoleErrors);
    console.log(`Page errors: ${pageErrors.length}`);
    if (pageErrors.length) console.log(pageErrors);

    if (failed || pageErrors.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (browser) await browser.close();
    previewProc.kill();
    if (process.platform === 'win32' && previewProc.pid) {
      spawn('taskkill', ['/pid', String(previewProc.pid), '/f', '/t'], { stdio: 'ignore' });
    }
    setTimeout(() => process.exit(process.exitCode ?? 0), 300);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
