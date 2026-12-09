import { useNavigate } from "react-router-dom";
import MobileBottomNav from "./MobileBottomNav";
import { splitAttachments, getTimelineSteps, getLeadCarTitle, getServiceLabel, getStatusLabel, getStatusTone, getInitials } from "./mobileUtils";

export default function ClientStatus({ company, lead, attachments, detailerProfile }) {
  const navigate = useNavigate();
  const photoGroups = splitAttachments(attachments);
  const steps = getTimelineSteps(lead, attachments);
  const centerPhone = String(company?.contact_phone || "").trim();
  const contactHref = centerPhone ? `tel:${centerPhone.replace(/\s+/g, "")}` : "";

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header mobile-header-compact">
          <button type="button" className="mobile-topbar-button" onClick={() => navigate("/mobile/client")} aria-label="Назад на главную">
            ←
          </button>
          <div>
            <h1 className="mobile-page-title">Статус</h1>
            <div className="mobile-subtitle">Текущий этап работы</div>
          </div>
        </header>

        {lead ? (
          <>
            <section className="mobile-card mobile-card-gradient mobile-status-hero" style={{ marginBottom: 18 }}>
              <div className="mobile-section-label" style={{ marginBottom: 10, color: "#047857" }}>Статус заказа</div>
              <strong style={{ fontSize: 28, lineHeight: 1.05, display: "block" }}>{getLeadCarTitle(lead)}</strong>
              <div style={{ marginTop: 8, color: "#475569" }}>
                {getServiceLabel(lead)} · {company?.name || "Detail CRM"}
              </div>
              <div style={{ marginTop: 14 }}>
                <span className={`mobile-badge mobile-badge-${getStatusTone(lead.status)}`}>{getStatusLabel(lead.status)}</span>
              </div>
            </section>

            <section className="mobile-card" style={{ marginBottom: 18 }}>
              <div className="mobile-timeline">
                {steps.map((item, index) => (
                  <div
                    key={item.key}
                    className={`mobile-timeline-row${item.done ? " done" : ""}${item.active ? " active" : ""}`}
                  >
                    <div className="mobile-timeline-marker">
                      <span className="mobile-timeline-mark">{item.done ? "✓" : item.active ? "•" : "○"}</span>
                      {index !== steps.length - 1 ? <span className="mobile-timeline-line" /> : null}
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>{item.label}</div>
                      <small className="mobile-muted">{item.caption}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mobile-card" style={{ marginBottom: 18 }}>
              <div className="mobile-photo-grid">
                <div>
                  <div className="mobile-section-label" style={{ marginBottom: 8 }}>Фото до</div>
                  <div className="mobile-photo-card">
                    {photoGroups.before[0]?.file_url ? (
                      <img src={photoGroups.before[0].file_url} alt="Фото до" />
                    ) : (
                      <div className="mobile-photo-placeholder">Фото до ещё не загружены</div>
                    )}
                  </div>
                </div>
                <div>
                  <div className="mobile-section-label" style={{ marginBottom: 8 }}>Фото после</div>
                  <div className="mobile-photo-card">
                    {photoGroups.after[0]?.file_url ? (
                      <img src={photoGroups.after[0].file_url} alt="Фото после" />
                    ) : (
                      <div className="mobile-photo-placeholder">Фото после появятся позже</div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="mobile-card" style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span className="mobile-avatar">{getInitials(detailerProfile?.full_name || "Андрей К")}</span>
                <div style={{ flex: 1 }}>
                  <div className="mobile-muted" style={{ fontSize: 11 }}>Ваш мастер</div>
                  <strong style={{ fontSize: 15 }}>{detailerProfile?.full_name || "Мастер уточняется"}</strong>
                </div>
                <span className="mobile-muted">{company?.contact_phone || "Телефон центра"}</span>
              </div>
            </section>

            <button
              type="button"
              className="mobile-button-ghost"
              disabled={!contactHref}
              onClick={() => {
                if (contactHref) {
                  window.location.href = contactHref;
                }
              }}
            >
              Связаться с центром
            </button>
          </>
        ) : (
          <section className="mobile-card mobile-empty">
            <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>Пока нет активного заказа</strong>
            <div className="mobile-muted">Как только появится запись, здесь отобразится весь прогресс по машине.</div>
          </section>
        )}
      </main>
      <MobileBottomNav variant="client" />
    </div>
  );
}
