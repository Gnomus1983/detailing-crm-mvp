import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distRoot = path.join(projectRoot, "dist");
const siteUrl = "https://vivid-kettle-zdyw.here.now";
const defaultOgImage = `${siteUrl}/og-home.jpg`;

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function absoluteUrl(routePath) {
  if (!routePath || routePath === "/") return siteUrl;
  return `${siteUrl}${routePath}`;
}

function buildHeadMarkup({ title, description, keywords = "", canonicalPath = "/", image = defaultOgImage, type = "website", schema = null }) {
  const canonicalUrl = absoluteUrl(canonicalPath);
  const schemaList = Array.isArray(schema) ? schema : schema ? [schema] : [];

  const schemaMarkup = schemaList
    .map(
      (item, index) =>
        `<script type="application/ld+json" data-prerender-schema="${index}">${JSON.stringify(item)}</script>`
    )
    .join("");

  return `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="keywords" content="${escapeHtml(keywords)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta property="og:type" content="${escapeHtml(type)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:site_name" content="DetailCRM" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <link rel="alternate" hreflang="ru" href="${escapeHtml(canonicalUrl)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" />
    ${schemaMarkup}
  `.trim();
}

function withInjectedHead(html, pageMeta) {
  const headMarkup = buildHeadMarkup(pageMeta);

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta name="description"[^>]*>/i, "")
    .replace(/<meta name="keywords"[^>]*>/i, "")
    .replace(/<meta property="og:title"[^>]*>/i, "")
    .replace(/<meta property="og:description"[^>]*>/i, "")
    .replace(/<meta property="og:image"[^>]*>/i, "")
    .replace(/<meta property="og:type"[^>]*>/i, "")
    .replace(/<meta property="og:url"[^>]*>/i, "")
    .replace(/<meta property="og:site_name"[^>]*>/i, "")
    .replace(/<meta name="twitter:card"[^>]*>/i, "")
    .replace(/<meta name="twitter:title"[^>]*>/i, "")
    .replace(/<meta name="twitter:description"[^>]*>/i, "")
    .replace(/<meta name="twitter:image"[^>]*>/i, "")
    .replace(/<link rel="canonical"[^>]*>/i, "")
    .replace(/<link rel="alternate" hreflang="ru"[^>]*>/i, "")
    .replace(/<link rel="alternate" hreflang="x-default"[^>]*>/i, "")
    .replace(/<script type="application\/ld\+json" data-prerender-schema="[^"]*">[\s\S]*?<\/script>/gi, "")
    .replace("</head>", `  ${headMarkup}\n  </head>`);
}

function getStorefrontBlogBody(post) {
  if (!post) return [];

  return [
    `${post.excerpt} В этом материале DetailCRM показывает, как владельцу центра убрать ручной хаос и перевести поток клиентов в прозрачную систему действий.`,
    `Мы разбираем это как практический сценарий для автомойки, детейлинга или автосервиса в Молдове: от первой заявки до повторного визита, без лишних звонков и потерянных сообщений.`,
    `Если вы строите центр с онлайн-записью, CRM и клиентскими статусами, этот разбор поможет быстрее внедрить рабочий процесс и увидеть, где именно растёт выручка.`
  ];
}

