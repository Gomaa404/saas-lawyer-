import puppeteer from "puppeteer-core";

const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = "/private/var/folders/_l/gjkw_kbj0410bsklhvpkkmgr0000gn/T/opencode";

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--hide-scrollbars", "--force-device-scale-factor=1"],
});

try {
  for (const [name, width, height, mobile] of [
    ["marquee-desktop", 1440, 900, false],
    ["marquee-mobile", 390, 844, true],
  ]) {
    const page = await browser.newPage();
    await page.setViewport({
      width,
      height,
      deviceScaleFactor: mobile ? 2 : 1,
      isMobile: mobile,
      hasTouch: mobile,
    });
    await page.goto("http://localhost:3000/#tour", {
      waitUntil: "networkidle0",
      timeout: 60000,
    });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 900));
    const el = await page.$("#tour");
    await el.scrollIntoView();
    await new Promise((r) => setTimeout(r, 1200));
    await page.screenshot({
      path: `${OUT}/${name}.png`,
      clip: await page.evaluate(() => {
        const r = document.querySelector("#tour").getBoundingClientRect();
        return { x: 0, y: Math.max(0, r.top), width: innerWidth, height: Math.min(innerHeight, r.height) };
      }),
    });
    console.log(
      name,
      await page.evaluate(() => {
        const imgs = [...document.querySelectorAll(".j2-screens-track img")];
        return {
          loaded: imgs.filter((i) => i.complete && i.naturalWidth).length,
          total: imgs.length,
          track: getComputedStyle(document.querySelector(".j2-screens-track")).transform,
        };
      })
    );
    await page.close();
  }
} finally {
  await browser.close();
}
