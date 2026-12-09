import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MobileBottomNav from "./MobileBottomNav";
import {
  formatCurrency,
  formatFullDate,
  getInitials,
  getLeadCarTitle,
  getLeadClientName,
  getLeadStageOrder,
  getServiceLabel,
  getStatusLabel,
  getStatusTone,
  getTimelineSteps
} from "./mobileUtils";

function getMasterName(master) {
  return master?.full_name || master?.email || "Мастер";
}

function getAssignedMaster(lead, masters) {
  return masters.find((master) => master.id === lead?.assigned_to) || null;
}

function StaffAssignSheet({ lead, masters, leads, saving, onAssign, onClose }) {
  const loadByMasterId = useMemo(() => {
    const map = new Map();
    leads.forEach((item) => {
      if (!item.assigned_to || ["done", "paid", "delivered", "lost"].includes(item.status)) {
        return;
      }
      map.set(item.assigned_to, (map.get(item.assigned_to) || 0) + 1);
    });
    return map;
  }, [leads]);

  return (
    <div className="mobile-sheet-backdrop" role="presentation" onClick={onClose}>
      <section className="mobile-sheet" role="dialog" aria-modal="true" aria-label="Назначить мастера" onClick={(event) => event.stopPropagation()}>
        <div className="mobile-sheet-handle" />
        <div className="mobile-sheet-head">
          <div>
            <strong>Назначить мастера</strong>
            <span>{getLeadCarTitle(lead)}</span>
          </div>
          <button type="button" className="mobile-topbar-button" onClick={onClose} aria-label="Закрыть">
            ×
          </button>
        </div>

        <div className="mobile-grid">
          <button
            type="button"
            className={`mobile-master-option${!lead.assigned_to ? " active" : ""}`}
            disabled={saving}
            onClick={() => onAssign(null)}
          >
            <span className="mobile-avatar">—</span>
            <div>
              <strong>Не назначен</strong>
              <span>Оставить заявку без мастера</span>
            </div>
          </button>

          {masters.map((master) => (
            <button
              key={master.id}
              type="button"
              className={`mobile-master-option${lead.assigned_to === master.id ? " active" : ""}`}
              disabled={saving}
              onClick={() => onAssign(master.id)}
            >
              <span className="mobile-avatar">{getInitials(getMasterName(master))}</span>
              <div>
                <strong>{getMasterName(master)}</strong>
                <span>{loadByMasterId.get(master.id) || 0} активных заявок</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function StaffLeadDetail({ lead, leads, masters, onAssignMaster, assigningId, error }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const assignedMaster = getAssignedMaster(lead, masters);
  const timeline = getTimelineSteps(lead, []);
  const stage = getLeadStageOrder(lead?.status);

  if (!lead) {
    return (
      <div className="mobile-shell">
        <main className="mobile-screen mobile-screen-tight">
          <header className="mobile-header mobile-header-compact">
            <Link className="mobile-topbar-button" to="/mobile/staff" aria-label="Назад">
              ←
            </Link>
            <div>
              <h1 className="mobile-page-title">Заявка не найдена</h1>
              <div className="mobile-subtitle">Вернитесь к списку заявок</div>
            </div>
          </header>
          <Link className="mobile-button" to="/mobile/staff/leads">
            Открыть заявки
          </Link>
        </main>
        <MobileBottomNav variant="staff" />
      </div>
    );
  }

  async function handleAssign(masterId) {
    const ok = await onAssignMaster(lead, masterId);
    if (ok) {
      setSheetOpen(false);
    }
  }

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header mobile-header-compact">
          <Link className="mobile-topbar-button" to="/mobile/staff" aria-label="Назад">
            ←
          </Link>
          <div>
            <h1 className="mobile-page-title">{getLeadCarTitle(lead)}</h1>
            <div className="mobile-subtitle">{getLeadClientName(lead)}</div>
          </div>
        </header>

        {error ? <div className="mobile-error">{error}</div> : null}

        <section className="mobile-card mobile-card-gradient" style={{ marginBottom: 18 }}>
          <p className="mobile-section-label" style={{ marginBottom: 10 }}>
            Карточка заявки
          </p>
          <strong style={{ display: "block", fontSize: 28, lineHeight: 1.05 }}>{getLeadCarTitle(lead)}</strong>
          <div className="mobile-muted" style={{ marginTop: 8 }}>
            {getServiceLabel(lead)} · {formatFullDate(lead.preferred_date || lead.created_at)}
          </div>
          <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className={`mobile-badge mobile-badge-${getStatusTone(lead.status)}`}>{getStatusLabel(lead.status)}</span>
            <span className="mobile-badge mobile-badge-info">{assignedMaster ? getMasterName(assignedMaster) : "Мастер не назначен"}</span>
          </div>
        </section>

        <section className="mobile-card" style={{ marginBottom: 18 }}>
          <div className="mobile-timeline">
            {timeline.map((step, index) => (
              <div key={step.key} className={`mobile-timeline-row${step.done ? " done" : ""}${step.active ? " active" : ""}`}>
                <div className="mobile-timeline-marker">
                  <span className="mobile-timeline-mark">{step.done ? "✓" : step.active ? "•" : index + 1}</span>
                  {index < timeline.length - 1 ? <span className="mobile-timeline-line" /> : null}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>{step.label}</div>
                  <small className="mobile-muted">{step.caption}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mobile-card mobile-info-list" style={{ marginBottom: 18 }}>
          <div className="mobile-info-row">
            <span>Клиент</span>
            <strong>{getLeadClientName(lead)}</strong>
          </div>
          <div className="mobile-info-row">
            <span>Услуга</span>
            <strong>{getServiceLabel(lead)}</strong>
          </div>
          <div className="mobile-info-row">
            <span>Время</span>
            <strong>{lead.preferred_time || "Не указано"}</strong>
          </div>
          <div className="mobile-info-row">
            <span>Сумма</span>
            <strong>{formatCurrency(lead.estimated_price || lead.services?.base_price || 0)}</strong>
          </div>
          <div className="mobile-info-row">
            <span>Этап</span>
            <strong>{stage + 1} / 5</strong>
          </div>
        </section>

        <button type="button" className="mobile-button" onClick={() => setSheetOpen(true)}>
          Назначить мастера
        </button>
      </main>
      <MobileBottomNav variant="staff" />

      {sheetOpen ? (
        <StaffAssignSheet
          lead={lead}
          leads={leads}
          masters={masters}
          saving={assigningId === lead.id}
          onAssign={handleAssign}
          onClose={() => setSheetOpen(false)}
        />
      ) : null}
    </div>
  );
}
