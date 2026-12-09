import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import MobileBottomNav from "./MobileBottomNav";
import { getBookingServices, formatCurrency } from "./mobileUtils";

function getInitialForm(defaultClientName, session, serviceId) {
  return {
    service_id: serviceId || "",
    client_name: defaultClientName || "",
    phone: "",
    email: session?.user?.email || "",
    car_make: "",
    car_model: "",
    car_year: "",
    car_plate: "",
    comment: "",
    preferred_date: "",
    preferred_time: "",
    source: "mobile",
    address: "",
    estimated_price: "",
    follow_up_at: ""
  };
}

export default function BookingFlow({ defaultClientName = "", session, services, onSubmit, loading, error }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const options = useMemo(() => getBookingServices(services), [services]);
  const requestedServiceId = searchParams.get("service") || "";
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(() => getInitialForm(defaultClientName, session, requestedServiceId || options[0]?.id || ""));

  useEffect(() => {
    const serviceExists = options.some((item) => String(item.id) === String(requestedServiceId));
    setForm((current) => ({
      ...current,
      service_id: serviceExists ? requestedServiceId : current.service_id || options[0]?.id || "",
      client_name: current.client_name || defaultClientName || "",
      email: current.email || session?.user?.email || ""
    }));
  }, [defaultClientName, options, requestedServiceId, session?.user?.email]);

  const selectedService = options.find((item) => String(item.id) === String(form.service_id)) || options[0] || null;
  const bookingSteps = ["Услуга", "Авто", "Время", "Контакт"];

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleFinalSubmit() {
    const result = await onSubmit({
      ...form,
      estimated_price: form.estimated_price || selectedService?.price || ""
    });

    if (result?.id) {
      navigate("/mobile/status");
    }
  }

  const canContinue =
    (step === 0 && form.service_id) ||
    (step === 1 && form.car_make.trim() && form.car_model.trim()) ||
    (step === 2 && form.preferred_date && form.preferred_time.trim()) ||
    (step === 3 && form.client_name.trim() && form.phone.trim());

  return (
    <div className="mobile-shell">
      <main className="mobile-screen">
        <header className="mobile-header" style={{ alignItems: "center" }}>
          <button type="button" className="mobile-topbar-button" onClick={() => (step === 0 ? navigate("/mobile/client") : setStep((current) => current - 1))}>
            ←
          </button>
          <div style={{ flex: 1 }}>
            <h1 className="mobile-page-title">Новая запись</h1>
            <div className="mobile-subtitle">Шаг {step + 1} из 4</div>
          </div>
          {step < 3 ? (
            <button type="button" className="mobile-topbar-button" disabled={!canContinue} onClick={() => setStep((current) => Math.min(3, current + 1))} aria-label="Следующий шаг">
              →
            </button>
          ) : null}
        </header>

        <div className="mobile-step-indicator" aria-label="Шаги записи">
          {bookingSteps.map((label, index) => (
            <div key={label} className={`mobile-step-indicator-item${index <= step ? " active" : ""}${index === step ? " current" : ""}`}>
              <span className="mobile-step-indicator-dot">{index + 1}</span>
              <span className="mobile-step-indicator-label">{label}</span>
            </div>
          ))}
        </div>

        {error ? <div className="mobile-error">{error}</div> : null}

        {step === 0 ? (
          <section>
            <p className="mobile-section-label">Выбор услуги</p>
            <div className="mobile-grid">
              {options.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`mobile-choice${String(item.id) === String(form.service_id) ? " active" : ""}`}
                  onClick={() => updateField("service_id", item.id)}
                >
                  <div className="mobile-choice-row">
                    <span className="mobile-service-icon" style={{ marginBottom: 0, flexShrink: 0 }} />
                    <div style={{ flex: 1, textAlign: "left" }}>
                      <strong style={{ fontSize: 16, fontWeight: 800 }}>{item.name}</strong>
                      <div className="mobile-muted" style={{ marginTop: 4, fontSize: 12 }}>
                        {item.duration}
                      </div>
                    </div>
                    <span className="mobile-choice-price">{formatCurrency(item.price)}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ) : null}

        {step === 1 ? (
          <section className="mobile-card">
            <div className="mobile-field">
              <label htmlFor="booking-make">Марка</label>
              <input id="booking-make" className="mobile-input" value={form.car_make} onChange={(event) => updateField("car_make", event.target.value)} placeholder="BMW" />
            </div>
            <div className="mobile-field">
              <label htmlFor="booking-model">Модель</label>
              <input id="booking-model" className="mobile-input" value={form.car_model} onChange={(event) => updateField("car_model", event.target.value)} placeholder="M2" />
            </div>
            <div className="mobile-grid mobile-grid-2">
              <div className="mobile-field">
                <label htmlFor="booking-year">Год</label>
                <input id="booking-year" className="mobile-input" value={form.car_year} onChange={(event) => updateField("car_year", event.target.value)} placeholder="2022" />
              </div>
              <div className="mobile-field">
                <label htmlFor="booking-plate">Номер</label>
                <input id="booking-plate" className="mobile-input" value={form.car_plate} onChange={(event) => updateField("car_plate", event.target.value)} placeholder="MD ABC123" />
              </div>
            </div>
          </section>
        ) : null}

        {step === 2 ? (
          <section className="mobile-card">
            <div className="mobile-field">
              <label htmlFor="booking-date">Дата</label>
              <input id="booking-date" type="date" className="mobile-input" value={form.preferred_date} onChange={(event) => updateField("preferred_date", event.target.value)} />
            </div>
            <div className="mobile-field">
              <label htmlFor="booking-time">Время</label>
              <input id="booking-time" className="mobile-input" value={form.preferred_time} onChange={(event) => updateField("preferred_time", event.target.value)} placeholder="10:30" />
            </div>
          </section>
        ) : null}

        {step === 3 ? (
          <section className="mobile-card">
            <div className="mobile-field">
              <label htmlFor="booking-name">Имя</label>
              <input id="booking-name" className="mobile-input" value={form.client_name} onChange={(event) => updateField("client_name", event.target.value)} />
            </div>
            <div className="mobile-field">
              <label htmlFor="booking-phone">Телефон</label>
              <input id="booking-phone" className="mobile-input" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="+373 ..." />
            </div>
            <div className="mobile-field">
              <label htmlFor="booking-email">Email</label>
              <input id="booking-email" type="email" className="mobile-input" value={form.email} onChange={(event) => updateField("email", event.target.value)} />
            </div>
            <div className="mobile-field" style={{ marginBottom: 0 }}>
              <label htmlFor="booking-comment">Комментарий</label>
              <textarea id="booking-comment" className="mobile-textarea" value={form.comment} onChange={(event) => updateField("comment", event.target.value)} placeholder="Что важно учесть по машине?" />
            </div>
          </section>
        ) : null}

        <div className="mobile-sticky-footer">
          <button
            type="button"
            className="mobile-button"
            disabled={!canContinue || loading}
            onClick={() => {
              if (step === 3) {
                handleFinalSubmit();
                return;
              }
              setStep((current) => Math.min(3, current + 1));
            }}
          >
            {loading ? "Сохраняем..." : step === 3 ? "Отправить заявку" : "Далее"}
          </button>
        </div>
      </main>
      <MobileBottomNav variant="client" />
    </div>
  );
}