function parseBlogPosts() {
  return [
    {
      category: "Продажи",
      title: "Как детейлинг-центру поднять средний чек без лишних скидок",
      excerpt: "Разбираем по шагам: убрали потерянные заявки, перевели уведомления в Telegram и начали показывать клиентам фото до/после.",
      author: "Андрей М.",
      authorName: "Андрей Мунтяну",
      readTime: "7 мин",
      dateLabel: "24 июня 2026",
      slug: "kak-deteiling-centru-podnyat-sredniy-chek",
      publishedAt: "2026-06-24"
    },
    {
      category: "Кейсы",
      title: "5 ошибок при приёме заявок в автомойке",
      excerpt: "Из-за чего теряются клиенты ещё до записи и как закрыть эти дыры за один день.",
      author: "Игорь В.",
      authorName: "Игорь В.",
      readTime: "5 мин",
      dateLabel: "20 июня 2026",
      slug: "5-oshibok-pri-prieme-zayavok-v-avtomoyke",
      publishedAt: "2026-06-20"
    },
    {
      category: "Управление",
      title: "Telegram-уведомления: почему клиенты возвращаются",
      excerpt: "Автоматические статусы поднимают повторные визиты и разгружают менеджера.",
      author: "Андрей М.",
      authorName: "Андрей М.",
      readTime: "6 мин",
      dateLabel: "18 июня 2026",
      slug: "telegram-uvedomleniya-pochemu-klienty-vozvrashchayutsya",
      publishedAt: "2026-06-18"
    },
    {
      category: "Продажи",
      title: "Керамика против полировки: что продавать дороже",
      excerpt: "Как объяснить клиенту ценность защитных покрытий и поднять средний чек.",
      author: "Дмитрий С.",
      authorName: "Дмитрий С.",
      readTime: "8 мин",
      dateLabel: "15 июня 2026",
      slug: "keramika-protiv-polirovki-chto-prodavat-dorozhe",
      publishedAt: "2026-06-15"
    },
    {
      category: "Управление",
      title: "Как настроить роли в команде автосервиса",
      excerpt: "Кто должен видеть заявки, статусы, оплату и историю работ внутри центра.",
      author: "Елена К.",
      authorName: "Елена К.",
      readTime: "5 мин",
      dateLabel: "12 июня 2026",
      slug: "kak-nastroit-roli-v-komande-avtoservisa",
      publishedAt: "2026-06-12"
    },
    {
      category: "Кейсы",
      title: "Почему автомойке выгодно вести онлайн-каталог с живыми карточками",
      excerpt: "Каталог превращает случайный трафик в записи и помогает партнёрам получать поток без лишних звонков.",
      author: "Мария Д.",
      authorName: "Мария Д.",
      readTime: "4 мин",
      dateLabel: "10 июня 2026",
      slug: "pochemu-avtomoyke-vygodno-vesti-onlayn-katalog",
      publishedAt: "2026-06-10"
    },
    {
      category: "Продажи",
      title: "Фото до/после как инструмент продаж в детейлинге",
      excerpt: "Почему клиент платит больше когда видит результат до начала работы.",
      author: "Андрей М.",
      authorName: "Андрей М.",
      readTime: "6 мин",
      dateLabel: "8 июня 2026",
      slug: "foto-do-posle-kak-instrument-prodazh-v-deteilinge",
      publishedAt: "2026-06-08"
    },
    {
      category: "Кейсы",
      title: "Интервью с владельцем автоцентра: что реально спасает смену в сезон",
      excerpt: "Поговорили о загрузке мастеров, кассе, статусе машины и что владельцы хотят видеть каждый день.",
      author: "Редакция DetailCRM",
      authorName: "Редакция DetailCRM",
      readTime: "9 мин",
      dateLabel: "5 июня 2026",
      slug: "intervyu-s-vladelcem-avtocentra-chto-spasaet-smenu-v-sezon",
      publishedAt: "2026-06-05"
    },
    {
      category: "Управление",
      title: "Шиномонтаж + CRM: сезонный поток без хаоса",
      excerpt: "Как не потерять клиентов в пиковый сезон и выстроить очередь без блокнота.",
      author: "Игорь В.",
      authorName: "Игорь В.",
      readTime: "5 мин",
      dateLabel: "1 июня 2026",
      slug: "shinomontazh-plus-crm-sezonnyy-potok-bez-haosa",
      publishedAt: "2026-06-01"
    }
  ];
}

