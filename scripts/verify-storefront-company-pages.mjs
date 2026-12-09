import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173";

async function collectCatalogCards(page) {
  await page.goto(`${baseUrl}/catalog`, { waitUntil: "networkidle" });

  return page.locator(".sf-center-card").evaluateAll((nodes) =>
    nodes.map((node) => ({
      href: node.getAttribute("href") || "",
      title: node.querySelector(".sf-center-card-title-row strong")?.textContent?.trim() || "",
      meta: node.querySelector(".sf-center-card-meta")?.textContent?.trim() || ""
    }))
  );
}

async function collectDetailSnapshot(browser, href, cardTitle) {
  const page = await browser.newPage();
  const errors = [];
  const failedResponses = [];

  page.on("pageerror", (error) => errors.push(`pageerror:${error.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push(`console:${msg.text()}`);
    }
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      failedResponses.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto(`${baseUrl}${href}`, { waitUntil: "networkidle" });

  const snapshot = await page.evaluate(() => {
    const breadcrumbs = Array.from(document.querySelectorAll(".sf-breadcrumbs a, .sf-breadcrumbs span"))
      .map((node) => node.textContent?.trim() || "")
      .filter(Boolean);

    const ctaNodes = Array.from(document.querySelectorAll("a, button"));
    const hasBookingCta = ctaNodes.some((node) => /запис|book|program/i.test(node.textContent || ""));

    return {
      title: document.querySelector(".sf-center-hero-copy h1")?.textContent?.trim() || "",
      breadcrumbs,
      serviceCount: document.querySelectorAll(".sf-center-service-item").length,
      galleryCount: document.querySelectorAll(".sf-center-gallery-card").length,
      hasContacts: Boolean(document.querySelector(".sf-center-contact-list")),
      hasBookingCta,
      hasReviews: Boolean(document.querySelector(".sf-center-review-card, .sf-empty-state")),
      locationText:
        document.querySelector(".sf-center-meta-pills")?.textContent?.trim() ||
        document.querySelector(".sf-center-hero-copy p")?.textContent?.trim() ||
        "",
      bodyPreview: (document.body.textContent || "").replace(/\s+/g, " ").trim().slice(0, 240)
    };
  });

  await page.close();

  return {
    href,
    cardTitle,
    ...snapshot,
    errors,
    failedResponses
  };
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const catalogPage = await browser.newPage();
  const catalogErrors = [];

  catalogPage.on("pageerror", (error) => catalogErrors.push(`pageerror:${error.message}`));
  catalogPage.on("console", (msg) => {
    if (msg.type() === "error") {
      catalogErrors.push(`console:${msg.text()}`);
    }
  });

  const cards = await collectCatalogCards(catalogPage);
  const detailSnapshots = [];

  for (const card of cards) {
    detailSnapshots.push(await collectDetailSnapshot(browser, card.href, card.title));
  }

  await catalogPage.close();
  await browser.close();

  console.log(
    JSON.stringify(
      {
        baseUrl,
        catalogCount: cards.length,
        catalogErrors,
        cards,
        detailSnapshots
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
