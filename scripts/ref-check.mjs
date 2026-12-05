import puppeteer from "puppeteer-core";

const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = "/private/var/folders/_l/gjkw_kbj0410bsklhvpkkmgr0000gn/T/opencode";

const shots = [
  { name: "ref-desktop", width: 1440, height: 900 },
  { name: "ref-mobile", width: 390, height: 844, mobile: true },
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
    await page.goto("https://need-spiny-01266573.figma.site/", {
      waitUntil: "networkidle0",
      timeout: 60000,
    });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 1500));
    console.log(
      shot.name,
      await page.evaluate(() => ({
        vh: innerHeight,
        h1: document.querySelector("h1")?.getBoundingClientRect().toJSON(),
        imgs: [...document.images]
          .slice(0, 6)
          .map((i) => ({
            src: i.currentSrc.slice(-60),
            rect: i.getBoundingClientRect().toJSON(),
          })),
      }))
    );
    await page.screenshot({ path: `${OUT}/${shot.name}-fold.png`, type: "png" });
    await page.close();
  }
} finally {
  await browser.close();
}
