import puppeteer from "puppeteer-core";

const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = "/private/var/folders/_l/gjkw_kbj0410bsklhvpkkmgr0000gn/T/opencode";

const shots = [
  { name: "landing-desktop", width: 1440, height: 900 },
  { name: "landing-laptop", width: 1280, height: 800 },
  { name: "landing-mobile", width: 390, height: 844, mobile: true },
];

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--hide-scrollbars", "--force-device-scale-factor=1"],
});

try {
  for (const shot of shots) {
    const page = await browser.newPage();
    await page.setViewport({
      width: shot.width,
      height: shot.height,
      deviceScaleFactor: shot.mobile ? 2 : 1,
      isMobile: !!shot.mobile,
      hasTouch: !!shot.mobile,
    });
    await page.goto("http://localhost:3000/", {
      waitUntil: "networkidle0",
      timeout: 60000,
    });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 800));

    const metrics = await page.evaluate(() => {
      const hero = document.querySelector("[data-testid=landing-hero-section]");
      const frame = hero?.querySelector('[style*="perspective"]');
      const h1 = hero?.querySelector("h1");
      const r = (n) => {
        if (!n) return null;
        const b = n.getBoundingClientRect();
        return {
          top: Math.round(b.top),
          bottom: Math.round(b.bottom),
          height: Math.round(b.height),
        };
      };
      const fr = r(frame);
      return {
        vh: innerHeight,
        vw: innerWidth,
        hero: r(hero),
        h1: r(h1),
        frame: fr,
        visibleFrame: fr ? Math.max(0, innerHeight - fr.top) : 0,
        visibleRatio: fr
          ? Math.round((Math.max(0, innerHeight - fr.top) / fr.height) * 100)
          : 0,
        docSW: document.documentElement.scrollWidth,
      };
    });

    console.log(shot.name, JSON.stringify(metrics));

    await page.screenshot({
      path: `${OUT}/${shot.name}-fold.png`,
      type: "png",
    });
    await page.close();
  }
} finally {
  await browser.close();
}
