import { useNavigate } from "react-router-dom";
import MobileBottomNav from "./MobileBottomNav";
import {
  buildStatusUrl,
  formatCurrency,
  formatFullDate,
  getBookingServices,
  getCompanyTitle,
  getDisplayName,
  getLeadCarTitle,
  getServiceLabel,
  getStatusLabel,
  getStatusTone
} from "./mobileUtils";

export default function ClientHome({ session, profile, company, leads, services }) {
  const navigate = useNavigate();
  const displayName = getDisplayName(profile, session);
  const activeLead = leads.find((lead) => !["delivered", "lost"].includes(lead.status)) || leads[0] || null;
  const serviceCards = getBookingServices(services).slice(0, 4);
  const progress = activeLead ? Math.max(1, Math.min(3, activeLead.status === "done" || activeLead.status === "paid" ? 3 : activeLead.status === "in_progress" ? 2 : 1)) : 1;
  const statusUrl = activeLead?.public_status_token ? buildStatusUrl(activeLead.public_status_token) : "";

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header">
          <div>
            <h1 className="mobile-title">Привет, {displayName} 👋</h1>
            <div className="mobile-subtitle">{formatFullDate(new Date().toISOString())}</div>
          </div>
        </header>

        {activeLead ? (
          <section className="mobile-card mobile-card-gradient" style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
              <div>
                <strong style={{ fontSize: 22, fontWeight: 800, display: "block" }}>{getLeadCarTitle(activeLead)}</strong>
                <div style={{ marginTop: 4, color: "#475569" }}>{getServiceLabel(activeLead)}</div>
              </div>
              <span className={`mobile-badge mobile-badge-${getStatusTone(activeLead.status)}`}>{getStatusLabel(activeLead.status)}</span>
            </div>

            <div className="mobile-progress-track">
              {[1, 2, 3].map((item) => (
                <div key={item} className="mobile-progress-step">
                  <span style={{ width: progress >= item ? "100%" : "0%" }} />
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, color: "#475569" }}>
              <span>{getCompanyTitle(company)}</span>
              <span>{activeLead.preferred_time || "Сегодня"}</span>
            </div>

            <button
              type="button"
              className="mobile-button-secondary"
              style={{ marginTop: 16 }}
              onClick={() => navigate("/mobile/status")}
            >
              Посмотреть статус →
            </button>

            {statusUrl ? (
              <div className="mobile-note" style={{ color: "#64748b" }}>
                Публичный статус доступен по отдельной ссылке.
              </div>
            ) : null}
          </section>
        ) : (
          <section className="mobile-card" style={{ marginBottom: 18 }}>
            <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>Активных заказов пока нет</strong>
            <p className="mobile-muted" style={{ margin: 0 }}>
              Создайте первую запись прямо с телефона, и она сразу появится в CRM.
            </p>
          </section>
        )}

        <section>
          <p className="mobile-section-label">Новая запись</p>
          <div className="mobile-grid mobile-grid-2">
            {serviceCards.map((service) => (
              <button
                key={service.id}
                type="button"
                className="mobile-service-card"
                onClick={() => navigate(`/mobile/booking?service=${encodeURIComponent(service.id)}`)}
              >
                <span className="mobile-service-icon" />
                <strong style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>{service.name}</strong>
                <div className="mobile-muted" style={{ minHeight: 36, fontSize: 12 }}>
                  {service.description}
                </div>
                <div style={{ marginTop: 10, color: "#047857", fontWeight: 800 }}>{formatCurrency(service.price)}</div>
              </button>
            ))}
          </div>
        </section>
      </main>
      <MobileBottomNav variant="client" />
    </div>
  );
}
