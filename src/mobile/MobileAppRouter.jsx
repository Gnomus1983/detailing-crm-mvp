import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import { createLeadRecord, createOrReuseClient, submitPublicLead, updateLeadStatusRecord, uploadLeadAttachmentFile } from "../crm";
import { supabase } from "../supabase";
import BookingFlow from "./BookingFlow";
import ClientHome from "./ClientHome";
import ClientStatus from "./ClientStatus";
import MasterHome from "./MasterHome";
import MasterPhotoUpload from "./MasterPhotoUpload";
import MobileBottomNav from "./MobileBottomNav";
import MobileLogin from "./MobileLogin";
import StaffHome, { StaffMastersScreen } from "./StaffHome";
import StaffLeadDetail from "./StaffLeadDetail";
import "./mobile.css";
import {
  formatFullDate,
  getInitials,
  getLeadCarTitle,
  getMobileRoleInfo,
  getMobileRole,
  getServiceLabel,
  getStatusLabel,
  getStatusTone
} from "./mobileUtils";

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.replace(/\/+$/, "") || "/";
}

async function getCurrentCompanyDetails(memberships) {
  const firstMembership = memberships[0] || null;
  if (!firstMembership?.company_id) {
    return { companies: [], services: [] };
  }

  const [{ data: companiesData, error: companiesError }, { data: servicesData, error: servicesError }] = await Promise.all([
    supabase
      .from("companies")
      .select("id, name, slug, contact_phone, contact_email, business_type")
      .eq("id", firstMembership.company_id),
    supabase
      .from("services")
      .select("id, company_id, name, base_price, duration_minutes, is_active")
      .eq("company_id", firstMembership.company_id)
      .order("name", { ascending: true })
  ]);

  if (companiesError) {
    throw companiesError;
  }
  if (servicesError) {
    throw servicesError;
  }

  return {
    companies: companiesData || [],
    services: servicesData || []
  };
}

async function getClientScopedData({ session, memberships }) {
  const ownerMembership = memberships[0] || null;
  const ownerCompanyId = ownerMembership?.company_id || null;

  if (ownerCompanyId) {
    const [{ data: leadsData, error: leadsError }, { data: attachmentsData, error: attachmentsError }] = await Promise.all([
      supabase
        .from("leads")
        .select("*, clients(*), services(*)")
        .eq("company_id", ownerCompanyId)
        .order("created_at", { ascending: false })
        .limit(20),
      supabase
        .from("attachments")
        .select("*")
        .eq("company_id", ownerCompanyId)
        .order("created_at", { ascending: false })
    ]);

    if (leadsError) {
      throw leadsError;
    }
    if (attachmentsError) {
      throw attachmentsError;
    }

    return {
      resolvedCompanyId: ownerCompanyId,
      clientRecord: null,
      leads: leadsData || [],
      attachments: attachmentsData || []
    };
  }

  const email = String(session?.user?.email || "").trim().toLowerCase();
  if (!email) {
    return { resolvedCompanyId: null, clientRecord: null, leads: [], attachments: [] };
  }

  const { data: clientData, error: clientError } = await supabase
    .from("clients")
    .select("*")
    .eq("email", email)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (clientError) {
    throw clientError;
  }

  if (!clientData?.id) {
    return { resolvedCompanyId: null, clientRecord: null, leads: [], attachments: [] };
  }

  const [{ data: leadsData, error: leadsError }, { data: attachmentsData, error: attachmentsError }] = await Promise.all([
    supabase
      .from("leads")
      .select("*, clients(*), services(*)")
      .eq("client_id", clientData.id)
      .order("created_at", { ascending: false })
      .limit(20),
    supabase
      .from("attachments")
      .select("*")
      .eq("company_id", clientData.company_id)
      .order("created_at", { ascending: false })
  ]);

  if (leadsError) {
    throw leadsError;
  }
  if (attachmentsError) {
    throw attachmentsError;
  }

  return {
    resolvedCompanyId: clientData.company_id,
    clientRecord: clientData,
    leads: leadsData || [],
    attachments: attachmentsData || []
  };
}

