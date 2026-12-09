import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { createClient } from '@supabase/supabase-js';

const baseUrl = 'https://vivid-kettle-zdyw.here.now';
const supabaseUrl = 'https://knegynsaxsufwfbgqmoq.supabase.co';
const anonKey = 'sb_publishable_NkyDeMuH_WmsJ-9wuvw7fA_Z4UL7fqt';
const ownerCreds = { email: 'owner.northbay.live@detailcrm.app', password: 'NorthBay2026!' };
const masterCreds = { email: 'master.northbay@detailcrm.app', password: 'Master2026!' };
const uploadFilePath = '/Users/mac/Documents/Codex/2026-06-30/files-mentioned-by-the-user-detail/detailing-crm-mvp/public/marketing-hero-car.png';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ownerContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
const masterContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
const wideContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const ownerPage = await ownerContext.newPage();
const masterPage = await masterContext.newPage();
const widePage = await wideContext.newPage();
const ownerConsole = [];
const masterConsole = [];
const wideConsole = [];
for (const [page, store] of [[ownerPage, ownerConsole], [masterPage, masterConsole], [widePage, wideConsole]]) {
  page.on('console', msg => store.push({ type: msg.type(), text: msg.text() }));
  page.on('pageerror', err => store.push({ type: 'pageerror', text: String(err) }));
}

const ownerDb = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
const masterDb = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });

const report = {
  meta: {},
  blocks: {},
  cleanup: {},
  raw: {}
};

async function signInDb(client, creds) {
  const { error } = await client.auth.signInWithPassword(creds);
  if (error) throw error;
}

async function loginMobile(page, creds) {
  await page.goto(`${baseUrl}/mobile`, { waitUntil: 'networkidle' });
  await page.locator('#mobile-email').fill(creds.email);
  await page.locator('#mobile-password').fill(creds.password);
  await Promise.all([
    page.waitForURL(url => url.pathname.startsWith('/mobile/') && url.pathname !== '/mobile', { timeout: 30000 }),
    page.getByRole('button', { name: 'Войти' }).click()
  ]);
  await page.waitForLoadState('networkidle');
}

function hasConsoleProblems(items) {
  return items.filter(item => item.type === 'error' || item.type === 'pageerror');
}

