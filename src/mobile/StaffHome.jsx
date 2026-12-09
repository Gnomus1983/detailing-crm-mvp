import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import MobileBottomNav from "./MobileBottomNav";
import {
  formatCurrency,
  formatFullDate,
  getCompanyTitle,
  getInitials,
  getLeadCarTitle,
  getLeadClientName,
  getServiceLabel,
  getStatusLabel,
  getStatusTone
} from "./mobileUtils";

function isToday(value) {
  if (!value) {
    return false;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const today = new Date();
  return date.toDateString() === today.toDateString();
}

function getLeadAmount(lead) {
  const value = lead?.estimated_price ?? lead?.services?.base_price ?? 0;
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : 0;
}

function getMasterName(lead, masters) {
  const assigned = masters.find((master) => master.id === lead.assigned_to);
  return assigned?.full_name || assigned?.email || "Не назначен";
}

function StaffKpiGrid({ leads, isOwner }) {
  const stats = useMemo(() => {
    const todayLeads = leads.filter((lead) => isToday(lead.created_at) || isToday(lead.preferred_date));
    const inWork = leads.filter((lead) => ["accepted", "contacted", "quoted", "scheduled", "in_progress", "waiting_client", "waiting_payment"].includes(lead.status));
    const revenue = leads
      .filter((lead) => ["done", "paid", "delivered"].includes(lead.status))
      .reduce((sum, lead) => sum + getLeadAmount(lead), 0);

    return {
      today: todayLeads.length,
      inWork: inWork.length,
      revenue
    };
  }, [leads]);

  return (
    <div className="mobile-staff-kpis">
      <section className="mobile-card mobile-kpi-card">
        <span>Заявок сегодня</span>
        <strong>{stats.today}</strong>
      </section>
      <section className="mobile-card mobile-kpi-card">
        <span>В работе</span>
        <strong>{stats.inWork}</strong>
      </section>
      {isOwner ? (
        <section className="mobile-card mobile-kpi-card mobile-kpi-card-accent">
          <span>Выручка</span>
          <strong>{formatCurrency(stats.revenue)}</strong>
        </section>
      ) : null}
    </div>
  );
}

function StaffLeadCard({ lead, masters, onOpen }) {
  return (
    <section className="mobile-card mobile-task-card mobile-staff-lead-card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
        <div>
          <strong style={{ fontSize: 20, fontWeight: 800 }}>{getLeadCarTitle(lead)}</strong>
          <div className="mobile-muted" style={{ marginTop: 4, fontSize: 12 }}>
            {getServiceLabel(lead)}
          </div>
        </div>
        <span className={`mobile-badge mobile-badge-${getStatusTone(lead.status)}`}>{getStatusLabel(lead.status)}</span>
      </div>

      <div className="mobile-staff-lead-meta">
        <span>Клиент: {getLeadClientName(lead)}</span>
        <span>Мастер: {getMasterName(lead, masters)}</span>
        <span>{lead.preferred_time || "Время уточняется"}</span>
      </div>

      <button type="button" className="mobile-button-ghost" onClick={() => onOpen(lead.id)}>
        Открыть
      </button>
    </section>
  );
}

export function StaffMastersScreen({ company, roleLabel, profile, masters, leads }) {
  const loadByMasterId = useMemo(() => {
    const map = new Map();
    leads.forEach((lead) => {
      if (!lead.assigned_to || ["done", "paid", "delivered", "lost"].includes(lead.status)) {
        return;
      }
      map.set(lead.assigned_to, (map.get(lead.assigned_to) || 0) + 1);
    });
    return map;
  }, [leads]);

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header">
          <div>
            <h1 className="mobile-title">Мастера</h1>
            <div className="mobile-subtitle">
              {getCompanyTitle(company)} · {roleLabel}
            </div>
          </div>
          <span className="mobile-avatar">{getInitials(profile?.full_name || getCompanyTitle(company))}</span>
        </header>

        {masters.length ? (
          <div className="mobile-grid">
            {masters.map((master) => (
              <section key={master.id} className="mobile-card mobile-master-row">
                <span className="mobile-avatar">{getInitials(master.full_name || master.email)}</span>
                <div>
                  <strong>{master.full_name || master.email || "Мастер"}</strong>
                  <span>{loadByMasterId.get(master.id) || 0} активных заявок</span>
                </div>
              </section>
            ))}
          </div>
        ) : (
          <section className="mobile-card mobile-empty">
            <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>Мастеров пока нет</strong>
            <div className="mobile-muted">Добавьте мастеров в веб-кабинете, и они появятся здесь для назначения.</div>
          </section>
        )}
      </main>
      <MobileBottomNav variant="staff" />
    </div>
  );
}

export default function StaffHome({ company, profile, roleLabel, isOwner, leads, masters, tab = "home" }) {
  const navigate = useNavigate();
  const activeLeads = useMemo(
    () => leads.filter((lead) => !["delivered", "lost"].includes(lead.status)).slice(0, tab === "leads" ? 30 : 8),
    [leads, tab]
  );

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header">
          <div>
            <h1 className="mobile-title">{getCompanyTitle(company)}</h1>
            <div className="mobile-subtitle">
              {roleLabel} · {formatFullDate(new Date().toISOString())}
            </div>
          </div>
          <span className="mobile-avatar">{getInitials(profile?.full_name || getCompanyTitle(company))}</span>
        </header>

        {tab === "home" ? <StaffKpiGrid leads={leads} isOwner={isOwner} /> : null}

        <section style={{ marginTop: tab === "home" ? 18 : 0 }}>
          <p className="mobile-section-label">{tab === "leads" ? "Все активные заявки" : "Активные заявки"}</p>
          {activeLeads.length ? (
            <div className="mobile-grid">
              {activeLeads.map((lead) => (
                <StaffLeadCard key={lead.id} lead={lead} masters={masters} onOpen={(leadId) => navigate(`/mobile/staff/lead/${leadId}`)} />
              ))}
            </div>
          ) : (
            <section className="mobile-card mobile-empty">
              <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>Активных заявок нет</strong>
              <div className="mobile-muted">Новые записи появятся здесь сразу после заявки клиента.</div>
            </section>
          )}
        </section>
      </main>
      <MobileBottomNav variant="staff" />
    </div>
  );
}
