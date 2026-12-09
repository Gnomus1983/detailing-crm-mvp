import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";

function readEnv(filePath) {
  return Object.fromEntries(
    fs
      .readFileSync(filePath, "utf8")
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((line) => !line.trim().startsWith("#"))
      .map((line) => {
        const separatorIndex = line.indexOf("=");
        return [line.slice(0, separatorIndex), line.slice(separatorIndex + 1)];
      })
  );
}

async function waitFor(condition, timeoutMs = 30000, intervalMs = 500) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    const result = await condition();
    if (result) {
      return result;
    }

    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error("Timed out while waiting for verification condition.");
}

const projectRoot = "/Users/mac/Documents/Codex/2026-06-30/files-mentioned-by-the-user-detail/detailing-crm-mvp";
const env = readEnv(path.join(projectRoot, ".env"));
const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4174";
const uploadFilePath = path.join(projectRoot, "public", "marketing-hero-car.png");

const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_PUBLISHABLE_KEY);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });

try {
  const { error: authError } = await supabase.auth.signInWithPassword({
    email: env.MASTER_TEST_EMAIL,
    password: env.MASTER_TEST_PASSWORD
  });

  if (authError) {
    throw authError;
  }

  await page.goto(`${baseUrl}/login`, { waitUntil: "networkidle" });
  await page.getByPlaceholder("почта@пример.md").fill(env.MASTER_TEST_EMAIL);
  await page.getByPlaceholder("Минимум 6 символов").fill(env.MASTER_TEST_PASSWORD);
  await Promise.all([
    page.waitForURL((url) => url.pathname === "/app", { timeout: 30000 }),
    page.getByRole("button", { name: "Войти", exact: true }).click()
  ]);

  await page.waitForLoadState("networkidle");
  await page.getByRole("heading", { name: "Мои задачи сегодня" }).waitFor({ state: "visible" });

  const statusLink = page.getByRole("link", { name: "Ссылка для клиента" }).first();
  const statusHref = await statusLink.getAttribute("href");
  if (!statusHref) {
    throw new Error("Master dashboard does not expose a client status link.");
  }

  const statusUrl = new URL(statusHref, baseUrl).toString();
  const statusToken = statusUrl.split("/status/")[1]?.split("?")[0];
  if (!statusToken) {
    throw new Error(`Could not extract public status token from ${statusUrl}`);
  }

  const { data: leadRecord, error: leadError } = await supabase
    .from("leads")
    .select("id, public_status_token")
    .eq("public_status_token", statusToken)
    .maybeSingle();

  if (leadError || !leadRecord?.id) {
    throw leadError || new Error("Could not resolve lead by public status token.");
  }

  async function readAttachmentCounts() {
    const { data, error } = await supabase
      .from("attachments")
      .select("id, photo_stage, created_at, is_customer_visible")
      .eq("lead_id", leadRecord.id)
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    return {
      rows: data || [],
      before: (data || []).filter((item) => (item.photo_stage || "after") === "before"),
      after: (data || []).filter((item) => (item.photo_stage || "after") === "after")
    };
  }

  async function readNotices() {
    const errorNotice = page.locator(".notice.notice-error");
    const successNotice = page.locator(".notice.notice-success");
    return {
      errorCount: await errorNotice.count(),
      successCount: await successNotice.count(),
      errorText: (await errorNotice.count()) ? await errorNotice.first().innerText() : "",
      successText: (await successNotice.count()) ? await successNotice.first().innerText() : ""
    };
  }

  const beforeCounts = await readAttachmentCounts();
  const fileInputs = page.locator('input[type="file"]');
  const inputCount = await fileInputs.count();

  if (inputCount < 2) {
    throw new Error(`Expected at least 2 file inputs on master dashboard, got ${inputCount}.`);
  }

  await fileInputs.nth(0).setInputFiles(uploadFilePath);
  const beforeUploadCounts = await waitFor(async () => {
    const counts = await readAttachmentCounts();
    if (counts.before.length > beforeCounts.before.length) {
      return counts;
    }

    const notices = await readNotices();
    if (notices.errorText) {
      throw new Error(`Before photo upload failed: ${notices.errorText}`);
    }

    return null;
  }, 30000);

  await fileInputs.nth(1).setInputFiles(uploadFilePath);
  const afterCounts = await waitFor(async () => {
    const counts = await readAttachmentCounts();
    if (counts.after.length > beforeCounts.after.length) {
      return counts;
    }

    const notices = await readNotices();
    if (notices.errorText) {
      throw new Error(`After photo upload failed: ${notices.errorText}`);
    }

    return null;
  }, 30000);

  await page.goto(statusUrl, { waitUntil: "networkidle" });
  const statusImages = page.locator("img");
  const visibleImageCount = await statusImages.count();
  if (visibleImageCount < 2) {
    throw new Error(`Expected at least 2 visible images on client status page, got ${visibleImageCount}.`);
  }

  const latestBefore = afterCounts.before[0] || null;
  const latestAfter = afterCounts.after[0] || null;

  console.log(
    JSON.stringify(
      {
        leadId: leadRecord.id,
        statusUrl,
        beforeCreatedAt: latestBefore?.created_at || beforeUploadCounts.before[0]?.created_at || null,
        afterCreatedAt: latestAfter?.created_at || null,
        visibleImageCount
      },
      null,
      2
    )
  );
} finally {
  await browser.close();
}
