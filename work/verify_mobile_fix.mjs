import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173";
const email = process.env.OWNER_TEST_EMAIL || "owner.demo.20260616@gmail.com";
const password = process.env.OWNER_TEST_PASSWORD || "DetailCRM2026!";
const testName = "Test Fix Verify";
const timestamp = Date.now();
const phone = `+37379${String(timestamp).slice(-6)}`;
const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
const preferredDate = tomorrow.toISOString().slice(0, 10);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

try {
  await page.goto(`${baseUrl}/login`, { waitUntil: "networkidle" });
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL(/app|dashboard|leads|clients|tasks|settings|platform/, { timeout: 30000 });

  await page.goto(`${baseUrl}/mobile/booking`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Далее" }).click();

  await page.locator("#booking-make").fill("BMW");
  await page.locator("#booking-model").fill("M3");
  await page.locator("#booking-year").fill("2023");
  await page.locator("#booking-plate").fill("TST123");
  await page.getByRole("button", { name: "Далее" }).click();

  await page.locator("#booking-date").fill(preferredDate);
  await page.locator("#booking-time").fill("10:45");
  await page.getByRole("button", { name: "Далее" }).click();

  await page.locator("#booking-name").fill(testName);
  await page.locator("#booking-phone").fill(phone);
  await page.locator("#booking-comment").fill("");
  await page.getByRole("button", { name: "Отправить заявку" }).click();
  await page.waitForURL(/\/mobile\/status/, { timeout: 20000 });

  console.log(JSON.stringify({ ok: true, testName, phone, preferredDate, timestamp }, null, 2));
} catch (error) {
  const url = page.url();
  const bodyText = await page.locator("body").innerText().catch(() => "");
  await page.screenshot({ path: "/tmp/verify_mobile_fix_failure.png", fullPage: true }).catch(() => {});
  console.error(JSON.stringify({ ok: false, testName, phone, preferredDate, timestamp, url, bodyText: bodyText.slice(0, 1500), error: error.message }, null, 2));
  process.exitCode = 1;
} finally {
  await browser.close();
}
