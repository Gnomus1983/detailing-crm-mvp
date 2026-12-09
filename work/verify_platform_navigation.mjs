import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const projectRoot = process.cwd();
const envPath = [path.join(projectRoot, ".env"), path.join(projectRoot, ".env.local")].find((candidate) => fs.existsSync(candidate));
const envText = envPath ? fs.readFileSync(envPath, "utf8") : "";

function readEnv(key, fallback = "") {
  const match = envText.match(new RegExp(`^${key}=(.*)$`, "m"));
  return process.env[key] || (match ? match[1].trim() : fallback);
}

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173";
const creatorEmail = readEnv("CREATOR_TEST_EMAIL");
const creatorPassword = readEnv("CREATOR_TEST_PASSWORD");

if (!creatorEmail || !creatorPassword) {
  throw new Error("CREATOR_TEST_EMAIL and CREATOR_TEST_PASSWORD are required");
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
const consoleErrors = [];
const pageErrors = [];

page.on("console", (message) => {
  if (message.type() === "error") {
    consoleErrors.push(message.text());
  }
});
page.on("pageerror", (error) => {
  pageErrors.push(error.message);
});

async function login() {
  await page.goto(`${baseUrl}/login`, { waitUntil: "networkidle" });
  await page.locator('input[type="email"]').fill(creatorEmail);
  await page.locator('input[type="password"]').fill(creatorPassword);
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL(/\/platform/, { timeout: 30000 });
}

async function openTab(label) {
  await page.getByRole("button", { name: label, exact: true }).click();
  await page.waitForTimeout(250);
}

async function verifyOverviewAction() {
  await page.goto(`${baseUrl}/platform`, { waitUntil: "networkidle" });
  const taskRows = page.locator(".platform-task-row");
  const rowCount = await taskRows.count();

  if (rowCount === 0) {
    return { skipped: true, reason: "Нет задач в блоке Что сделать сегодня" };
  }

  const firstRow = taskRows.first();
  const subject = (await firstRow.locator("strong").first().innerText()).trim();
  await firstRow.getByRole("button", { name: "Открыть" }).click();
  await page.waitForTimeout(400);

  const demoActive = page.locator(".platform-sales-feed-item.active strong");
  const companyPreview = page.locator(".platform-company-preview h2");
  let destination = "unknown";
  let selectedName = "";

  if (await demoActive.count()) {
    destination = "demo";
    selectedName = ((await demoActive.first().innerText()) || "").trim();
  } else if (await companyPreview.count()) {
    destination = "company";
    selectedName = ((await companyPreview.first().innerText()) || "").trim();
  }

  return {
    skipped: false,
    subject,
    destination,
    selectedName,
    matched: Boolean(selectedName && (selectedName.includes(subject) || subject.includes(selectedName)))
  };
}

async function verifyCompanySelect() {
  await page.goto(`${baseUrl}/platform`, { waitUntil: "networkidle" });
  await openTab("Компании");

  const rows = page.locator(".platform-company-list-row.compact");
  const rowCount = await rows.count();
  if (rowCount === 0) {
    throw new Error("Во вкладке Компании нет строк для проверки");
  }

  const index = rowCount > 1 ? 1 : 0;
  const row = rows.nth(index);
  const name = ((await row.locator("strong").first().innerText()) || "").trim();
  await row.getByRole("button", { name: "Выбрать" }).click();
  await page.waitForTimeout(400);
  const previewName = ((await page.locator(".platform-company-preview h2").first().innerText()) || "").trim();

  return { clicked: name, opened: previewName, matched: name === previewName };
}

async function verifySubscriptionAttention() {
  await page.goto(`${baseUrl}/platform`, { waitUntil: "networkidle" });
  await openTab("Подписки");

  const cards = page.locator(".platform-subscription-health-card.needs-action");
  const cardCount = await cards.count();
  if (cardCount === 0) {
    return { skipped: true, reason: "Нет карточек в блоке Требуют внимания" };
  }

  const card = cards.first();
  const companyName = ((await card.locator("span").first().innerText()) || "").trim();
  await card.getByRole("button", { name: "Открыть" }).click();
  await page.waitForTimeout(400);

  const previewName = ((await page.locator(".platform-company-preview h2").first().innerText()) || "").trim();
  const companiesTabActive = await page.locator('.tab-button.active:has-text("Компании")').count();

  return {
    skipped: false,
    clicked: companyName,
    opened: previewName,
    companiesTabActive: Boolean(companiesTabActive),
    matched: companyName === previewName
  };
}

async function verifyStarterBundle() {
  await page.goto(`${baseUrl}/platform`, { waitUntil: "networkidle" });
  await openTab("Демо-заявки");

  const button = page.getByRole("button", { name: /starter bundle/i }).first();
  if (!(await button.count())) {
    return { skipped: true, reason: "Кнопка starter bundle не найдена" };
  }

  const errorsBefore = [...consoleErrors, ...pageErrors];
  await button.click();
  await page.waitForTimeout(1500);
  const errorsAfter = [...consoleErrors, ...pageErrors];
  const newErrors = errorsAfter.filter((item) => !errorsBefore.includes(item));

  return {
    skipped: false,
    newErrors,
    hasSetActiveViewError: newErrors.some((item) => item.includes("setActiveView"))
  };
}

try {
  await login();

  const results = {
    overview: await verifyOverviewAction(),
    companies: await verifyCompanySelect(),
    subscriptions: await verifySubscriptionAttention(),
    demoStarterBundle: await verifyStarterBundle(),
    consoleErrors,
    pageErrors
  };

  console.log(JSON.stringify({ ok: true, results }, null, 2));
} catch (error) {
  const bodyText = await page.locator("body").innerText().catch(() => "");
  await page.screenshot({ path: `/tmp/verify_platform_navigation_${Date.now()}.png`, fullPage: true }).catch(() => {});
  console.error(
    JSON.stringify(
      {
        ok: false,
        url: page.url(),
        error: error.message,
        consoleErrors,
        pageErrors,
        bodyText: bodyText.slice(0, 4000)
      },
      null,
      2
    )
  );
  process.exitCode = 1;
} finally {
  await browser.close();
}
