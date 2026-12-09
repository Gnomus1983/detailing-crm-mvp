import { Link } from "react-router-dom";
import { supabase } from "../supabase";

const previewCards = [
  {
    title: "Dashboard",
    text: "Все активные записи на главном экране",
    tone: "dashboard",
    body: (
      <>
        <div className="mobile-preview-kpis">
          <span><strong>8</strong><small>Записей</small></span>
          <span><strong>1 240</strong><small>Выручка</small></span>
        </div>
        <div className="mobile-preview-list">
          <span>BMW X6 · Полировка</span>
          <span>Mercedes GLC · Мойка</span>
          <span>Audi A7 · Керамика</span>
        </div>
      </>
    )
  },
  {
    title: "Booking",
    text: "Клиент выбирает услугу, дату и время",
    tone: "booking",
    body: (
      <>
        <div className="mobile-preview-calendar">
          <span>12</span><span>13</span><span className="active">14</span><span>15</span>
        </div>
        <div className="mobile-preview-pill">Керамическое покрытие</div>
        <div className="mobile-preview-pill muted">10:30 · Detail Brothers</div>
      </>
    )
  },
  {
    title: "Status",
    text: "Статус машины и фото до/после рядом",
    tone: "status",
    body: (
      <>
        <div className="mobile-preview-status">
          <span className="done">Принято</span>
          <span className="active">В работе</span>
          <span>Готово</span>
        </div>
        <div className="mobile-preview-photo-grid">
          <span>До</span>
          <span>После</span>
        </div>
      </>
    )
  },
  {
    title: "Master",
    text: "Мастер получает задачи и загружает фото",
    tone: "master",
    body: (
      <>
        <div className="mobile-preview-profile">АК</div>
        <div className="mobile-preview-list compact">
          <span>Фото до · обязательно</span>
          <span>Статус · в работе</span>
          <span>Telegram · клиенту</span>
        </div>
      </>
    )
  }
];

export default function MobileLogin({ loading, error, setError }) {
  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "").trim();

    setError("");

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (signInError) {
      const normalizedMessage = String(signInError.message || "").trim().toLowerCase();
      if (normalizedMessage === "invalid login credentials") {
        setError("Неверный email или пароль");
        return;
      }
      setError(signInError.message || "Не удалось войти.");
    }
  }

  return (
    <div className="mobile-shell mobile-login mobile-storefront">
      <main className="mobile-storefront-inner">
        <section className="mobile-storefront-hero">
          <div className="mobile-app-icon" aria-hidden="true">
            <span>D</span>
          </div>
          <div className="mobile-storefront-copy">
            <p className="mobile-storefront-kicker">DetailCRM Mobile</p>
            <h1>DetailCRM для автоцентров</h1>
            <p>Запись, статусы, фото и задачи мастеров в одном мобильном приложении.</p>
            <div className="mobile-storefront-actions">
              <a className="mobile-storefront-install" href="#mobile-login-form">Открыть</a>
              <span>Free · PWA</span>
            </div>
          </div>
        </section>

        <section className="mobile-storefront-stats" aria-label="Информация о приложении">
          <div><strong>5.0</strong><span>Рейтинг</span></div>
          <div><strong>12+</strong><span>Роли</span></div>
          <div><strong>CRM</strong><span>Категория</span></div>
          <div><strong>RU</strong><span>Язык</span></div>
        </section>

        <section className="mobile-preview-strip" aria-label="Превью мобильного приложения">
          {previewCards.map((card) => (
            <article key={card.title} className={`mobile-preview-card mobile-preview-card-${card.tone}`}>
              <div className="mobile-preview-copy">
                <h2>{card.title}</h2>
                <p>{card.text}</p>
              </div>
              <div className="mobile-preview-phone">
                <div className="mobile-preview-phone-top">
                  <span>9:41</span>
                  <strong>DetailCRM</strong>
                </div>
                {card.body}
              </div>
            </article>
          ))}
        </section>

        <section className="mobile-login-panel" id="mobile-login-form">
          <div className="mobile-card mobile-card-glass">
            <h2>Войти в DetailCRM</h2>
            <p className="mobile-muted">Используем существующую авторизацию и сразу открываем нужную мобильную роль.</p>
          {error ? <div className="mobile-error">{error}</div> : null}
          <form onSubmit={handleSubmit}>
            <div className="mobile-field">
              <label htmlFor="mobile-email">Email</label>
              <input id="mobile-email" name="email" type="email" className="mobile-input" placeholder="you@detailcrm.app" required />
            </div>
            <div className="mobile-field">
              <label htmlFor="mobile-password">Пароль</label>
              <input id="mobile-password" name="password" type="password" className="mobile-input" placeholder="••••••••" required />
            </div>
            <button type="submit" className="mobile-button" disabled={loading}>
              {loading ? "Входим..." : "Войти"}
            </button>
          </form>
          <div style={{ marginTop: 16, textAlign: "center", fontSize: 14 }}>
            <Link className="mobile-link" to="/request?company_slug=detail-crm-demo">
              Нет аккаунта? Записаться →
            </Link>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
}
