import { Link, useLocation } from "react-router-dom";
import { MOBILE_CLIENT_NAV, MOBILE_MASTER_NAV, MOBILE_STAFF_NAV } from "./mobileData";

function normalizePathname(pathname) {
  return (pathname || "/").replace(/\/+$/, "") || "/";
}

function isNavItemActive(item, location) {
  const [hrefPath, hrefSearch = ""] = item.href.split("?");
  const currentPath = normalizePathname(location.pathname);
  const targetPath = normalizePathname(hrefPath);

  if (currentPath !== targetPath) {
    return false;
  }

  const targetParams = new URLSearchParams(hrefSearch);
  const currentParams = new URLSearchParams(location.search);
  const targetTab = targetParams.get("tab");
  const currentTab = currentParams.get("tab");

  if (targetTab) {
    return currentTab === targetTab;
  }

  if (targetPath === "/mobile/client" || targetPath === "/mobile/master") {
    return !currentTab || currentTab === "home" || currentTab === "tasks";
  }

  return true;
}

export default function MobileBottomNav({ variant = "client" }) {
  const location = useLocation();
  const items = variant === "master" ? MOBILE_MASTER_NAV : variant === "staff" ? MOBILE_STAFF_NAV : MOBILE_CLIENT_NAV;

  return (
    <nav className="mobile-bottom-nav" aria-label="Нижняя навигация">
      {items.map((item) => {
        const active = isNavItemActive(item, location);
        return (
          <Link
            key={item.key}
            to={item.href}
            className={`mobile-nav-item${active ? " active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <span className={`mobile-nav-icon mobile-nav-icon-${item.key}`} aria-hidden="true" />
            <span className="mobile-nav-label">{item.label}</span>
            <span className="mobile-nav-dot" aria-hidden="true" />
          </Link>
        );
      })}
    </nav>
  );
}
