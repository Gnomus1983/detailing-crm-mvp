import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");
const envPath = path.join(projectRoot, ".env");
const appPath = path.join(projectRoot, "src", "App.jsx");
const siteUrl = "https://vivid-kettle-zdyw.here.now";

const staticPages = ["/", "/catalog", "/jobs", "/pricing", "/blog", "/catalog/kishinev", "/catalog/balti", "/catalog/cahul"];
const fallbackCompanySlugs = ["detail-crm-demo", "north-bay-demo", "north-bay-detailing-live"];

function parseEnv(text) {
  return text
    .split(/\r?\n/)
    .filter(Boolean)
    .reduce((accumulator, line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        return accumulator;
      }

      const separatorIndex = trimmed.indexOf("=");
      if (separatorIndex === -1) {
        return accumulator;
      }

      const key = trimmed.slice(0, separatorIndex).trim();
      const value = trimmed.slice(separatorIndex + 1).trim();
      accumulator[key] = value;
      return accumulator;
    }, {});
}

async function loadEnv() {
  try {
    const envText = await readFile(envPath, "utf8");
    return parseEnv(envText);
  } catch {
    return {};
  }
}

async function fetchCompanySlugs() {
  const env = await loadEnv();
  const supabaseUrl = env.VITE_SUPABASE_URL;
  const publishableKey = env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !publishableKey) {
    return fallbackCompanySlugs;
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/companies?select=slug,status&status=eq.active&slug=not.is.null&order=created_at.desc`,
      {
        headers: {
          apikey: publishableKey,
          Authorization: `Bearer ${publishableKey}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Supabase returned ${response.status}`);
    }

    const rows = await response.json();
    const slugs = rows
      .map((item) => String(item.slug || "").trim())
      .filter(Boolean);

    return Array.from(new Set(slugs)).length ? Array.from(new Set(slugs)) : fallbackCompanySlugs;
  } catch (error) {
    console.warn("[seo] Failed to fetch company slugs from Supabase, using fallback sitemap set.", error.message);
    return fallbackCompanySlugs;
  }
}

async function readBlogSlugs() {
  const source = await readFile(appPath, "utf8");
  const blogSection = source.split("const storefrontBlogCards = [")[1]?.split("function getStorefrontBlogPostBySlug")[0] || "";
  const matches = [...blogSection.matchAll(/slug:\s*"([^"]+)"/g)];
  const slugs = matches.map((match) => match[1]).filter(Boolean);
  return Array.from(new Set(slugs));
}

function renderSitemap(urls) {
  const body = urls
    .map(
      (item) => `  <url>
    <loc>${siteUrl}${item.path}</loc>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

async function main() {
  const [companySlugs, blogSlugs] = await Promise.all([fetchCompanySlugs(), readBlogSlugs()]);

  const urls = [
    ...staticPages.map((item) => ({
      path: item,
      changefreq: item === "/" ? "daily" : "weekly",
      priority: item === "/" ? "1.0" : "0.8"
    })),
    ...companySlugs.map((slug) => ({
      path: `/catalog/${encodeURIComponent(slug)}`,
      changefreq: "daily",
      priority: "0.7"
    })),
    ...blogSlugs.map((slug) => ({
      path: `/blog/${encodeURIComponent(slug)}`,
      changefreq: "monthly",
      priority: "0.6"
    }))
  ];

  const uniqueUrls = Array.from(new Map(urls.map((item) => [item.path, item])).values());
  const sitemap = renderSitemap(uniqueUrls);
  const robots = `User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /platform
Disallow: /creator
Disallow: /api
Sitemap: ${siteUrl}/sitemap.xml
`;

  await writeFile(path.join(publicDir, "sitemap.xml"), sitemap, "utf8");
  await writeFile(path.join(publicDir, "robots.txt"), robots, "utf8");
}

main().catch((error) => {
  console.error("[seo] Failed to generate sitemap/robots.", error);
  process.exitCode = 1;
});
