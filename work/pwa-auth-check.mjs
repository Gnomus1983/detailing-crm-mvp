import fs from "node:fs";
import { chromium } from "playwright";

function readEnv() {
  const lines = fs.readFileSync(".env", "utf8").split("\n");
  const env = {};
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#") || !line.includes("=")) continue;
    const index = line.indexOf("=");
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if ((value.startsWith("\"") && value.endsWith("\"")) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
  return env;
}

const env = readEnv();
const email = env.MANAGER_TEST_EMAIL || env.VITE_TEST_EMAIL;
const password = env.MANAGER_TEST_PASSWORD || env.VITE_TEST_PASSWORD;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });

await page.goto("http://127.0.0.1:4173/mobile", { waitUntil: "domcontentloaded" });
await page.locator('input[name="email"]').fill(email);
await page.locator('input[name="password"]').fill(password);
await page.locator('button[type="submit"]').click();
await page.waitForURL(/\/mobile\/(client|master)/, { timeout: 25000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: "work/pwa-auth-home.png", fullPage: true });

async function collect(label) {
  return page.evaluate((screenLabel) => ({
    screen: screenLabel,
    url: location.pathname + location.search,
    active: [...document.querySelectorAll(".mobile-nav-item.active")].map((el) => el.innerText.trim()),
    icons: [...document.querySelectorAll(".mobile-nav-icon")].map((el) => getComputedStyle(el, "::before").content),
    navVisible: Boolean(document.querySelector(".mobile-bottom-nav")),
    hasBack: Boolean(document.querySelector(".mobile-header .mobile-topbar-button")),
    title: document.querySelector(".mobile-page-title")?.textContent || "",
    hasSoon: document.body.innerText.includes("скоро появится"),
    hasLogout: document.body.innerText.includes("Выйти из приложения")
  }), label);
}

const clientMode = new URL(page.url()).pathname.includes("/client");
const result = { mode: clientMode ? "client" : "master", screens: [await collect("home")] };

if (clientMode) {
  await page.locator('a[href="/mobile/status"]').click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: "work/pwa-auth-status.png", fullPage: true });
  result.screens.push(await collect("status"));

  await page.locator('a[href="/mobile/client?tab=profile"]').click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: "work/pwa-auth-profile.png", fullPage: true });
  result.screens.push(await collect("profile"));

  await page.locator('a[href="/mobile/booking"]').click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: "work/pwa-auth-booking.png", fullPage: true });
  result.screens.push(await collect("booking"));
} else {
  await page.locator('a[href="/mobile/master?tab=history"]').click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: "work/pwa-auth-history.png", fullPage: true });
  result.screens.push(await collect("history"));

  await page.locator('a[href="/mobile/master?tab=profile"]').click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: "work/pwa-auth-master-profile.png", fullPage: true });
  result.screens.push(await collect("profile"));
}

await browser.close();

console.log(JSON.stringify(result, null, 2));
