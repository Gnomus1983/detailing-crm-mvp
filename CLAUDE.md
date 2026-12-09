# Detail CRM — CRM и витрина для детейлинга (живой SaaS)

Карточка: `~/claude-kb/projects/detail-crm.md`.
**Текущее состояние — в `CODEX_PACKAGE/ACTIVE_STAGE_CHECKPOINT.md`, затем `NEXT_TASKS.md`.**
Сайт: https://vivid-kettle-zdyw.here.now/ (here.now). Платящий клиент — North Bay Detailing Live.

## Запуск
- `npm run dev`; `npm run build`
- Проверки: `npm run platform:qa:strict`, `npm run public:flow`, `npm run test:smoke`

## Нельзя без прямого указания
- `platform:paid-close`, `platform:bootstrap-company`, `platform:real-onboarding`, файлы `tmp_*.sql` — они меняют **живые данные**.
- Миграции, RLS и правки данных в Supabase.
- Сбрасывать незакоммиченные изменения (их 51 на 2026-10-07).
- Публикацию — только после локального просмотра.

Это рабочая копия. Старая — `…/2026-06-11/6-1-crm-text-2-figma/detailing-crm-mvp`, не использовать.