async function getNorthBayLead() {
  const { data, error } = await ownerDb
    .from('leads')
    .select(`id,status,public_status_token,preferred_time,created_at,client_id,company_id,comment,source,clients(id,name,phone,car_make,car_model),services(id,name,base_price),companies(name,slug,contact_phone)`)
    .eq('companies.slug', 'north-bay-detailing-live-888743')
    .eq('clients.name', 'юрий')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function getLeadAttachments(leadId) {
  const { data, error } = await ownerDb
    .from('attachments')
    .select('id,file_type,file_url,storage_object_path,photo_stage,is_customer_visible,created_at')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

function splitAttachments(rows) {
  return {
    before: rows.filter(row => (row.photo_stage || 'after') === 'before'),
    after: rows.filter(row => (row.photo_stage || 'after') === 'after')
  };
}

function consoleSummary(items) {
  return hasConsoleProblems(items).map(item => `${item.type}: ${item.text}`);
}

async function checkLoginBlock() {
  const badPage = await ownerContext.newPage();
  const badConsole = [];
  badPage.on('console', msg => badConsole.push({ type: msg.type(), text: msg.text() }));
  badPage.on('pageerror', err => badConsole.push({ type: 'pageerror', text: String(err) }));
  await badPage.goto(`${baseUrl}/mobile`, { waitUntil: 'networkidle' });
  const fieldsVisible = await badPage.locator('#mobile-email').isVisible() && await badPage.locator('#mobile-password').isVisible();
  await badPage.locator('#mobile-email').fill(ownerCreds.email);
  await badPage.locator('#mobile-password').fill('WrongPassword!');
  await badPage.getByRole('button', { name: 'Войти' }).click();
  await badPage.waitForTimeout(1500);
  const badError = await badPage.locator('.mobile-error').first().textContent().catch(() => '');
  await badPage.close();

  await loginMobile(ownerPage, ownerCreds);
  const ownerUrl = ownerPage.url();
  await loginMobile(masterPage, masterCreds);
  const masterUrl = masterPage.url();

  report.blocks.login = {
    fieldsVisible,
    clientRedirect: ownerUrl,
    masterRedirect: masterUrl,
    badPasswordError: badError?.trim() || null,
    ownerConsoleProblems: consoleSummary(ownerConsole),
    masterConsoleProblems: consoleSummary(masterConsole)
  };
}

async function checkClientBlock(lead) {
  await ownerPage.goto(`${baseUrl}/mobile/client`, { waitUntil: 'networkidle' });
  const greeting = (await ownerPage.locator('.mobile-title').textContent())?.trim() || '';
  const heroTitle = (await ownerPage.locator('.mobile-card-gradient strong').first().textContent())?.trim() || '';
  const heroService = (await ownerPage.locator('.mobile-card-gradient').textContent()) || '';
  const statusBadge = (await ownerPage.locator('.mobile-card-gradient .mobile-badge').textContent())?.trim() || '';
  const progressSegments = await ownerPage.locator('.mobile-progress-step span').evaluateAll(nodes => nodes.map(node => getComputedStyle(node).width));
  const serviceNames = await ownerPage.locator('.mobile-service-card strong').evaluateAll(nodes => nodes.map(n => n.textContent?.trim() || ''));
  const servicePrices = await ownerPage.locator('.mobile-service-card').evaluateAll(nodes => nodes.map(n => n.textContent?.trim() || ''));
  const firstServiceCard = ownerPage.locator('.mobile-service-card').first();
  const chosenServiceName = (await firstServiceCard.locator('strong').textContent())?.trim() || null;
  await firstServiceCard.click();
  await ownerPage.waitForURL(/\/mobile\/booking/, { timeout: 10000 });
  await ownerPage.waitForLoadState('networkidle');
  const selectedService = (await ownerPage.locator('.mobile-choice.active strong').first().textContent().catch(() => ''))?.trim() || null;
  await ownerPage.goto(`${baseUrl}/mobile/client`, { waitUntil: 'networkidle' });
  await ownerPage.locator('a[href="/mobile/client?tab=profile"]').click();
  await ownerPage.waitForURL(/tab=profile/, { timeout: 10000 });
  const profileText = (await ownerPage.locator('.mobile-empty, .mobile-card').first().textContent())?.trim() || '';
  await ownerPage.goto(`${baseUrl}/mobile/client`, { waitUntil: 'networkidle' });

  report.blocks.client = {
    greeting,
    heroTitle,
    heroServiceContainsFallbackCar: heroTitle.includes('Автомобиль клиента'),
    heroServiceContainsFallbackService: heroService.includes('Услуга уточняется'),
    expectedLeadCar: `${lead.clients.car_make} ${lead.clients.car_model}`,
    expectedService: lead.services.name,
    statusBadge,
    progressSegments,
    serviceNames,
    servicePrices,
    clickedServiceName: chosenServiceName,
    selectedServiceAfterClick: selectedService,
    profilePlaceholder: profileText,
    consoleProblems: consoleSummary(ownerConsole)
  };
}

async function checkBookingBlock() {
  const uniqueName = `Audit Mobile ${Date.now()}`;
  const phone = '+37379001122';
  const comment = 'audit-comment-ok';
  await ownerPage.goto(`${baseUrl}/mobile/booking`, { waitUntil: 'networkidle' });
  const serviceStepNames = await ownerPage.locator('.mobile-choice strong').evaluateAll(nodes => nodes.map(n => n.textContent?.trim() || ''));
  const serviceStepPrices = await ownerPage.locator('.mobile-choice').evaluateAll(nodes => nodes.map(n => n.textContent?.trim() || ''));

  const firstName = (await ownerPage.locator('.mobile-choice strong').first().textContent())?.trim() || null;
  await ownerPage.locator('.mobile-choice').first().click();
  await ownerPage.getByRole('button', { name: 'Далее' }).click();
  await ownerPage.locator('#booking-make').fill('AuditCar');
  await ownerPage.locator('#booking-model').fill('Model390');
  await ownerPage.locator('#booking-year').fill('2024');
  await ownerPage.locator('#booking-plate').fill('MD TEST');
  await ownerPage.getByRole('button', { name: 'Далее' }).click();
  await ownerPage.locator('#booking-date').fill('2026-07-08');
  await ownerPage.locator('#booking-time').fill('14:45');
  await ownerPage.locator('button.mobile-topbar-button').click();
  const preservedMake = await ownerPage.locator('#booking-make').inputValue();
  const preservedModel = await ownerPage.locator('#booking-model').inputValue();
  await ownerPage.getByRole('button', { name: 'Далее' }).click();
  await ownerPage.locator('#booking-date').fill('2026-07-08');
  await ownerPage.locator('#booking-time').fill('14:45');
  await ownerPage.getByRole('button', { name: 'Далее' }).click();
  await ownerPage.locator('#booking-name').fill(uniqueName);
  await ownerPage.locator('#booking-phone').fill(phone);
  await ownerPage.locator('#booking-email').fill('audit.mobile@example.com');
  await ownerPage.locator('#booking-comment').fill(comment);
  await ownerPage.getByRole('button', { name: 'Отправить заявку' }).click();
  await ownerPage.waitForTimeout(3500);

  const { data: leadRows, error } = await ownerDb
    .from('leads')
    .select(`id,comment,source,status,created_at,client_id,company_id,clients(id,name,phone,car_make,car_model),services(name)`)
    .eq('clients.name', uniqueName)
    .order('created_at', { ascending: false })
    .limit(1);
  if (error) throw error;
  const createdLead = leadRows?.[0] || null;
  let leadDeleted = false;
  let clientDeleted = false;
  if (createdLead?.id) {
    const leadDelete = await ownerDb.from('leads').delete().eq('id', createdLead.id);
    leadDeleted = !leadDelete.error;
    if (createdLead.client_id) {
      const { data: stillLinked, error: stillLinkedError } = await ownerDb.from('leads').select('id').eq('client_id', createdLead.client_id).limit(1);
      if (!stillLinkedError && (!stillLinked || stillLinked.length === 0)) {
        const clientDelete = await ownerDb.from('clients').delete().eq('id', createdLead.client_id);
        clientDeleted = !clientDelete.error;
      }
    }
  }
  report.cleanup.bookingLeadDeleted = leadDeleted;
  report.cleanup.bookingClientDeleted = clientDeleted;
  report.blocks.booking = {
    serviceStepNames,
    serviceStepPrices,
    firstSelectedService: firstName,
    preservedBackStep: { preservedMake, preservedModel },
    createdLead: createdLead ? {
      id: createdLead.id,
      created_at: createdLead.created_at,
      client_name: createdLead.clients?.name || null,
      phone: createdLead.clients?.phone || null,
      car: [createdLead.clients?.car_make, createdLead.clients?.car_model].filter(Boolean).join(' '),
      service: createdLead.services?.name || null,
      comment: createdLead.comment,
      source: createdLead.source,
      status: createdLead.status
    } : null,
    consoleProblems: consoleSummary(ownerConsole)
  };
}

async function checkStatusBlock(lead) {
  await ownerPage.goto(`${baseUrl}/mobile/status`, { waitUntil: 'networkidle' });
  const heroTitle = (await ownerPage.locator('.mobile-status-hero strong').textContent())?.trim() || '';
  const heroText = (await ownerPage.locator('.mobile-status-hero').textContent())?.trim() || '';
  const timeline = await ownerPage.locator('.mobile-timeline-row').evaluateAll(rows => rows.map(row => ({
    text: row.textContent?.trim() || '',
    classes: row.className
  })));
  const beforeHasImage = await ownerPage.locator('img[alt="Фото до"]').count();
  const afterHasImage = await ownerPage.locator('img[alt="Фото после"]').count();
  const masterCardText = (await ownerPage.locator('.mobile-card').nth(3).textContent().catch(() => ''))?.trim() || '';
  const statusPhone = lead.companies.contact_phone;
  await widePage.goto(`${baseUrl}/status/${lead.public_status_token}`, { waitUntil: 'networkidle' });
  const wideRootText = (await widePage.locator('body').textContent())?.trim() || '';
  report.blocks.status = {
    heroTitle,
    heroText,
    timeline,
    beforeHasImage,
    afterHasImage,
    masterCardText,
    expectedPhone: statusPhone,
    contactButtonEnabled: await ownerPage.getByRole('button', { name: 'Связаться с центром' }).isEnabled(),
    wideUrl: widePage.url(),
    wideContainsDarkShellText: wideRootText.includes('Статус заказа'),
    consoleProblems390: consoleSummary(ownerConsole),
    consoleProblems1440: consoleSummary(wideConsole)
  };
}

async function checkMasterBlock(lead) {
  await masterPage.goto(`${baseUrl}/mobile/master`, { waitUntil: 'networkidle' });
  const title = (await masterPage.locator('.mobile-title').textContent())?.trim() || '';
  const subtitle = (await masterPage.locator('.mobile-subtitle').textContent())?.trim() || '';
  const taskTitle = (await masterPage.locator('.mobile-task-card strong').first().textContent())?.trim() || '';
  const taskText = (await masterPage.locator('.mobile-task-card').first().textContent())?.trim() || '';
  const beforeChooser = masterPage.waitForEvent('filechooser', { timeout: 10000 }).catch(() => null);
  await masterPage.locator('.mobile-photo-card').first().click();
  const beforeChooserEvent = await beforeChooser;
  // if navigation happened instead of chooser, go back to master and continue
  if (!beforeChooserEvent && /\/mobile\/photos/.test(masterPage.url())) {
    await masterPage.goto(`${baseUrl}/mobile/master`, { waitUntil: 'networkidle' });
  }

  const originalLead = await ownerDb.from('leads').select('status').eq('id', lead.id).maybeSingle();
  await masterPage.locator('.mobile-step-button').filter({ hasText: 'В работе' }).first().click();
  await masterPage.waitForTimeout(2000);
  const updatedLead = await ownerDb.from('leads').select('status').eq('id', lead.id).maybeSingle();
  let restoredStatus = false;
  if (originalLead.data?.status && updatedLead.data?.status && updatedLead.data.status !== originalLead.data.status) {
    const restore = await ownerDb.from('leads').update({ status: originalLead.data.status }).eq('id', lead.id);
    restoredStatus = !restore.error;
  }

  let copiedText = null;
  try {
    await masterContext.grantPermissions(['clipboard-read', 'clipboard-write']);
    await masterPage.getByRole('button', { name: 'Ссылка клиенту' }).first().click();
    await masterPage.waitForTimeout(500);
    copiedText = await masterPage.evaluate(() => navigator.clipboard.readText());
  } catch {
    copiedText = null;
  }

  await masterPage.goto(`${baseUrl}/mobile/master?tab=history`, { waitUntil: 'networkidle' });
  const historyText = (await masterPage.locator('body').textContent())?.trim() || '';
  await masterPage.goto(`${baseUrl}/mobile/master?tab=profile`, { waitUntil: 'networkidle' });
  const profileText = (await masterPage.locator('body').textContent())?.trim() || '';

  report.cleanup.masterStatusRestored = restoredStatus;
  report.blocks.master = {
    title,
    subtitle,
    taskTitle,
    taskText,
    photoZoneOpensFileChooserOnDashboard: Boolean(beforeChooserEvent),
    photoZoneNavigatedToPhotosInstead: /\/mobile\/photos/.test(masterPage.url()),
    statusBefore: originalLead.data?.status || null,
    statusAfterClick: updatedLead.data?.status || null,
    copiedText,
    historyPlaceholder: historyText,
    profilePlaceholder: profileText,
    consoleProblems: consoleSummary(masterConsole)
  };
}

async function checkPhotosBlock(lead) {
  const beforeRows = await getLeadAttachments(lead.id);
  const beforeSplit = splitAttachments(beforeRows);

  await masterPage.goto(`${baseUrl}/mobile/photos?car=${lead.id}&stage=before`, { waitUntil: 'networkidle' });
  const heading = (await masterPage.locator('h1').textContent())?.trim() || '';
  const fileInputs = masterPage.locator('input[type="file"]');
  const inputCount = await fileInputs.count();
  await fileInputs.nth(0).setInputFiles(uploadFilePath);
  let newBefore = null;
  for (let i = 0; i < 12; i += 1) {
    await masterPage.waitForTimeout(1000);
    const rows = await getLeadAttachments(lead.id);
    const split = splitAttachments(rows);
    if (split.before.length > beforeSplit.before.length) {
      newBefore = split.before[0];
      break;
    }
  }
  await fileInputs.nth(1).setInputFiles(uploadFilePath);
  let newAfter = null;
  for (let i = 0; i < 12; i += 1) {
    await masterPage.waitForTimeout(1000);
    const rows = await getLeadAttachments(lead.id);
    const split = splitAttachments(rows);
    if (split.after.length > beforeSplit.after.length) {
      newAfter = split.after[0];
      break;
    }
  }
  await masterPage.getByRole('button', { name: /Отправить клиенту/ }).click();
  await masterPage.waitForTimeout(1000);
  await ownerPage.goto(`${baseUrl}/mobile/status`, { waitUntil: 'networkidle' });
  const statusBeforeImages = await ownerPage.locator('img[alt="Фото до"]').count();
  const statusAfterImages = await ownerPage.locator('img[alt="Фото после"]').count();

  const idsToDelete = [newBefore?.id, newAfter?.id].filter(Boolean);
  let deletedUploads = false;
  if (idsToDelete.length) {
    const del = await ownerDb.from('attachments').delete().in('id', idsToDelete);
    deletedUploads = !del.error;
  }
  report.cleanup.photoAttachmentIds = idsToDelete;
  report.cleanup.photoUploadsDeleted = deletedUploads;
  report.blocks.photos = {
    heading,
    inputCount,
    uploadedBefore: newBefore ? { id: newBefore.id, file_type: newBefore.file_type, visible: newBefore.is_customer_visible } : null,
    uploadedAfter: newAfter ? { id: newAfter.id, file_type: newAfter.file_type, visible: newAfter.is_customer_visible } : null,
    statusBeforeImages,
    statusAfterImages,
    afterSendUrl: masterPage.url(),
    consoleProblems: consoleSummary(masterConsole)
  };
}

async function checkGeneralBlock() {
  const screens = ['/mobile/client', '/mobile/status', '/mobile/master', '/mobile/photos'];
  const refreshResults = [];
  for (const route of screens) {
    const page = route.includes('/master') || route.includes('/photos') ? masterPage : ownerPage;
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    await page.reload({ waitUntil: 'networkidle' });
    refreshResults.push({ route, finalUrl: page.url(), title: await page.title() });
  }
  const ownerBody = (await ownerPage.locator('body').textContent()) || '';
  const masterBody = (await masterPage.locator('body').textContent()) || '';
  report.blocks.general = {
    refreshResults,
    ownerHasUndefined: /undefined|null|test-|debug/i.test(ownerBody),
    masterHasUndefined: /undefined|null|test-|debug/i.test(masterBody),
    ownerConsoleProblems: consoleSummary(ownerConsole),
    masterConsoleProblems: consoleSummary(masterConsole),
    wideConsoleProblems: consoleSummary(wideConsole)
  };
}

try {
  await signInDb(ownerDb, ownerCreds);
  await signInDb(masterDb, masterCreds);
  const lead = await getNorthBayLead();
  report.meta.northBayLead = {
    id: lead.id,
    status: lead.status,
    token: lead.public_status_token,
    client: lead.clients,
    service: lead.services,
    company: lead.companies
  };
  report.raw.attachmentsBefore = await getLeadAttachments(lead.id);

  await checkLoginBlock();
  await checkClientBlock(lead);
  await checkStatusBlock(lead);
  await checkMasterBlock(lead);
  await checkPhotosBlock(lead);
  await checkBookingBlock();
  await checkGeneralBlock();

  console.log(JSON.stringify(report, null, 2));
} finally {
  await ownerContext.close().catch(() => {});
  await masterContext.close().catch(() => {});
  await wideContext.close().catch(() => {});
  await browser.close().catch(() => {});
}
