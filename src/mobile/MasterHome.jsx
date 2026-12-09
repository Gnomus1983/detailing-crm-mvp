import { useNavigate } from "react-router-dom";
import { MOBILE_MASTER_STEPS } from "./mobileData";
import MobileBottomNav from "./MobileBottomNav";
import {
  buildStatusUrl,
  formatCarsCount,
  formatFullDate,
  getInitials,
  getLeadCarTitle,
  getLeadClientName,
  getServiceLabel,
  getStatusLabel,
  getStatusTone,
  splitAttachments
} from "./mobileUtils";

export default function MasterHome({ profile, leads, attachmentsByLeadId, statusSavingId, onUpdateStatus, toast }) {
  const navigate = useNavigate();

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header">
          <div>
            <h1 className="mobile-title">Мои задачи</h1>
            <div className="mobile-subtitle">
              {formatFullDate(new Date().toISOString())} · {formatCarsCount(leads.length)}
            </div>
          </div>
          <span className="mobile-avatar">{getInitials(profile?.full_name || "АК")}</span>
        </header>

        {toast ? <div className="mobile-toast">{toast}</div> : null}

        {leads.length ? (
          <div className="mobile-grid">
            {leads.map((lead) => {
              const leadAttachments = attachmentsByLeadId.get(lead.id) || [];
              const photoGroups = splitAttachments(leadAttachments);
              const stageIndex =
                lead.status === "done" || lead.status === "paid" ? 2 : lead.status === "in_progress" ? 1 : 0;

              return (
                <section key={lead.id} className="mobile-card mobile-task-card">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
                    <div>
                      <strong style={{ fontSize: 20, fontWeight: 800 }}>{getLeadCarTitle(lead)}</strong>
                      <div className="mobile-muted" style={{ marginTop: 4, fontSize: 12 }}>
                        {getServiceLabel(lead)}
                      </div>
                    </div>
                    <span className={`mobile-badge mobile-badge-${getStatusTone(lead.status)}`}>{getStatusLabel(lead.status)}</span>
                  </div>

                  <div className="mobile-muted" style={{ marginTop: 10, marginBottom: 14, fontSize: 12 }}>
                    Клиент: {getLeadClientName(lead)} · приём {lead.preferred_time || "по записи"}
                  </div>

                  <div className="mobile-photo-grid" style={{ marginBottom: 14 }}>
                    <button type="button" className="mobile-photo-card" onClick={() => navigate(`/mobile/photos?car=${lead.id}&stage=before`)}>
                      {photoGroups.before[0]?.file_url ? (
                        <img src={photoGroups.before[0].file_url} alt="Фото до" />
                      ) : (
                        <div className="mobile-photo-placeholder">Фото до ↑</div>
                      )}
                    </button>
                    <button type="button" className="mobile-photo-card" onClick={() => navigate(`/mobile/photos?car=${lead.id}&stage=after`)}>
                      {photoGroups.after[0]?.file_url ? (
                        <img src={photoGroups.after[0].file_url} alt="Фото после" />
                      ) : (
                        <div className="mobile-photo-placeholder">Фото после ↑</div>
                      )}
                    </button>
                  </div>

                  <div className="mobile-status-actions">
                    {MOBILE_MASTER_STEPS.map((item, index) => {
                      const done = stageIndex > index;
                      const active = stageIndex === index;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          className={`mobile-step-button${done ? " done" : ""}${active ? " active" : ""}`}
                          disabled={statusSavingId === lead.id}
                          onClick={() => onUpdateStatus(lead, item.nextStatus)}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className="mobile-button-ghost"
                    style={{ marginTop: 12 }}
                    onClick={async () => {
                      const url = buildStatusUrl(lead.public_status_token);
                      if (url) {
                        await navigator.clipboard.writeText(url);
                      }
                    }}
                  >
                    Ссылка клиенту
                  </button>
                </section>
              );
            })}
          </div>
        ) : (
          <section className="mobile-card mobile-empty">
            <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>Сегодня машин нет</strong>
            <div className="mobile-muted">Как только менеджер назначит работу, она появится здесь.</div>
          </section>
        )}
      </main>
      <MobileBottomNav variant="master" />
    </div>
  );
}
