import fs from "node:fs/promises";
import puppeteer from "puppeteer-core";

const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = "/private/var/folders/_l/gjkw_kbj0410bsklhvpkkmgr0000gn/T/opencode";

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--hide-scrollbars", "--force-device-scale-factor=1"],
});

async function open(width, height, mobile = false) {
  const page = await browser.newPage();
  await page.setViewport({
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  await page.goto("http://localhost:3000/", {
    waitUntil: "networkidle0",
    timeout: 60000,
  });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 600));
  return page;
}

async function capture(page, selector, path) {
  const el = await page.$(selector);
  if (!el) throw new Error(`Missing ${selector}`);
  await el.scrollIntoView();
  await new Promise((r) => setTimeout(r, 1100));
  await el.screenshot({ path });
}

try {
  await fs.mkdir(OUT, { recursive: true });

  // Light Arabic desktop
  const page = await open(1440, 900);
  await capture(page, "#languages", `${OUT}/lang-ar-light.png`);
  await capture(page, "#tour", `${OUT}/marquee-full.png`);
  await page.close();

  // Dark English desktop
  const dark = await open(1440, 900);
  await dark.evaluate(() => {
    const raw = localStorage.getItem("jam3tak_v03_state");
    const state = raw ? JSON.parse(raw) : {};
    state.locale = "en";
    localStorage.setItem("jam3tak_v03_state", JSON.stringify(state));
    localStorage.setItem("theme", "dark");
  });
  await dark.reload({ waitUntil: "networkidle0" });
  await dark.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 700));
  await capture(dark, "#languages", `${OUT}/lang-en-dark.png`);
  await dark.close();

  // Mobile
  const mobile = await open(390, 844, true);
  await capture(mobile, "#languages", `${OUT}/lang-mobile.png`);

  await mobile.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 500));
  await mobile.screenshot({ path: `${OUT}/hero-mobile-fold.png` });
  await mobile.close();
} finally {
  await browser.close();
}

console.log("done");