async function getMasterScopedData(userId, companyId) {
  if (!userId || !companyId) {
    return { leads: [], attachments: [] };
  }

  const { data: leadsData, error: leadsError } = await supabase
    .from("leads")
    .select("*, clients(*), services(*)")
    .eq("company_id", companyId)
    .eq("assigned_to", userId)
    .order("preferred_date", { ascending: true })
    .order("preferred_time", { ascending: true });

  if (leadsError) {
    throw leadsError;
  }

  const leadIds = (leadsData || []).map((lead) => lead.id).filter(Boolean);
  const { data: attachmentsData, error: attachmentsError } = leadIds.length
    ? await supabase.from("attachments").select("*").in("lead_id", leadIds).order("created_at", { ascending: false })
    : { data: [], error: null };

  if (attachmentsError) {
    throw attachmentsError;
  }

  return {
    leads: leadsData || [],
    attachments: attachmentsData || []
  };
}

function getRoleLabel(role) {
  if (role === "master") {
    return "Мастер";
  }
  if (role === "staff") {
    return "Сотрудник";
  }
  return "Клиент";
}

function getStaffRoleLabel(isOwner) {
  return isOwner ? "Владелец" : "Менеджер";
}

function MobileLoadError({ message, onRetry }) {
  const offline = typeof navigator !== "undefined" && !navigator.onLine;
  return (
    <div className="mobile-shell">
      <main className="mobile-screen mobile-screen-tight">
        <section className="mobile-card mobile-empty">
          <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>
            {offline ? "Нет соединения" : "Не удалось загрузить приложение"}
          </strong>
          <div className="mobile-muted" style={{ marginBottom: 18 }}>
            {offline
              ? "Проверьте интернет и повторите попытку. Последние данные появятся, когда связь восстановится."
              : message || "Обновите данные или попробуйте открыть приложение ещё раз."}
          </div>
          <button type="button" className="mobile-button" onClick={onRetry}>
            Повторить
          </button>
        </section>
      </main>
    </div>
  );
}

function MobileInfoRow({ label, value }) {
  return (
    <div className="mobile-info-row">
      <span>{label}</span>
      <strong>{value || "Не указано"}</strong>
    </div>
  );
}

function MobileProfileScreen({ session, profile, company, clientRecord, leads, role, navVariant, backHref }) {
  const displayName =
    profile?.full_name?.trim() ||
    clientRecord?.name?.trim() ||
    session?.user?.email?.split("@")[0] ||
    "Пользователь";
  const email = session?.user?.email || profile?.email || clientRecord?.email || "Email не указан";
  const phone = clientRecord?.phone || company?.contact_phone || "Телефон не указан";

  return (
    <div className="mobile-shell">
      <main className="mobile-screen mobile-screen-tight">
        <header className="mobile-header mobile-header-compact">
          <Link className="mobile-topbar-button" to={backHref} aria-label="Назад">
            ←
          </Link>
          <div>
            <h1 className="mobile-page-title">Профиль</h1>
            <div className="mobile-subtitle">{getRoleLabel(role)} DetailCRM</div>
          </div>
        </header>

        <section className="mobile-card mobile-profile-card">
          <span className="mobile-avatar mobile-avatar-large">{getInitials(displayName)}</span>
          <div>
            <strong>{displayName}</strong>
            <span>{email}</span>
          </div>
        </section>

        <section className="mobile-card mobile-info-list">
          <MobileInfoRow label="Центр" value={company?.name || "Detail CRM Demo Center"} />
          <MobileInfoRow label="Телефон" value={phone} />
          <MobileInfoRow label="Активных заявок" value={String(leads?.length || 0)} />
          <MobileInfoRow label="Роль" value={getRoleLabel(role)} />
        </section>

        <button type="button" className="mobile-button-ghost" onClick={() => supabase.auth.signOut()}>
          Выйти из приложения
        </button>
      </main>
      <MobileBottomNav variant={navVariant} />
    </div>
  );
}

