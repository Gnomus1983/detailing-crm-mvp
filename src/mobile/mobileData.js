export const MOBILE_SERVICE_FALLBACKS = [
  {
    id: "detailing",
    name: "Детейлинг",
    price: 180,
    duration: "4-6 ч",
    description: "Полный уход за кузовом и салоном"
  },
  {
    id: "polish",
    name: "Полировка",
    price: 140,
    duration: "3-4 ч",
    description: "Убираем мелкие дефекты и возвращаем блеск"
  },
  {
    id: "ceramic",
    name: "Керамика",
    price: 260,
    duration: "1 день",
    description: "Защитное покрытие с глубоким глянцем"
  },
  {
    id: "premium-wash",
    name: "Мойка premium",
    price: 45,
    duration: "1 ч",
    description: "Бережная премиальная мойка"
  }
];

export const MOBILE_CLIENT_NAV = [
  { key: "home", label: "Главная", href: "/mobile/client" },
  { key: "booking", label: "Запись", href: "/mobile/booking" },
  { key: "status", label: "Статус", href: "/mobile/status" },
  { key: "profile", label: "Профиль", href: "/mobile/client?tab=profile" }
];

export const MOBILE_MASTER_NAV = [
  { key: "tasks", label: "Задачи", href: "/mobile/master" },
  { key: "photos", label: "Фото", href: "/mobile/photos" },
  { key: "history", label: "История", href: "/mobile/master?tab=history" },
  { key: "profile", label: "Профиль", href: "/mobile/master?tab=profile" }
];

export const MOBILE_STAFF_NAV = [
  { key: "home", label: "Главная", href: "/mobile/staff" },
  { key: "leads", label: "Заявки", href: "/mobile/staff/leads" },
  { key: "masters", label: "Мастера", href: "/mobile/staff/masters" },
  { key: "profile", label: "Профиль", href: "/mobile/staff?tab=profile" }
];

export const MOBILE_MASTER_STEPS = [
  { key: "accepted", label: "Принял", nextStatus: "accepted" },
  { key: "in_progress", label: "В работе", nextStatus: "in_progress" },
  { key: "done", label: "Готово", nextStatus: "done" }
];
