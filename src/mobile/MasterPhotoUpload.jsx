import { useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import MobileBottomNav from "./MobileBottomNav";
import { getLeadCarTitle, getServiceLabel, splitAttachments } from "./mobileUtils";

export default function MasterPhotoUpload({ lead, attachments, onUpload, loading, toast }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preferredStage = searchParams.get("stage") || "before";
  const beforeInputRef = useRef(null);
  const afterInputRef = useRef(null);
  const [localError, setLocalError] = useState("");
  const photoGroups = useMemo(() => splitAttachments(attachments), [attachments]);

  async function handleFilePick(stage, file) {
    if (!file || !lead?.id) {
      return;
    }

    setLocalError("");
    const result = await onUpload(lead.id, file, stage);
    if (!result) {
      setLocalError("Не удалось загрузить фото.");
    }
  }

  if (!lead) {
    return (
      <div className="mobile-shell">
        <main className="mobile-screen mobile-screen-tight">
          <section className="mobile-card mobile-empty">
            <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>Машина не найдена</strong>
            <div className="mobile-muted">Вернитесь к списку задач и выберите активную запись.</div>
            <button type="button" className="mobile-button-ghost" style={{ marginTop: 18 }} onClick={() => navigate("/mobile/master")}>
              Назад к задачам
            </button>
          </section>
        </main>
        <MobileBottomNav variant="master" />
      </div>
    );
  }

  const beforePhoto = photoGroups.before[0] || null;
  const afterPhoto = photoGroups.after[0] || null;

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header">
          <button type="button" className="mobile-topbar-button" onClick={() => navigate("/mobile/master")}>
            ←
          </button>
          <div style={{ flex: 1 }}>
            <h1 className="mobile-page-title">{getLeadCarTitle(lead)} · Фото</h1>
            <div className="mobile-subtitle">{getServiceLabel(lead)}</div>
          </div>
        </header>

        {toast ? <div className="mobile-toast">{toast}</div> : null}
        {localError ? <div className="mobile-error">{localError}</div> : null}

        <div className="mobile-upload-stack">
          <div className="mobile-upload-zone">
            {beforePhoto?.file_url ? (
              <div className="mobile-upload-preview">
                <img src={beforePhoto.file_url} alt="Фото до" />
                <div className="mobile-upload-meta">
                  <span>{beforePhoto.file_name || "before.jpg"}</span>
                  <button type="button" className="mobile-link" onClick={() => beforeInputRef.current?.click()}>
                    Изменить
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => beforeInputRef.current?.click()}>
                <div className="mobile-upload-empty">
                  <div>
                    <strong style={{ display: "block", fontSize: 16, color: "var(--brand-text)", marginBottom: 6 }}>Добавить фото ДО</strong>
                    <div className="mobile-muted">Обязательно до начала работ</div>
                  </div>
                </div>
              </button>
            )}
            <input
              ref={beforeInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => handleFilePick("before", event.target.files?.[0])}
            />
          </div>

          <div className="mobile-upload-zone">
            {afterPhoto?.file_url ? (
              <div className="mobile-upload-preview">
                <img src={afterPhoto.file_url} alt="Фото после" />
                <div className="mobile-upload-meta">
                  <span>{afterPhoto.file_name || "after.jpg"}</span>
                  <button type="button" className="mobile-link" onClick={() => afterInputRef.current?.click()}>
                    Изменить
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => afterInputRef.current?.click()}>
                <div className="mobile-upload-empty">
                  <div>
                    <strong style={{ display: "block", fontSize: 16, color: "var(--brand-text)", marginBottom: 6 }}>Добавить фото ПОСЛЕ</strong>
                    <div className="mobile-muted">После завершения работ</div>
                  </div>
                </div>
              </button>
            )}
            <input
              ref={afterInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => handleFilePick("after", event.target.files?.[0])}
            />
          </div>
        </div>

        <div className="mobile-sticky-footer">
          <button
            type="button"
            className="mobile-button"
            disabled={loading}
            onClick={() => navigate(`/mobile/master?uploaded=${preferredStage}`)}
          >
            {loading ? "Отправляем..." : "Отправить клиенту"}
          </button>
          <div className="mobile-note">Клиент получит уведомление в Telegram</div>
        </div>
      </main>
      <MobileBottomNav variant="master" />
    </div>
  );
}
