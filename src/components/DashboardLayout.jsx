import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  BookOpen,
  ClipboardList,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareHeart,
  Stethoscope,
  UserCircle,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/assistant", label: "AI Health Assistant", icon: MessageSquareHeart },
  { to: "/dashboard/symptoms", label: "Symptom Checker", icon: Stethoscope },
  { to: "/dashboard/health-records", label: "Health History", icon: ClipboardList },
  { to: "/dashboard/resources", label: "Health Resources", icon: BookOpen },
  { to: "/dashboard/profile", label: "Profile & Settings", icon: UserCircle },
];

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    showToast("You have been logged out securely.", "info");
    navigate("/");
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="dashboard-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`} aria-label="Dashboard navigation">
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 6px",
            }}
          >
            <Link to="/" className="logo" onClick={closeSidebar}>
              <span className="logo-icon">
                <HeartPulse size={18} />
              </span>
              <span className="logo-text">CareAccess AI</span>
            </Link>
            <button
              type="button"
              className="btn btn-ghost btn-sm mobile-only-btn"
              onClick={closeSidebar}
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="sidebar-nav">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}

            <NavLink
              to="/dashboard/emergency"
              onClick={closeSidebar}
              className={({ isActive }) =>
                `sidebar-link emergency-link ${isActive ? "active" : ""}`
              }
            >
              <AlertTriangle size={18} />
              <span>Emergency Info</span>
            </NavLink>
          </nav>
        </div>

        <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 14 }}>
          <div style={{ padding: "0 8px 12px" }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>
              {user?.name}
            </p>
            <p
              style={{
                fontSize: 12,
                color: "var(--color-text-muted)",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user?.email}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: "100%" }}
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm mobile-only-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
            <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
              Educational Healthcare Workspace
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Link to="/dashboard/emergency" className="btn btn-sm badge-danger">
              <AlertTriangle size={14} />
              Emergency Guide
            </Link>
            <Link to="/dashboard/profile" className="btn btn-ghost btn-sm">
              <UserCircle size={17} />
              <span>{user?.name?.split(" ")[0] || "Profile"}</span>
            </Link>
          </div>
        </header>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
