import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173";
const email = process.env.TEST_EMAIL;
const password = process.env.TEST_PASSWORD;
const label = process.env.TEST_LABEL || email || "unknown";

if (!email || !password) {
  throw new Error("TEST_EMAIL and TEST_PASSWORD are required");
}

const bannedTexts = [
  "БЫСТРЫЙ ВВОД",
  "Новая заявка скрыта",
  "РАБОЧИЙ ПОТОК НИШИ",
  "Лента заявок, быстрый выбор клиента и рабочая карточка справа.",
  "Повторный визит ещё не назначен. Быстрые кнопки ниже сразу ставят reminder в CRM по этой заявке."
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });

try {
  await page.goto(`${baseUrl}/login`, { waitUntil: "networkidle" });
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL(/app|dashboard|leads|clients|tasks|settings|platform/, { timeout: 30000 });

  await page.goto(`${baseUrl}/leads`, { waitUntil: "networkidle" });
  const bodyText = await page.locator("body").innerText();
  const findings = Object.fromEntries(
    bannedTexts.map((text) => [text, bodyText.includes(text)])
  );

  console.log(JSON.stringify({ ok: true, label, url: page.url(), findings }, null, 2));
} catch (error) {
  const bodyText = await page.locator("body").innerText().catch(() => "");
  await page.screenshot({ path: `/tmp/check_leads_banners_${Date.now()}.png`, fullPage: true }).catch(() => {});
  console.error(JSON.stringify({ ok: false, label, url: page.url(), bodyText: bodyText.slice(0, 2000), error: error.message }, null, 2));
  process.exitCode = 1;
} finally {
  await browser.close();
}
