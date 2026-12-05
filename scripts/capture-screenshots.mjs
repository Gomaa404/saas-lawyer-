/**
 * Captures full-page screenshots of real app pages for the landing marquee.
 *
 * Usage: npm run screenshots
 * Requires the dev server (or a production server) at BASE_URL.
 */
import fs from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const CHROME_PATH =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUTPUT_DIR = path.resolve("public/screenshots");
const MANIFEST_PATH = path.resolve("src/lib/landing-screenshots.ts");
const TARGET_WIDTH = 1280;
const VIEWPORT = { width: 1440, height: 900 };

const SCREENS = [
  {
    slug: "dashboard",
    route: "/firm",
    titleAr: "لوحة المكتب",
    titleEn: "Firm dashboard",
  },
  {
    slug: "matters",
    route: "/firm/matters",
    titleAr: "القضايا",
    titleEn: "Matters",
  },
  {
    slug: "tickets",
    route: "/admin?tab=tickets",
    titleAr: "تذاكر الدعم",
    titleEn: "Support tickets",
  },
  {
    slug: "subscriptions",
    route: "/admin?tab=subscriptions",
    titleAr: "الاشتراكات",
    titleEn: "Subscriptions",
  },
  {
    slug: "customers",
    route: "/firm/clients",
    titleAr: "الموكلون",
    titleEn: "Clients & customers",
  },
  {
    slug: "hearings",
    route: "/firm/hearings",
    titleAr: "الجلسات",
    titleEn: "Hearings",
  },
  {
    slug: "reports",
    route: "/firm/analytics",
    titleAr: "التقارير والتحليلات",
    titleEn: "Reports & analytics",
  },
  {
    slug: "documents",
    route: "/firm/documents",
    titleAr: "المستندات",
    titleEn: "Documents",
  },
  {
    slug: "billing",
    route: "/firm/billing",
    titleAr: "الفوترة",
    titleEn: "Billing",
  },
  {
    slug: "team",
    route: "/firm/lawyers",
    titleAr: "فريق المحامين",
    titleEn: "Legal team",
  },
];

const HIDE_CHROME_CSS = `
  nextjs-portal { display: none !important; }
  a[href*="wa.me"] { display: none !important; }
  [aria-label*="واتساب"] { display: none !important; }
  *::-webkit-scrollbar { display: none !important; }
  html { scrollbar-width: none !important; }
  *, *::before, *::after {
    animation-delay: 0s !important;
    animation-duration: 0s !important;
    transition-duration: 0s !important;
    caret-color: transparent !important;
  }
`;

/**
 * Workspace pages scroll inside <main> while the shell is h-dvh/overflow-hidden.
 * Expanding that shell lets Puppeteer capture the entire page instead of just
 * the first viewport.
 */
const EXPAND_LAYOUT_CSS = `
  html, body { height: auto !important; overflow: visible !important; }
  .h-dvh {
    height: auto !important;
    min-height: 100dvh !important;
    overflow: visible !important;
  }
  .h-dvh > div, .h-dvh > div > div { overflow: visible !important; }
  main { overflow: visible !important; height: auto !important; }
`;

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: [
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--font-render-hinting=none",
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ ...VIEWPORT, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([
    { name: "prefers-color-scheme", value: "light" },
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);

  const only = process.env.ONLY?.split(",").map((item) => item.trim());
  const selectedScreens = only
    ? SCREENS.filter((screen) => only.includes(screen.slug))
    : SCREENS;
  const manifest = [];

  try {
    for (const screen of selectedScreens) {
      const url = `${BASE_URL}${screen.route}`;
      process.stdout.write(`→ ${screen.slug} (${screen.route}) ... `);

      await page.goto(url, { waitUntil: "networkidle0", timeout: 60_000 });
      await page.evaluate(() => document.fonts.ready);

      // Wait for the store hydration skeleton to clear, then let charts settle.
      await page
        .waitForFunction(
          () => !document.querySelector('[aria-busy="true"]'),
          { timeout: 15_000 }
        )
        .catch(() => {});

      await page.addStyleTag({ content: HIDE_CHROME_CSS });
      await new Promise((resolve) => setTimeout(resolve, 900));

      // Trigger lazy content, then return to the top before expanding the shell.
      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((resolve) => setTimeout(resolve, 450));
        window.scrollTo(0, 0);
      });
      await page.addStyleTag({ content: EXPAND_LAYOUT_CSS });
      await new Promise((resolve) => setTimeout(resolve, 600));
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise((resolve) => setTimeout(resolve, 250));

      const layout = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      }));
      console.log(`layout ${layout.width}×${layout.height} @${layout.scrollX}`);

      const png = await page.screenshot({ fullPage: true, type: "png" });
      const target = path.join(OUTPUT_DIR, `${screen.slug}.webp`);
      const info = await sharp(png)
        .resize({ width: TARGET_WIDTH, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5, smartSubsample: true })
        .toFile(target);

      manifest.push({
        slug: screen.slug,
        src: `/screenshots/${screen.slug}.webp`,
        width: info.width,
        height: info.height,
        titleAr: screen.titleAr,
        titleEn: screen.titleEn,
      });

      const stats = await fs.stat(target);
      console.log(
        `${info.width}×${info.height} · ${(stats.size / 1024).toFixed(0)} KB`
      );
    }
  } finally {
    await browser.close();
  }

  const ts = `// Generated by scripts/capture-screenshots.mjs — do not edit manually.
// Run \`npm run screenshots\` to regenerate.

export interface LandingScreenshot {
  slug: string;
  src: string;
  width: number;
  height: number;
  titleAr: string;
  titleEn: string;
}

export const LANDING_SCREENSHOTS: LandingScreenshot[] = ${JSON.stringify(
    manifest,
    null,
    2
  )};
`;

  await fs.writeFile(MANIFEST_PATH, ts, "utf8");
  console.log(`\nWrote ${manifest.length} screenshots + ${MANIFEST_PATH}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
