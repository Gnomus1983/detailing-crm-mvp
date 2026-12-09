import { MOBILE_SERVICE_FALLBACKS } from "./mobileData";

const statusLabels = {
  new: "Новая",
  accepted: "Принято",
  contacted: "Принято",
  quoted: "Согласование",
  scheduled: "Запланировано",
  in_progress: "В работе",
  waiting_client: "Ждём клиента",
  waiting_payment: "Ждём оплату",
  done: "Готово",
  paid: "Оплачено",
  delivered: "Выдана",
  lost: "Отменено"
};

const serviceNameLabels = {
  "Spalare exterioara": {
    ru: "Мойка кузова",
    ro: "Spălare exterioară"
  },
  "Curatare salon": {
    ru: "Химчистка салона",
    ro: "Curățare salon"
  },
  "Spalare detaliata": {
    ru: "Детальная мойка",
    ro: "Spălare detaliată"
  },
  "Detailing interior": {
    ru: "Детейлинг салона",
    ro: "Detailing interior"
  },
  "Polizare completa": {
    ru: "Полировка кузова",
    ro: "Polizare completă"
  },
  "Detailing complet": {
    ru: "Полный детейлинг",
    ro: "Detailing complet"
  },
  Ceramica: {
    ru: "Керамическое покрытие",
    ro: "Ceramică"
  },
  "Polizare + Ceramica": {
    ru: "Полировка + керамика",
    ro: "Polizare + ceramică"
  },
  "Consultatie coating ceramic": {
    ru: "Консультация по керамике",
    ro: "Consultație coating ceramic"
  }
};

function getMobileLanguage() {
  if (typeof window === "undefined") {
    return "ru";
  }

  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  const storedLanguage = window.localStorage?.getItem("i18nextLng");
  const pageLanguage = document.documentElement.lang;
  const language = queryLanguage || storedLanguage || pageLanguage || "ru";

  return String(language).toLowerCase().startsWith("ro") ? "ro" : "ru";
}

export function getMobileRole(profileRole, membershipRole) {
  return getMobileRoleInfo(profileRole, membershipRole).role;
}

export function getMobileRoleInfo(profileRole, membershipRole) {
  if (membershipRole === "detailer" || profileRole === "detailer" || profileRole === "master") {
    return { role: "master", isOwner: false };
  }

  if (membershipRole === "owner" || profileRole === "owner") {
    return { role: "staff", isOwner: true };
  }

  if (membershipRole === "manager" || profileRole === "manager") {
    return { role: "staff", isOwner: false };
  }

  return { role: "client", isOwner: false };
}

export function formatCurrency(value) {
  if (value == null || value === "") {
    return "По запросу";
  }

  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return "По запросу";
  }

  const language = getMobileLanguage();
  const locale = language === "ro" ? "ro-MD" : "ru-RU";
  const suffix = language === "ro" ? "lei" : "лей";

  return `${new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0
  }).format(amount)} ${suffix}`;
}

export function formatFullDate(value) {
  if (!value) {
    return "Сегодня";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Сегодня";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(date);
}

export function formatShortDate(value) {
  if (!value) {
    return "Не указано";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Не указано";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short"
  }).format(date);
}

export function formatTime(value) {
  if (!value) {
    return "Время уточняется";
  }

  return value;
}

export function formatCarsCount(count) {
  const value = Math.abs(Number(count) || 0);
  const mod10 = value % 10;
  const mod100 = value % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${value} машина`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${value} машины`;
  }

  return `${value} машин`;
}

export function getDisplayName(profile, session) {
  if (profile?.full_name?.trim()) {
    return profile.full_name.trim();
  }

  const email = session?.user?.email || "";
  return email.split("@")[0] || "Клиент";
}

export function getInitials(value) {
  const parts = String(value || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  return initials || "DC";
}

export function getStatusLabel(status) {
  return statusLabels[status] || "В работе";
}

export function getStatusTone(status) {
  if (["done", "paid", "delivered"].includes(status)) {
    return "success";
  }
  if (status === "lost") {
    return "muted";
  }
  if (status === "accepted" || status === "new" || status === "scheduled") {
    return "warning";
  }

  return "info";
}

export function getLeadStageOrder(status) {
  if (["new", "accepted", "contacted"].includes(status)) {
    return 0;
  }
  if (["quoted", "scheduled"].includes(status)) {
    return 1;
  }
  if (["in_progress", "waiting_client", "waiting_payment"].includes(status)) {
    return 2;
  }
  if (["done", "paid"].includes(status)) {
    return 3;
  }
  if (status === "delivered") {
    return 4;
  }

  return 2;
}

export function getTimelineSteps(lead, attachments = []) {
  const stage = getLeadStageOrder(lead?.status);
  const hasAfter = attachments.some((item) => (item.photo_stage || "after") === "after");
  const acceptedDone = stage >= 0;
  const inProgressDone = stage >= 2;
  const photosDone = inProgressDone && hasAfter;
  const deliveredDone = photosDone && stage >= 4;
  return [
    {
      key: "accepted",
      label: "Принято",
      caption: lead?.created_at ? `${formatShortDate(lead.created_at)} · ${lead.preferred_time || "в работе"}` : "Заявка сохранена",
      done: acceptedDone,
      active: stage === 0
    },
    {
      key: "in_progress",
      label: "В работе",
      caption: stage >= 2 ? "Мастер уже работает с автомобилем" : "Ожидает начала работ",
      done: inProgressDone,
      active: stage === 2
    },
    {
      key: "photos",
      label: "Фото готовы",
      caption: hasAfter ? "После-кадры уже загружены" : "Ожидаем фото после работ",
      done: photosDone,
      active: inProgressDone && !photosDone
    },
    {
      key: "delivered",
      label: "Выдача",
      caption: stage >= 4 ? "Автомобиль уже выдан" : "Финальный этап",
      done: deliveredDone,
      active: photosDone && !deliveredDone
    }
  ];
}

export function splitAttachments(attachments = []) {
  return {
    before: attachments.filter((item) => (item.photo_stage || "after") === "before"),
    after: attachments.filter((item) => (item.photo_stage || "after") === "after")
  };
}

export function getLeadCarTitle(lead) {
  const make = lead?.clients?.car_make?.trim() || "";
  const model = lead?.clients?.car_model?.trim() || "";
  const car = [make, model].filter(Boolean).join(" ").trim();
  return car || "Автомобиль клиента";
}

export function getLeadClientName(lead) {
  return lead?.clients?.name?.trim() || "Клиент";
}

export function getServiceLabel(lead) {
  return formatServiceName(lead?.services?.name) || "Услуга уточняется";
}

export function getCompanyTitle(company) {
  return company?.name?.trim() || "Detail CRM";
}

export function getBookingServices(services = []) {
  const activeServices = services
    .filter((service) => service?.is_active !== false)
    .map((service) => ({
      id: service.id,
      name: formatServiceName(service.name),
      price: service.base_price,
      duration: service.duration_minutes ? `${service.duration_minutes} мин` : "Время уточняется",
      description: "Услуга доступна для онлайн-записи"
    }));

  return activeServices.length ? activeServices : MOBILE_SERVICE_FALLBACKS;
}

export function formatServiceName(value, language = getMobileLanguage()) {
  const name = String(value || "").trim();
  const label = serviceNameLabels[name];

  if (!label) {
    return name || (language === "ro" ? "Serviciu" : "Услуга");
  }

  return label[language] || label.ru || name;
}

export function buildStatusUrl(token) {
  if (!token || typeof window === "undefined") {
    return "";
  }

  return `${window.location.origin}/status/${token}`;
}