function MobileHistoryScreen({ leads }) {
  const completed = leads.filter((lead) => ["done", "paid", "delivered"].includes(lead.status));
  const visibleLeads = completed.length ? completed : leads.slice(0, 6);

  return (
    <div className="mobile-shell">
      <main className="mobile-screen mobile-screen-tight">
        <header className="mobile-header mobile-header-compact">
          <Link className="mobile-topbar-button" to="/mobile/master" aria-label="Назад к задачам">
            ←
          </Link>
          <div>
            <h1 className="mobile-page-title">История</h1>
            <div className="mobile-subtitle">Завершённые и последние работы</div>
          </div>
        </header>

        {visibleLeads.length ? (
          <div className="mobile-history-list">
            {visibleLeads.map((lead) => (
              <article key={lead.id} className="mobile-card mobile-history-card">
                <div>
                  <strong>{getLeadCarTitle(lead)}</strong>
                  <span>{getServiceLabel(lead)}</span>
                </div>
                <div className="mobile-history-meta">
                  <small>{formatFullDate(lead.preferred_date || lead.created_at)}</small>
                  <span className={`mobile-badge mobile-badge-${getStatusTone(lead.status)}`}>{getStatusLabel(lead.status)}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <section className="mobile-card mobile-empty">
            <strong style={{ display: "block", fontSize: 20, marginBottom: 8 }}>История пока пустая</strong>
            <div className="mobile-muted">Когда работы будут завершены, они появятся здесь.</div>
          </section>
        )}
      </main>
      <MobileBottomNav variant="master" />
    </div>
  );
}

export default function MobileAppRouter({ session }) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [contextLoading, setContextLoading] = useState(Boolean(session));
  const [submitLoading, setSubmitLoading] = useState(false);
  const [statusSavingId, setStatusSavingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [profile, setProfile] = useState(null);
  const [memberships, setMemberships] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [services, setServices] = useState([]);
  const [clientRecord, setClientRecord] = useState(null);
  const [clientLeads, setClientLeads] = useState([]);
  const [masterLeads, setMasterLeads] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [detailerProfiles, setDetailerProfiles] = useState([]);
  const [assigningLeadId, setAssigningLeadId] = useState(null);
  const normalizedPathname = normalizePathname(location.pathname);
  const clientTab = searchParams.get("tab") || "home";
  const masterTab = searchParams.get("tab") || "tasks";
  const staffTab = searchParams.get("tab") || "home";
  const activeMembership = memberships[0] || null;
  const mobileRoleInfo = getMobileRoleInfo(profile?.role, activeMembership?.role);
  const role = mobileRoleInfo.role;
  const isOwner = mobileRoleInfo.isOwner;
  const activeCompany = companies[0] || null;
  const bookingDefaultClientName = clientRecord?.name || (activeMembership ? "" : profile?.full_name || "");
  const clientScopedLeads = clientLeads.filter((lead) => !lead?.client_id || !clientRecord?.id || lead.client_id === clientRecord.id || lead.company_id === activeCompany?.id);
  const renderedClientLeads = clientScopedLeads.length ? clientScopedLeads : clientLeads;

  useEffect(() => {
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.body.classList.add("mobile-route-body");

    const titleMap = {
      "/mobile": "Detail CRM",
      "/mobile/client": "Мой заказ — Detail CRM",
      "/mobile/booking": "Новая запись — Detail CRM",
      "/mobile/status": "Статус заказа — Detail CRM",
      "/mobile/master": "Мои задачи — Detail CRM",
      "/mobile/photos": "Фото заказа — Detail CRM",
      "/mobile/staff": "Панель центра — Detail CRM",
      "/mobile/staff/leads": "Заявки центра — Detail CRM",
      "/mobile/staff/masters": "Мастера центра — Detail CRM"
    };

    if (normalizedPathname === "/mobile/client" && clientTab === "profile") {
      document.title = "Профиль клиента — Detail CRM";
    } else if (normalizedPathname === "/mobile/master" && masterTab === "history") {
      document.title = "История работ — Detail CRM";
    } else if (normalizedPathname === "/mobile/master" && masterTab === "profile") {
      document.title = "Профиль мастера — Detail CRM";
    } else if (normalizedPathname === "/mobile/staff" && staffTab === "profile") {
      document.title = "Профиль сотрудника — Detail CRM";
    } else {
      document.title = titleMap[normalizedPathname] || "Detail CRM";
    }

    return () => {
      document.body.classList.remove("mobile-route-body");
    };
  }, [clientTab, masterTab, normalizedPathname]);

  async function loadMobileData() {
    if (!session?.user?.id) {
      setProfile(null);
      setMemberships([]);
      setCompanies([]);
      setServices([]);
      setClientRecord(null);
      setClientLeads([]);
      setMasterLeads([]);
      setAttachments([]);
      setDetailerProfiles([]);
      setContextLoading(false);
      return;
    }

    setContextLoading(true);
    setError("");

    try {
      const [
        { data: profileData, error: profileError },
        { data: membershipData, error: membershipError }
      ] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", session.user.id).maybeSingle(),
        supabase
          .from("company_members")
          .select("company_id, role, is_active")
          .eq("user_id", session.user.id)
          .eq("is_active", true)
          .order("created_at", { ascending: true })
      ]);

      if (profileError) {
        throw profileError;
      }
      if (membershipError) {
        throw membershipError;
      }

      const nextMemberships = membershipData || [];
      const { companies: nextCompanies, services: nextServices } = await getCurrentCompanyDetails(nextMemberships);
      const nextRoleInfo = getMobileRoleInfo(profileData?.role, nextMemberships[0]?.role);
      const nextRole = nextRoleInfo.role;
      const clientData = await getClientScopedData({ session, memberships: nextMemberships });
      const masterData = await getMasterScopedData(session.user.id, nextMemberships[0]?.company_id || null);
      const nextAttachments = nextRole === "master" ? masterData.attachments : clientData.attachments;
      const companyMemberData = nextMemberships[0]?.company_id
        ? await supabase
            .from("company_members")
            .select("user_id, role, is_active")
            .eq("company_id", nextMemberships[0].company_id)
            .eq("is_active", true)
            .order("created_at", { ascending: true })
        : { data: [], error: null };

      if (companyMemberData.error) {
        throw companyMemberData.error;
      }

      const companyMemberProfiles = companyMemberData.data || [];
      const companyProfileIds = companyMemberProfiles.map((member) => member.user_id).filter(Boolean);
      const assignedDetailerIds = [
        ...(masterData.leads || []).map((lead) => lead.assigned_to),
        ...(clientData.leads || []).map((lead) => lead.assigned_to)
      ].filter(Boolean);
      const detailerIds = [
        ...new Set(
          [
            ...assignedDetailerIds,
            ...companyProfileIds
          ].filter(Boolean)
        )
      ];

      const { data: detailerData, error: detailerError } = detailerIds.length
        ? await supabase.from("profiles").select("id, full_name, email").in("id", detailerIds)
        : { data: [], error: null };

      if (detailerError) {
        throw detailerError;
      }

      setProfile(profileData || null);
      setMemberships(nextMemberships);
      setCompanies(nextCompanies);
      setServices(nextServices);
      setClientRecord(clientData.clientRecord || null);
      setClientLeads(clientData.leads || []);
      setMasterLeads(masterData.leads || []);
      setAttachments(nextAttachments || []);
      const profileById = new Map((detailerData || []).map((item) => [item.id, item]));
      const nextDetailerProfiles = companyMemberProfiles
        .filter((member) => member.role === "detailer" || member.role === "master")
        .map((member) => ({
          ...(profileById.get(member.user_id) || {}),
          id: member.user_id,
          role: member.role,
          membership_role: member.role
        }))
        .filter((member) => member.id);
      const assignedDetailers = (detailerData || []).filter(
        (item) => assignedDetailerIds.includes(item.id) && !nextDetailerProfiles.some((member) => member.id === item.id)
      );

      setDetailerProfiles([...nextDetailerProfiles, ...assignedDetailers]);
    } catch (loadError) {
      setError(loadError.message || "Не удалось загрузить мобильные данные.");
    } finally {
      setContextLoading(false);
    }
  }

  useEffect(() => {
    loadMobileData();
  }, [session?.user?.id]);

  useEffect(() => {
    if (!session?.user?.id || !contextLoading) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setError(
        navigator.onLine
          ? "Не удалось загрузить мобильные данные. Проверьте связь и повторите попытку."
          : "Нет соединения. Проверьте интернет и повторите попытку."
      );
      setContextLoading(false);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [contextLoading, session?.user?.id]);

  const attachmentsByLeadId = useMemo(() => {
    const map = new Map();
    attachments.forEach((attachment) => {
      if (!map.has(attachment.lead_id)) {
        map.set(attachment.lead_id, []);
      }
      map.get(attachment.lead_id).push(attachment);
    });
    return map;
  }, [attachments]);

  const currentClientLead = renderedClientLeads.find((lead) => !["delivered", "lost"].includes(lead.status)) || renderedClientLeads[0] || null;
  const currentClientAttachments = currentClientLead ? attachmentsByLeadId.get(currentClientLead.id) || [] : [];
  const currentDetailerProfile = detailerProfiles.find((item) => item.id === currentClientLead?.assigned_to) || null;
  const currentMasterLeadId = searchParams.get("car") || masterLeads[0]?.id || null;
  const currentMasterLead = masterLeads.find((lead) => String(lead.id) === String(currentMasterLeadId)) || null;
  const currentMasterAttachments = currentMasterLead ? attachmentsByLeadId.get(currentMasterLead.id) || [] : [];
  const currentStaffLeadId = normalizedPathname.startsWith("/mobile/staff/lead/")
    ? decodeURIComponent(normalizedPathname.split("/mobile/staff/lead/")[1] || "")
    : "";
  const currentStaffLead = renderedClientLeads.find((lead) => String(lead.id) === String(currentStaffLeadId)) || null;

  async function handleBookingSubmit(form) {
    const companyId = activeMembership?.company_id || clientRecord?.company_id || activeCompany?.id || null;
    if (!companyId) {
      setError("Сейчас запись доступна только для аккаунта, привязанного к компании.");
      return null;
    }

    setSubmitLoading(true);
    setError("");

    try {
      let createdLead = null;
      const normalizedSource = form.source === "mobile_app" ? "mobile" : form.source || "mobile";

      if (activeCompany?.slug) {
        const publicResult = await submitPublicLead(supabase, {
          ...form,
          source: normalizedSource,
          comment: form.comment?.trim() || "",
          company_slug: activeCompany.slug
        });

        createdLead = publicResult?.lead_id ? { id: publicResult.lead_id } : publicResult;
      } else {
        const normalizedForm = {
          ...form,
          source: normalizedSource
        };
        const { client } = await createOrReuseClient(supabase, normalizedForm, companyId);
        createdLead = await createLeadRecord(supabase, client.id, normalizedForm, companyId);
      }

      setToast("Заявка создана");
      await loadMobileData();
      return createdLead;
    } catch (submitError) {
      setError(submitError.message || "Не удалось создать заявку.");
      return null;
    } finally {
      setSubmitLoading(false);
    }
  }

  async function handleStatusUpdate(lead, nextStatus) {
    setStatusSavingId(lead.id);
    setError("");

    try {
      const { error: updateError } = await updateLeadStatusRecord(
        supabase,
        lead.id,
        nextStatus,
        lead.company_id || activeMembership?.company_id || null
      );
      if (updateError) {
        throw updateError;
      }
      setToast("Статус обновлён");
      await loadMobileData();
    } catch (statusError) {
      setError(statusError.message || "Не удалось обновить статус.");
    } finally {
      setStatusSavingId(null);
    }
  }

  async function handlePhotoUpload(leadId, file, stage) {
    const lead = masterLeads.find((item) => item.id === leadId) || null;
    if (!lead) {
      setError("Заявка не найдена.");
      return null;
    }

    setUploading(true);
    setError("");

    try {
      const attachment = await uploadLeadAttachmentFile(supabase, leadId, file, true, stage, lead.company_id);
      setToast(stage === "before" ? "Фото ДО загружено" : "Фото ПОСЛЕ загружено");
      await loadMobileData();
      return attachment;
    } catch (uploadError) {
      setError(uploadError.message || "Не удалось загрузить фото.");
      return null;
    } finally {
      setUploading(false);
    }
  }

  async function handleAssignMaster(lead, masterId) {
    if (!lead?.id || !activeMembership?.company_id) {
      setError("Заявка не найдена.");
      return false;
    }

    const normalizedMasterId = masterId || null;
    setAssigningLeadId(lead.id);
    setError("");

    try {
      const { data, error: assignError } = await supabase
        .from("leads")
        .update({ assigned_to: normalizedMasterId, updated_at: new Date().toISOString() })
        .eq("id", lead.id)
        .eq("company_id", activeMembership.company_id)
        .select("*, clients(*), services(*)")
        .maybeSingle();

      if (assignError) {
        throw assignError;
      }

      const nextLead = data || { ...lead, assigned_to: normalizedMasterId };
      setClientLeads((current) => current.map((item) => (item.id === lead.id ? { ...item, ...nextLead } : item)));
      setToast(normalizedMasterId ? "Мастер назначен" : "Назначение снято");
      return true;
    } catch (assignError) {
      setError(assignError.message || "Не удалось назначить мастера.");
      return false;
    } finally {
      setAssigningLeadId(null);
    }
  }

  if (!session) {
    return <MobileLogin loading={submitLoading} error={error} setError={setError} />;
  }

  if (contextLoading) {
    return <div className="loading-screen">Загружаем мобильное приложение...</div>;
  }

  if (error && !profile && !memberships.length && !clientLeads.length && !masterLeads.length) {
    return <MobileLoadError message={error} onRetry={loadMobileData} />;
  }

  if (normalizedPathname === "/mobile") {
    return <Navigate to={role === "master" ? "/mobile/master" : role === "staff" ? "/mobile/staff" : "/mobile/client"} replace />;
  }

  if (role === "master" && !normalizedPathname.startsWith("/mobile/master") && !normalizedPathname.startsWith("/mobile/photos")) {
    return <Navigate to="/mobile/master" replace />;
  }

  if (role === "staff" && !normalizedPathname.startsWith("/mobile/staff")) {
    return <Navigate to="/mobile/staff" replace />;
  }

  if (role === "client" && (normalizedPathname.startsWith("/mobile/master") || normalizedPathname.startsWith("/mobile/photos") || normalizedPathname.startsWith("/mobile/staff"))) {
    return <Navigate to="/mobile/client" replace />;
  }

  return (
    <Routes>
      <Route path="/mobile" element={<Navigate to={role === "master" ? "/mobile/master" : role === "staff" ? "/mobile/staff" : "/mobile/client"} replace />} />
      <Route
        path="/mobile/client"
        element={
          clientTab === "profile" ? (
            <MobileProfileScreen
              session={session}
              profile={profile}
              company={activeCompany}
              clientRecord={clientRecord}
              leads={renderedClientLeads}
              role={role}
              navVariant="client"
              backHref="/mobile/client"
            />
          ) : (
            <ClientHome session={session} profile={profile} company={activeCompany} leads={renderedClientLeads} services={services} />
          )
        }
      />
      <Route
        path="/mobile/booking"
        element={
          <BookingFlow
            defaultClientName={bookingDefaultClientName}
            session={session}
            services={services}
            onSubmit={handleBookingSubmit}
            loading={submitLoading}
            error={error}
          />
        }
      />
      <Route
        path="/mobile/status"
        element={
          <ClientStatus
            company={activeCompany}
            lead={currentClientLead}
            attachments={currentClientAttachments}
            detailerProfile={currentDetailerProfile}
          />
        }
      />
      <Route
        path="/mobile/master"
        element={
          masterTab === "history" ? (
            <MobileHistoryScreen leads={masterLeads} />
          ) : masterTab === "profile" ? (
            <MobileProfileScreen
              session={session}
              profile={profile}
              company={activeCompany}
              clientRecord={clientRecord}
              leads={masterLeads}
              role={role}
              navVariant="master"
              backHref="/mobile/master"
            />
          ) : (
            <MasterHome
              profile={profile}
              leads={masterLeads}
              attachmentsByLeadId={attachmentsByLeadId}
              statusSavingId={statusSavingId}
              onUpdateStatus={handleStatusUpdate}
              toast={error ? "" : toast}
            />
          )
        }
      />
      <Route
        path="/mobile/staff"
        element={
          staffTab === "profile" ? (
            <MobileProfileScreen
              session={session}
              profile={profile}
              company={activeCompany}
              clientRecord={clientRecord}
              leads={renderedClientLeads}
              role={role}
              navVariant="staff"
              backHref="/mobile/staff"
            />
          ) : (
            <StaffHome
              company={activeCompany}
              profile={profile}
              roleLabel={getStaffRoleLabel(isOwner)}
              isOwner={isOwner}
              leads={renderedClientLeads}
              masters={detailerProfiles}
              tab="home"
            />
          )
        }
      />
      <Route
        path="/mobile/staff/leads"
        element={
          <StaffHome
            company={activeCompany}
            profile={profile}
            roleLabel={getStaffRoleLabel(isOwner)}
            isOwner={isOwner}
            leads={renderedClientLeads}
            masters={detailerProfiles}
            tab="leads"
          />
        }
      />
      <Route
        path="/mobile/staff/masters"
        element={
          <StaffMastersScreen
            company={activeCompany}
            roleLabel={getStaffRoleLabel(isOwner)}
            profile={profile}
            masters={detailerProfiles}
            leads={renderedClientLeads}
          />
        }
      />
      <Route
        path="/mobile/staff/lead/:leadId"
        element={
          <StaffLeadDetail
            lead={currentStaffLead}
            leads={renderedClientLeads}
            masters={detailerProfiles}
            onAssignMaster={handleAssignMaster}
            assigningId={assigningLeadId}
            error={error}
          />
        }
      />
      <Route
        path="/mobile/photos"
        element={
          <MasterPhotoUpload
            lead={currentMasterLead}
            attachments={currentMasterAttachments}
            onUpload={handlePhotoUpload}
            loading={uploading}
            toast={error ? "" : toast}
          />
        }
      />
      <Route path="*" element={<Navigate to={role === "master" ? "/mobile/master" : role === "staff" ? "/mobile/staff" : "/mobile/client"} replace />} />
    </Routes>
  );
}