function buildStaticPages(blogPosts) {
  const homeSchema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "DetailCRM",
      url: siteUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/catalog?search={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    }
  ];

  const catalogItemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Каталог автосервисов Молдовы",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: 8
  };

  const cityPages = [
    {
      path: "/catalog/kishinev",
      title: "Детейлинг Кишинёв — автомойки и автосервисы | DetailCRM",
      description: "Найдите детейлинг, автомойку, шиномонтаж или автосервис в Кишинёве. Онлайн-запись, цены и живые карточки центров в одном каталоге."
    },
    {
      path: "/catalog/balti",
      title: "Автомойка Бэлць — каталог центров | DetailCRM",
      description: "Подберите автомойку, детейлинг-центр или автосервис в Бэлць. Смотрите карточки центров, услуги и записывайтесь онлайн."
    },
    {
      path: "/catalog/cahul",
      title: "Автосервис Кагул — каталог центров | DetailCRM",
      description: "Найдите автосервис, автомойку или детейлинг-центр в Кагуле. Услуги, контакты и онлайн-запись через DetailCRM."
    }
  ];

  const companyPages = [
    {
      path: "/catalog/cleanline",
      title: "CleanLine — Кишинёв | DetailCRM",
      description: "Запишитесь в CleanLine в Кишинёве. Детейлинг, полировка и керамика с онлайн-записью, статусом машины и понятной выдачей."
    },
    {
      path: "/catalog/detail-brothers",
      title: "Detail Brothers — Ботаника, Кишинёв | DetailCRM",
      description: "Detail Brothers в Кишинёве, район Ботаника. Детейлинг, химчистка и защитные услуги с онлайн-записью через DetailCRM."
    },
    {
      path: "/catalog/fast-lane-wash",
      title: "Fast Lane Wash — Кагул | DetailCRM",
      description: "Fast Lane Wash в Кагуле. Онлайн-запись на автомойку, быстрые услуги и понятное подтверждение через DetailCRM."
    },
    {
      path: "/catalog/garage-24",
      title: "Garage 24 — Рышкановка, Кишинёв | DetailCRM",
      description: "Garage 24 на Рышкановке, Кишинёв. Диагностика и шиномонтаж с онлайн-записью и живой карточкой центра."
    },
    {
      path: "/catalog/aqua-pro",
      title: "Aqua Pro — Тирасполь | DetailCRM",
      description: "Aqua Pro в Тирасполе. Автомойка с онлайн-записью, быстрым подтверждением и живой карточкой услуг."
    },
    {
      path: "/catalog/studio-glanz",
      title: "Studio Glanz — Буюканы, Кишинёв | DetailCRM",
      description: "Studio Glanz в Кишинёве, Буюканы. Оклейка, тонировка и детейлинг с онлайн-записью через DetailCRM."
    },
    {
      path: "/catalog/boxberg",
      title: "Boxberg — Кагул | DetailCRM",
      description: "Boxberg в Кагуле. Шиномонтаж и базовый автосервис с онлайн-записью и живой карточкой услуг."
    },
    {
      path: "/catalog/shine-lab",
      title: "Shine Lab — Унгены | DetailCRM",
      description: "Shine Lab в Унгенах. Керамика, полировка и защитные пакеты с онлайн-записью через DetailCRM."
    },
    {
      path: "/catalog/north-bay-detailing-live-888743",
      title: "North Bay Detailing Live — Кишинёв | DetailCRM",
      description: "North Bay Detailing Live в Кишинёве. Детейлинг, керамика и работы по салону с онлайн-записью и статусом машины."
    }
  ];

  return [
    {
      path: "/",
      title: "Detail CRM — Каталог автомоек, детейлинга и автосервисов Молдовы",
      description: "Найдите лучший детейлинг-центр, автомойку или автосервис в Кишинёве и Молдове. Онлайн-запись, статус машины, фото до/после.",
      keywords: "детейлинг Кишинёв, автомойка Молдова, автосервис запись онлайн, CRM детейлинг",
      schema: homeSchema
    },
    {
      path: "/catalog",
      title: "Каталог автомоек и детейлинг-центров Молдовы — DetailCRM",
      description: "Проверенные автомойки, детейлинг-центры и автосервисы Молдовы. Смотрите услуги, города и записывайтесь онлайн без лишних звонков.",
      schema: catalogItemList
    },
    ...companyPages,
    ...cityPages,
    {
      path: "/jobs",
      title: "Вакансии детейлинг-центров и автомоек Молдовы | DetailCRM",
      description: "Вакансии для мастеров детейлинга, автомойки, шиномонтажа, химчистки и администраторов автосервисов в Молдове.",
      keywords: "вакансии детейлинг Кишинёв, работа автомойка Молдова, мастер детейлинга вакансия"
    },
    {
      path: "/pricing",
      title: "Тарифы DetailCRM — CRM для автосервисов от €0 в месяц",
      description: "Начните бесплатно. CRM для детейлинг-центров, автомоек и автосервисов Молдовы. Онлайн-запись, Telegram, аналитика."
    },
    {
      path: "/blog",
      title: "Блог DetailCRM — Советы для владельцев автосервисов и детейлинг-центров",
      description: "Статьи о CRM, управлении центром, продажах и автоматизации для автосервисов и детейлинг-студий Молдовы."
    },
    ...blogPosts.map((post) => ({
      path: `/blog/${post.slug}`,
      title: `${post.title} | DetailCRM`,
      description: post.excerpt,
      type: "article",
      schema: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        author: {
          "@type": "Person",
          name: post.authorName
        },
        datePublished: post.publishedAt,
        description: post.excerpt,
        image: defaultOgImage,
        articleBody: getStorefrontBlogBody(post).join(" "),
        mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`)
      }
    }))
  ];
}

async function writeRouteHtml(routePath, html) {
  const cleanPath = routePath === "/" ? "" : routePath.replace(/^\/+/, "");
  const targetDir = path.join(distRoot, cleanPath);
  await mkdir(targetDir, { recursive: true });
  await writeFile(path.join(targetDir, "index.html"), html, "utf8");
}

async function main() {
  const baseHtml = await readFile(path.join(distRoot, "index.html"), "utf8");
  const blogPosts = parseBlogPosts();
  const staticPages = buildStaticPages(blogPosts);

  for (const page of staticPages) {
    const pageHtml = withInjectedHead(baseHtml, {
      ...page,
      canonicalPath: page.canonicalPath || page.path
    });
    await writeRouteHtml(page.path, pageHtml);
  }
}

main().catch((error) => {
  console.error("[prerender-public-seo] Failed to generate static SEO pages.", error);
  process.exitCode = 1;
});
