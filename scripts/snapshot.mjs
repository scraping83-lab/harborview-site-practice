import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

// Usage: node scripts/snapshot.mjs https://example.github.io/site/
const base = (process.argv[2] || "http://localhost:8080").replace(/\/$/, "");
const pages = [["home", "/"], ["services", "/services.html"], ["book", "/book.html"]];

mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
for (const [name, path] of pages) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  console.log(`captured ${name} from ${base}${path}`);
}
await browser.close();
