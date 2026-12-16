import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  CheckSquare2,
  Settings2,
  ChevronsUpDown,
  Search,
  ChevronRight,
  Bell,
  Menu,
  X,
  ArrowUpRight,
  Sprout,
  CircleHelp,
  FlaskConical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCrm } from "./crm-context";
import { Avatar } from "./shared";
const navigation = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/contacts", label: "Contacts", icon: Users },
  { to: "/deals", label: "Deals", icon: BriefcaseBusiness },
  { to: "/tasks", label: "Tasks", icon: CheckSquare2 },
] as const;
export function CrmShell({ children }: { children: ReactNode }) {
  const { visitor, pendoStatus, tasks, contacts, deals } = useCrm();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState(false);
  const section = navigation.find((n) => n.to === path)?.label ?? "Demo settings";
  const matches = search.trim()
    ? [
        ...contacts
          .filter((c) => `${c.name} ${c.company}`.toLowerCase().includes(search.toLowerCase()))
          .map((c) => ({ name: c.name, detail: c.company, to: "/contacts" as const })),
        ...deals
          .filter((d) => `${d.name} ${d.company}`.toLowerCase().includes(search.toLowerCase()))
          .map((d) => ({ name: d.name, detail: d.company, to: "/deals" as const })),
      ].slice(0, 5)
    : [];
  return (
    <div className="crm-app">
      {menu && <div className="mobile-backdrop" onClick={() => setMenu(false)} />}
      <aside className={`sidebar ${menu ? "sidebar-open" : ""}`}>
        <Link to="/" className="brand" onClick={() => setMenu(false)}>
          <span className="brand-symbol">
            <Sprout />
          </span>
          folia<span className="brand-dot">.</span>
        </Link>
        <div className="workspace">
          <span className="workspace-icon">F</span>
          <div>
            <strong>Folia workspace</strong>
            <small>Demo workspace</small>
          </div>
          <ChevronsUpDown className="size-3.5 text-muted-foreground" />
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav>
          {navigation.map((item) => (
            <Button
              asChild
              variant="ghost"
              key={item.to}
              className={`nav-item ${path === item.to ? "nav-active" : ""}`}
            >
              <Link to={item.to} onClick={() => setMenu(false)}>
                <item.icon />
                {item.label}
                {item.to === "/tasks" && (
                  <span className="nav-count">{tasks.filter((t) => !t.done).length}</span>
                )}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="demo-note">
            <div className="flex items-center gap-2 font-medium">
              <FlaskConical className="size-4" />A little room to explore
            </div>
            <p>Demo workspace · Sample data</p>
            <Button asChild variant="outline" className="w-full mt-3">
              <Link to="/settings" onClick={() => setMenu(false)}>
                Demo settings
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <Button
            asChild
            variant="ghost"
            className={`nav-item ${path === "/settings" ? "nav-active" : ""}`}
          >
            <Link to="/settings" onClick={() => setMenu(false)}>
              <Settings2 />
              Settings
            </Link>
          </Button>
          <div className="sidebar-user">
            <Avatar name={visitor?.name ?? "Demo visitor"} />
            <div>
              <strong data-testid="visitor-name">{visitor?.name ?? "Loading visitor…"}</strong>
              <small>{visitor?.role ?? "Demo user"}</small>
            </div>
            <Button asChild variant="ghost" size="icon" aria-label="Visitor settings">
              <Link to="/settings">
                <ChevronsUpDown />
              </Link>
            </Button>
          </div>
        </div>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              aria-label="Open navigation"
              className="mobile-menu"
              onClick={() => setMenu(true)}
            >
              <Menu />
            </Button>
            <span className="text-muted-foreground text-xs hidden sm:block">Workspace</span>
            <ChevronRight className="size-3 text-muted-foreground hidden sm:block" />
            <span className="text-xs font-medium">{section}</span>
          </div>
          <div className="topbar-actions">
            <div className="global-search">
              <Search className="size-4 text-muted-foreground" />
              <Input
                aria-label="Search CRM"
                placeholder="Search anything…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <div className="search-results">
                  {matches.length ? (
                    matches.map((match, i) => (
                      <Link to={match.to} key={i} onClick={() => setSearch("")}>
                        <strong>{match.name}</strong>
                        <small>{match.detail}</small>
                      </Link>
                    ))
                  ) : (
                    <p>No matching records</p>
                  )}
                </div>
              )}
            </div>
            <span className="top-divider" />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              onClick={() => setNotifications(!notifications)}
            >
              <Bell />
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Pendo setup">
              <Link to="/settings">
                <CircleHelp />
              </Link>
            </Button>
            <Avatar name={visitor?.name ?? "Demo visitor"} className="top-avatar" />
            {notifications && (
              <div className="notification-popover">
                <strong>Upcoming tasks</strong>
                {tasks
                  .filter((t) => !t.done)
                  .map((task) => (
                    <Link key={task.id} to="/tasks" onClick={() => setNotifications(false)}>
                      {task.title}
                      <small>{task.company}</small>
                    </Link>
                  ))}
              </div>
            )}
          </div>
        </header>
        <main className="page-content">{children}</main>
        <footer className="app-footer">
          <span>
            Folia CRM <span className="footer-dot">·</span> Demo workspace
          </span>
          <Link to="/settings" className="flex items-center gap-2">
            <span className={`status-dot ${pendoStatus === "Agent ready" ? "status-ready" : ""}`} />
            {pendoStatus === "Not configured" ? "Pendo not connected" : `Pendo · ${pendoStatus}`}
          </Link>
        </footer>
      </div>
    </div>
  );
}
