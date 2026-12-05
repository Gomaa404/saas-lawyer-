import fs from "node:fs/promises";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = "public/assets/site-screens/firm-dashboard-mobile.webp";

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--hide-scrollbars", "--force-device-scale-factor=2"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await page.goto("http://localhost:3000/firm", {
    waitUntil: "networkidle0",
    timeout: 60000,
  });
  await page.evaluate(() => document.fonts.ready);
  await page
    .waitForFunction(() => !document.querySelector('[aria-busy="true"]'), {
      timeout: 15000,
    })
    .catch(() => {});
  await page.addStyleTag({
    content: `
      nextjs-portal { display: none !important; }
      a[href*="wa.me"] { display: none !important; }
      *::-webkit-scrollbar { display: none !important; }
      *, *::before, *::after { animation: none !important; transition: none !important; }
      html, body { height: auto !important; overflow: visible !important; }
      .h-dvh { height: auto !important; min-height: 100dvh !important; overflow: visible !important; }
      .h-dvh > div, .h-dvh > div > div { overflow: visible !important; }
      main { overflow: visible !important; height: auto !important; }
    `,
  });
  await new Promise((r) => setTimeout(r, 700));
  const png = await page.screenshot({ fullPage: true, type: "png" });
  const info = await sharp(png)
    .resize({ width: 780 })
    .webp({ quality: 82, effort: 5 })
    .toFile(OUT);
  console.log(JSON.stringify(info));
} finally {
  await browser.close();
}
