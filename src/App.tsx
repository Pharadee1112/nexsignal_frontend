import { useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Boxes,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CircleHelp,
  CircleX,
  ClipboardList,
  CloudRain,
  Database,
  Download,
  ExternalLink,
  Factory,
  FileBarChart,
  FileText,
  Filter,
  Globe2,
  History,
  LayoutDashboard,
  Leaf,
  Link2,
  LogOut,
  Menu,
  MoreHorizontal,
  PackageSearch,
  PanelLeftClose,
  RefreshCw,
  Route,
  Search,
  Send,
  Settings,
  ShieldAlert,
  Ship,
  Sparkles,
  Truck,
  TrendingDown,
  TrendingUp,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";

type Page =
  | "overview"
  | "map"
  | "intelligence"
  | "impact"
  | "verification"
  | "actions"
  | "approval"
  | "suppliers"
  | "materials"
  | "reports"
  | "settings"
  | "detail";
type Severity = "Critical" | "High" | "Medium" | "Low";
type EventType = "Natural disaster" | "Geopolitical" | "Logistics" | "Agricultural" | "Health";

type RiskEvent = {
  id: number;
  title: string;
  category: EventType;
  location: string;
  date: string;
  severity: Severity;
  source: string;
  relevance: string;
  time: string;
  x: number;
  y: number;
};

const riskEvents: RiskEvent[] = [
  {
    id: 1,
    title: "Severe flooding near industrial corridor",
    category: "Natural disaster",
    location: "Rayong, Thailand",
    date: "Jun 18, 2025",
    severity: "High",
    source: "Regional Disaster Center",
    relevance: "Supplier A facility and inbound road access are within the monitored impact area.",
    time: "18 min ago",
    x: 73,
    y: 59,
  },
  {
    id: 2,
    title: "Port operations constrained by labor action",
    category: "Logistics",
    location: "Rotterdam, Netherlands",
    date: "Jun 18, 2025",
    severity: "Critical",
    source: "Port Authority Notice",
    relevance: "Three active shipments and two tier-one suppliers use this port.",
    time: "42 min ago",
    x: 49,
    y: 34,
  },
  {
    id: 3,
    title: "Export controls expanded for specialty metals",
    category: "Geopolitical",
    location: "Northern China",
    date: "Jun 17, 2025",
    severity: "High",
    source: "Trade Ministry Bulletin",
    relevance: "Potential lead-time increase for rare earth inputs used in electronics.",
    time: "3 hr ago",
    x: 78,
    y: 40,
  },
  {
    id: 4,
    title: "Drought conditions reduce crop outlook",
    category: "Agricultural",
    location: "Mato Grosso, Brazil",
    date: "Jun 17, 2025",
    severity: "Medium",
    source: "Agricultural Observatory",
    relevance: "Possible pricing pressure for bio-based polymers in Q3.",
    time: "5 hr ago",
    x: 35,
    y: 69,
  },
  {
    id: 5,
    title: "Regional health advisory issued",
    category: "Health",
    location: "West Africa",
    date: "Jun 16, 2025",
    severity: "Low",
    source: "Global Health Monitor",
    relevance: "No direct supplier exposure; monitoring workforce and border impacts.",
    time: "1 day ago",
    x: 48,
    y: 58,
  },
];

const categoryMeta: Record<EventType, { icon: typeof CloudRain; color: string }> = {
  "Natural disaster": { icon: CloudRain, color: "#2563eb" },
  Geopolitical: { icon: ShieldAlert, color: "#8b5cf6" },
  Logistics: { icon: Ship, color: "#e78b2f" },
  Agricultural: { icon: Leaf, color: "#2e9d68" },
  Health: { icon: Activity, color: "#d85858" },
};

const navItems: { id: Page; label: string; icon: typeof Activity }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "map", label: "Global Risk Map", icon: Globe2 },
  { id: "intelligence", label: "Risk Intelligence", icon: ShieldAlert },
  { id: "impact", label: "Supplier Impact", icon: Factory },
  { id: "verification", label: "Supplier Verification", icon: UserCheck },
  { id: "actions", label: "Action Center", icon: ClipboardList },
  { id: "reports", label: "Reports", icon: FileBarChart },
];

const managementItems: { id: Page; label: string; icon: typeof Activity }[] = [
  { id: "suppliers", label: "Supplier Network", icon: Users },
  { id: "materials", label: "Materials", icon: Boxes },
];

const suppliers = [
  {
    name: "Supplier A",
    initials: "SA",
    location: "Rayong, Thailand",
    tier: "Tier 1",
    materials: "Raw Material A",
    risk: "High" as Severity,
    score: 82,
    status: "Review required",
  },
  {
    name: "NordChem GmbH",
    initials: "NG",
    location: "Hamburg, Germany",
    tier: "Tier 1",
    materials: "Specialty Resin",
    risk: "High" as Severity,
    score: 76,
    status: "Monitoring",
  },
  {
    name: "Pacific Metals Co.",
    initials: "PM",
    location: "Tianjin, China",
    tier: "Tier 2",
    materials: "Rare Earth Alloy",
    risk: "Medium" as Severity,
    score: 61,
    status: "Monitoring",
  },
  {
    name: "Verde BioMaterials",
    initials: "VB",
    location: "Mato Grosso, Brazil",
    tier: "Tier 1",
    materials: "Bio Polymer",
    risk: "Medium" as Severity,
    score: 54,
    status: "Stable",
  },
  {
    name: "Atlas Components",
    initials: "AC",
    location: "Monterrey, Mexico",
    tier: "Tier 2",
    materials: "Precision Housing",
    risk: "Low" as Severity,
    score: 23,
    status: "Stable",
  },
];

const materials = [
  {
    name: "Raw Material A",
    category: "Industrial Input",
    suppliers: 2,
    coverage: 12,
    leadTime: 7,
    risk: "High" as Severity,
    trend: "+18%",
  },
  {
    name: "Specialty Resin",
    category: "Chemical",
    suppliers: 3,
    coverage: 18,
    leadTime: 14,
    risk: "High" as Severity,
    trend: "+9%",
  },
  {
    name: "Rare Earth Alloy",
    category: "Metal",
    suppliers: 4,
    coverage: 31,
    leadTime: 24,
    risk: "Medium" as Severity,
    trend: "+6%",
  },
  {
    name: "Bio Polymer",
    category: "Agricultural",
    suppliers: 2,
    coverage: 26,
    leadTime: 18,
    risk: "Medium" as Severity,
    trend: "+4%",
  },
  {
    name: "Precision Housing",
    category: "Component",
    suppliers: 6,
    coverage: 45,
    leadTime: 20,
    risk: "Low" as Severity,
    trend: "−2%",
  },
];

function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function SeverityBadge({ severity }: { severity: Severity }) {
  return <span className={`severity severity-${severity.toLowerCase()}`}>{severity}</span>;
}

function SimulationLabel() {
  return (
    <div className="simulation-label">
      <Sparkles size={14} />
      SIMULATION — NOT ACTUAL CPF DATA
    </div>
  );
}

function Topbar({
  onMenu,
  search,
  onSearch,
  onNavigate,
  onSupplierPortal,
}: {
  onMenu: () => void;
  search: string;
  onSearch: (value: string) => void;
  onNavigate: (page: Page) => void;
  onSupplierPortal: () => void;
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation">
        <Menu size={20} />
      </button>
      <div className="global-search">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onNavigate("intelligence");
          }}
          placeholder="Search events, suppliers, materials..."
          aria-label="Global search"
        />
        <kbd>⌘ K</kbd>
      </div>
      <div className="top-actions">
        <div className="system-status">
          <span />
          Monitoring live
        </div>
        <button
          className="icon-button notification-button"
          aria-label="Notifications"
          onClick={() => setNotificationsOpen((value) => !value)}
        >
          <Bell size={19} />
          <i>3</i>
        </button>
        {notificationsOpen && (
          <div className="notification-popover">
            <div className="popover-heading">
              <strong>Notifications</strong>
              <button onClick={() => setNotificationsOpen(false)}>
                <X size={16} />
              </button>
            </div>
            {[
              ["Critical port alert", "Rotterdam operations constrained", "42 min", "intelligence"],
              [
                "Supplier exposure updated",
                "Supplier A risk score increased to 82",
                "1 hr",
                "impact",
              ],
              ["Weekly brief ready", "12 events require your review", "Today", "reports"],
            ].map((item, index) => (
              <button
                className="notification-item"
                key={item[0]}
                onClick={() => {
                  onNavigate(item[3] as Page);
                  setNotificationsOpen(false);
                }}
              >
                <span className={index === 0 ? "urgent" : ""} />
                <div>
                  <strong>{item[0]}</strong>
                  <p>{item[1]}</p>
                </div>
                <small>{item[2]}</small>
              </button>
            ))}
            <button
              className="notification-footer"
              onClick={() => {
                onNavigate("intelligence");
                setNotificationsOpen(false);
              }}
            >
              View all notifications
            </button>
          </div>
        )}
        <div className="top-divider" />
        <button
          className="profile"
          onClick={onSupplierPortal}
          title="Open Supplier Portal demonstration"
        >
          <span className="avatar">PT</span>
          <span className="profile-copy">
            <strong>Procurement Team</strong>
            <small>Global Operations · Switch portal</small>
          </span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}

function Sidebar({
  currentPage,
  setPage,
  open,
  onClose,
  collapsed,
  onCollapse,
}: {
  currentPage: Page;
  setPage: (page: Page) => void;
  open: boolean;
  onClose: () => void;
  collapsed: boolean;
  onCollapse: () => void;
}) {
  return (
    <>
      {open && <button className="sidebar-scrim" onClick={onClose} aria-label="Close navigation" />}
      <aside
        className={`sidebar ${open ? "sidebar-open" : ""} ${collapsed ? "sidebar-collapsed" : ""}`}
      >
        <div className="brand">
          <div className="brand-mark">
            <span />
            <span />
            <span />
          </div>
          {!collapsed && (
            <div>
              <strong>NexSignal</strong>
              <small>RISK INTELLIGENCE</small>
            </div>
          )}
          <button className="sidebar-close" onClick={onClose} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>
        <nav>
          {!collapsed && <div className="nav-label">WORKSPACE</div>}
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              currentPage === item.id ||
              (currentPage === "detail" && item.id === "intelligence") ||
              (currentPage === "approval" && item.id === "actions");
            return (
              <button
                key={item.id}
                className={`nav-item ${active ? "active" : ""}`}
                onClick={() => {
                  setPage(item.id);
                  onClose();
                }}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={19} />
                {!collapsed && <span>{item.label}</span>}
                {!collapsed && item.id === "intelligence" && <b>8</b>}
              </button>
            );
          })}
          {!collapsed && <div className="nav-label nav-label-spaced">MANAGEMENT</div>}
          {managementItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${currentPage === item.id ? "active" : ""}`}
                title={collapsed ? item.label : undefined}
                onClick={() => {
                  setPage(item.id);
                  onClose();
                }}
              >
                <Icon size={19} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          {!collapsed && (
            <div className="insight-card">
              <div className="insight-icon">
                <Sparkles size={16} />
              </div>
              <strong>Weekly risk brief</strong>
              <p>Your new intelligence brief is ready to review.</p>
              <button>
                View brief <ArrowRight size={14} />
              </button>
            </div>
          )}
          <button
            className={`nav-item ${currentPage === "settings" ? "active" : ""}`}
            title={collapsed ? "Settings" : undefined}
            onClick={() => {
              setPage("settings");
              onClose();
            }}
          >
            <Settings size={19} />
            {!collapsed && <span>Settings</span>}
          </button>
          <button className="nav-item" title={collapsed ? "Help & Support" : undefined}>
            <CircleHelp size={19} />
            {!collapsed && <span>Help & Support</span>}
          </button>
          <button className="collapse-button" onClick={onCollapse}>
            <PanelLeftClose size={17} />
            {!collapsed && "Collapse sidebar"}
          </button>
        </div>
      </aside>
    </>
  );
}

function MetricCard({
  label,
  value,
  change,
  trend,
  icon,
  tone,
}: {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: ReactNode;
  tone: string;
}) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <div className={`metric-icon ${tone}`}>{icon}</div>
        <MoreHorizontal size={18} />
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-bottom">
        <strong>{value}</strong>
        <span className={`metric-change ${trend}`}>
          {trend === "up" ? (
            <TrendingUp size={14} />
          ) : trend === "down" ? (
            <TrendingDown size={14} />
          ) : null}
          {change}
        </span>
      </div>
    </div>
  );
}

function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-header">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action && <div className="page-actions">{action}</div>}
    </div>
  );
}

function PanelHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="panel-header">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function WorldMap({
  selected,
  onSelect,
  compact = false,
  events = riskEvents,
}: {
  selected?: RiskEvent | null;
  onSelect?: (event: RiskEvent) => void;
  compact?: boolean;
  events?: RiskEvent[];
}) {
  return (
    <div className={`world-map ${compact ? "compact-map" : ""}`}>
      <svg
        className="map-art"
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        aria-label="Global risk event map"
      >
        <g className="map-grid">
          {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
            <line key={`x${x}`} x1={x} y1="0" x2={x} y2="500" />
          ))}
          {[100, 200, 300, 400].map((y) => (
            <line key={`y${y}`} x1="0" y1={y} x2="1000" y2={y} />
          ))}
        </g>
        <g className="continents">
          <path d="M58 88L112 52l87 4 63 39 56 4 37 34-23 38-42 2-18 42-33 24-10 48-33-14-9-48-31-19-29-50-53-23z" />
          <path d="M244 285l56 18 38 50-11 64-39 72-31-32-6-64-32-45z" />
          <path d="M423 97l65-32 69 16 33 39 62-14 92 21 81 45-19 48-72-5-37 31-63-17-37 16-34-22-58 13-44-37-31-7-21-46z" />
          <path d="M497 233l77 0 52 49-11 82-44 82-35-12-17-70-39-64z" />
          <path d="M770 332l71-18 69 38-22 56-67 23-54-37z" />
          <path d="M873 214l22-8 18 16-25 13z" />
        </g>
        <path className="route-line" d="M300 197 C430 110 595 160 730 295" />
        <path className="route-line route-line-two" d="M520 350 C620 310 720 320 830 370" />
      </svg>
      {events.map((event) => {
        const meta = categoryMeta[event.category];
        const Icon = meta.icon;
        return (
          <button
            key={event.id}
            className={`map-marker ${selected?.id === event.id ? "selected" : ""}`}
            style={
              {
                left: `${event.x}%`,
                top: `${event.y}%`,
                "--marker": meta.color,
              } as React.CSSProperties
            }
            onClick={() => onSelect?.(event)}
            title={event.title}
          >
            <span className="marker-pulse" />
            <span className="marker-core">
              <Icon size={compact ? 12 : 14} />
            </span>
          </button>
        );
      })}
      <div className="map-legend">
        {Object.entries(categoryMeta).map(([label, meta]) => (
          <span key={label}>
            <i style={{ background: meta.color }} />
            {label}
          </span>
        ))}
      </div>
      <div className="map-zoom">
        <button>+</button>
        <button>−</button>
      </div>
    </div>
  );
}

function TrendChart() {
  return (
    <div className="trend-chart">
      <div className="chart-y-labels">
        <span>30</span>
        <span>20</span>
        <span>10</span>
        <span>0</span>
      </div>
      <svg viewBox="0 0 600 190" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity=".22" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="chart-grid">
          <line x1="0" y1="20" x2="600" y2="20" />
          <line x1="0" y1="70" x2="600" y2="70" />
          <line x1="0" y1="120" x2="600" y2="120" />
          <line x1="0" y1="170" x2="600" y2="170" />
        </g>
        <path
          className="chart-area"
          d="M0 145 C45 135 54 108 95 120 S160 105 200 112 S260 55 300 74 S365 86 400 54 S460 72 500 45 S555 28 600 35 L600 190 L0 190Z"
        />
        <path
          className="chart-line"
          d="M0 145 C45 135 54 108 95 120 S160 105 200 112 S260 55 300 74 S365 86 400 54 S460 72 500 45 S555 28 600 35"
        />
        <circle cx="600" cy="35" r="5" />
      </svg>
      <div className="chart-x-labels">
        <span>Jun 12</span>
        <span>Jun 13</span>
        <span>Jun 14</span>
        <span>Jun 15</span>
        <span>Jun 16</span>
        <span>Jun 17</span>
        <span>Jun 18</span>
      </div>
    </div>
  );
}

function Overview({
  goTo,
  onSelect,
}: {
  goTo: (page: Page) => void;
  onSelect: (event: RiskEvent) => void;
}) {
  const [mapEvent, setMapEvent] = useState<RiskEvent | null>(riskEvents[0]);
  return (
    <>
      <PageHeader
        eyebrow="WEDNESDAY, JUNE 18"
        title="Good morning, Procurement Team"
        subtitle="Here’s what could impact your supply chain today."
        action={
          <>
            <button className="button secondary">
              <CalendarDays size={16} /> Last 7 days <ChevronDown size={14} />
            </button>
            <button className="button primary" onClick={() => goTo("intelligence")}>
              <ShieldAlert size={16} /> View all intelligence
            </button>
          </>
        }
      />
      <SimulationLabel />
      <div className="metrics-grid">
        <MetricCard
          label="Active Risk Events"
          value="24"
          change="+6 this week"
          trend="up"
          icon={<Activity size={21} />}
          tone="blue"
        />
        <MetricCard
          label="High-Risk Alerts"
          value="8"
          change="3 require review"
          trend="up"
          icon={<AlertTriangle size={21} />}
          tone="red"
        />
        <MetricCard
          label="Suppliers Potentially Affected"
          value="14"
          change="Across 9 regions"
          trend="neutral"
          icon={<Factory size={21} />}
          tone="gold"
        />
        <MetricCard
          label="Pending Supplier Responses"
          value="4"
          change="2 due today"
          trend="up"
          icon={<UserCheck size={21} />}
          tone="green"
        />
      </div>

      <div className="dashboard-main-grid">
        <section className="panel map-panel">
          <PanelHeader
            title="Global Risk Exposure"
            subtitle="Live external events connected to your supply network"
            action={
              <button className="text-button" onClick={() => goTo("map")}>
                Explore map <ArrowRight size={15} />
              </button>
            }
          />
          <WorldMap selected={mapEvent} onSelect={setMapEvent} compact />
          {mapEvent && (
            <button className="map-event-card" onClick={() => onSelect(mapEvent)}>
              <span
                className={`event-icon ${mapEvent.category === "Natural disaster" ? "blue" : "purple"}`}
              >
                {(() => {
                  const Icon = categoryMeta[mapEvent.category].icon;
                  return <Icon size={18} />;
                })()}
              </span>
              <span>
                <small>
                  {mapEvent.category} · {mapEvent.location}
                </small>
                <strong>{mapEvent.title}</strong>
              </span>
              <SeverityBadge severity={mapEvent.severity} />
              <ChevronRight size={18} />
            </button>
          )}
        </section>
        <section className="panel events-panel">
          <PanelHeader
            title="Recent Risk Events"
            subtitle="Prioritized by potential impact"
            action={
              <button className="icon-button">
                <MoreHorizontal size={18} />
              </button>
            }
          />
          <div className="event-list">
            {riskEvents.slice(0, 4).map((event) => {
              const Icon = categoryMeta[event.category].icon;
              return (
                <button className="event-row" key={event.id} onClick={() => onSelect(event)}>
                  <span
                    className="event-icon"
                    style={{
                      color: categoryMeta[event.category].color,
                      background: `${categoryMeta[event.category].color}12`,
                    }}
                  >
                    <Icon size={17} />
                  </span>
                  <span className="event-copy">
                    <strong>{event.title}</strong>
                    <small>
                      {event.location} · {event.time}
                    </small>
                  </span>
                  <SeverityBadge severity={event.severity} />
                </button>
              );
            })}
          </div>
          <button className="panel-footer-button" onClick={() => goTo("intelligence")}>
            View all risk events <ArrowRight size={15} />
          </button>
        </section>
      </div>

      <div className="dashboard-bottom-grid">
        <section className="panel trend-panel">
          <PanelHeader
            title="Risk Trend"
            subtitle="Detected events over the last 7 days"
            action={
              <div className="chart-legend">
                <span>
                  <i className="blue-dot" /> All events
                </span>
                <strong>+18%</strong>
              </div>
            }
          />
          <TrendChart />
        </section>
        <section className="panel exposure-panel">
          <PanelHeader
            title="Top Exposures"
            subtitle="Suppliers and materials requiring attention"
            action={
              <button className="text-button" onClick={() => goTo("impact")}>
                View analysis
              </button>
            }
          />
          <div className="tab-bar">
            <button className="active">Suppliers</button>
            <button>Materials</button>
          </div>
          {[
            ["Supplier A", "Thailand · Raw Material A", "High", "82"],
            ["NordChem GmbH", "Germany · Specialty Resin", "High", "76"],
            ["Pacific Metals Co.", "China · Rare Earth Alloy", "Medium", "61"],
          ].map((item, index) => (
            <div className="exposure-row" key={item[0]}>
              <span className="rank">{index + 1}</span>
              <span className="company-icon">
                <Building2 size={17} />
              </span>
              <span className="exposure-copy">
                <strong>{item[0]}</strong>
                <small>{item[1]}</small>
              </span>
              <span className="risk-score">
                <small>Risk score</small>
                <strong>{item[3]}</strong>
              </span>
              <SeverityBadge severity={item[2] as Severity} />
            </div>
          ))}
        </section>
      </div>
    </>
  );
}

function FilterSelect({ label }: { label: string }) {
  return (
    <button className="filter-select">
      {label}
      <ChevronDown size={14} />
    </button>
  );
}

function GlobalRiskMap({ onSelect }: { onSelect: (event: RiskEvent) => void }) {
  const [selected, setSelected] = useState<RiskEvent>(riskEvents[0]);
  const [category, setCategory] = useState<EventType | "All">("All");
  const filteredEvents =
    category === "All" ? riskEvents : riskEvents.filter((event) => event.category === category);

  return (
    <>
      <PageHeader
        eyebrow="GLOBAL MONITORING"
        title="Global Risk Map"
        subtitle="Explore disruptions and their proximity to your supply network."
        action={
          <button className="button secondary">
            <CalendarDays size={16} /> Last 30 days <ChevronDown size={14} />
          </button>
        }
      />
      <div className="map-filter-bar">
        <div className="filter-icon">
          <Filter size={17} />
          <span>Filters</span>
        </div>
        <div className="category-pills">
          {(["All", ...Object.keys(categoryMeta)] as (EventType | "All")[]).map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? "All events" : item}
            </button>
          ))}
        </div>
        <div className="filter-spacer" />
        <FilterSelect label="All countries" />
        <FilterSelect label="Any severity" />
      </div>
      <div className="full-map-shell">
        <WorldMap selected={selected} onSelect={setSelected} events={filteredEvents} />
        <aside className="map-detail-card">
          <button className="detail-close" aria-label="Close detail">
            <X size={17} />
          </button>
          <div className="map-detail-type">
            {(() => {
              const Icon = categoryMeta[selected.category].icon;
              return <Icon size={17} />;
            })()}
            {selected.category}
          </div>
          <h2>{selected.title}</h2>
          <div className="detail-location">
            <Globe2 size={16} /> {selected.location}
          </div>
          <div className="detail-rule" />
          <div className="detail-grid">
            <span>
              <small>Severity</small>
              <SeverityBadge severity={selected.severity} />
            </span>
            <span>
              <small>Detected</small>
              <strong>{selected.date}</strong>
            </span>
            <span>
              <small>Source</small>
              <strong>{selected.source}</strong>
            </span>
            <span>
              <small>Impact radius</small>
              <strong>65 km</strong>
            </span>
          </div>
          <div className="affected-area">
            <small>AFFECTED AREA</small>
            <div>
              <span style={{ width: "72%" }} />
            </div>
            <p>Industrial corridor and primary road network are within the monitored zone.</p>
          </div>
          <button className="button primary full-button" onClick={() => onSelect(selected)}>
            View risk detail <ArrowRight size={16} />
          </button>
        </aside>
        <div className="map-summary">
          <strong>{filteredEvents.length}</strong>
          <span>events in view</span>
          <i />
          <strong>14</strong>
          <span>suppliers nearby</span>
        </div>
      </div>
    </>
  );
}

function RiskIntelligence({
  query,
  onSelect,
  onAssess,
}: {
  query: string;
  onSelect: (event: RiskEvent) => void;
  onAssess: () => void;
}) {
  const [severity, setSeverity] = useState<"All" | Severity>("All");
  const [localQuery, setLocalQuery] = useState(query);
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [alertSaved, setAlertSaved] = useState(false);
  const filtered = useMemo(
    () =>
      riskEvents.filter((event) => {
        const matchesQuery = `${event.title} ${event.location} ${event.category}`
          .toLowerCase()
          .includes(localQuery.toLowerCase());
        return matchesQuery && (severity === "All" || event.severity === severity);
      }),
    [localQuery, severity],
  );
  return (
    <>
      <PageHeader
        eyebrow="MONITORING & ANALYSIS"
        title="Risk Intelligence"
        subtitle="Search and assess external events with potential supply chain relevance."
        action={
          <button className="button primary" onClick={() => setShowAlertForm(true)}>
            <Bell size={16} /> Create alert rule
          </button>
        }
      />
      <div className="intelligence-toolbar">
        <div className="local-search">
          <Search size={17} />
          <input
            placeholder="Search intelligence..."
            value={localQuery}
            onChange={(event) => setLocalQuery(event.target.value)}
          />
        </div>
        <FilterSelect label="Event type" />
        <div className="severity-filter">
          {(["All", "Critical", "High", "Medium", "Low"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setSeverity(item)}
              className={severity === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>
        <FilterSelect label="Date detected" />
      </div>
      <div className="results-heading">
        <span>
          <strong>{filtered.length}</strong> intelligence events
        </span>
        <button>
          Sort: Highest severity <ChevronDown size={14} />
        </button>
      </div>
      <section className="panel intelligence-table-panel">
        <div className="responsive-table">
          <table className="intelligence-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Location</th>
                <th>Date detected</th>
                <th>Severity</th>
                <th>Related suppliers</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((event) => {
                const Icon = categoryMeta[event.category].icon;
                const related =
                  event.id === 1 ? "Supplier A" : event.id < 4 ? "2 suppliers" : "None";
                return (
                  <tr key={event.id}>
                    <td>
                      <button className="intel-table-event" onClick={() => onSelect(event)}>
                        <span
                          style={{
                            color: categoryMeta[event.category].color,
                            background: `${categoryMeta[event.category].color}12`,
                          }}
                        >
                          <Icon size={17} />
                        </span>
                        <div>
                          <strong>{event.title}</strong>
                          <small>{event.source}</small>
                        </div>
                      </button>
                    </td>
                    <td>{event.category}</td>
                    <td>{event.location}</td>
                    <td>{event.date}</td>
                    <td>
                      <SeverityBadge severity={event.severity} />
                    </td>
                    <td>
                      <button
                        className="related-supplier-button"
                        onClick={event.id === 1 ? onAssess : undefined}
                      >
                        {related}
                      </button>
                    </td>
                    <td>
                      <span
                        className={`event-status ${event.id === 1 ? "assessing" : "monitoring"}`}
                      >
                        <i />
                        {event.id === 1 ? "Assessing impact" : "Monitoring"}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button title="View event details" onClick={() => onSelect(event)}>
                          <FileText size={15} />
                        </button>
                        <button title="Start impact assessment" onClick={onAssess}>
                          <ClipboardList size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="empty-state">
            <Search size={32} />
            <h2>No matching intelligence</h2>
            <p>Try broadening your search or severity filter.</p>
          </div>
        )}
      </section>
      {alertSaved && (
        <div className="toast-message">
          <Check size={16} />
          Alert rule created successfully
          <button onClick={() => setAlertSaved(false)}>
            <X size={14} />
          </button>
        </div>
      )}
      {showAlertForm && (
        <div className="modal-backdrop" onMouseDown={() => setShowAlertForm(false)}>
          <form
            className="modal-card"
            onMouseDown={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault();
              setShowAlertForm(false);
              setAlertSaved(true);
            }}
          >
            <div className="modal-heading">
              <div>
                <small>MONITORING RULE</small>
                <h2>Create alert rule</h2>
                <p>Get notified when new intelligence matches your criteria.</p>
              </div>
              <button type="button" className="icon-button" onClick={() => setShowAlertForm(false)}>
                <X size={17} />
              </button>
            </div>
            <label>
              Rule name
              <input required defaultValue="High impact supply events" />
            </label>
            <div className="form-row">
              <label>
                Minimum severity
                <select defaultValue="High">
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </label>
              <label>
                Event type
                <select defaultValue="All events">
                  <option>All events</option>
                  {Object.keys(categoryMeta).map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Notify
              <select defaultValue="Immediately">
                <option>Immediately</option>
                <option>Daily digest</option>
                <option>Weekly digest</option>
              </select>
            </label>
            <div className="modal-actions">
              <button
                type="button"
                className="button secondary"
                onClick={() => setShowAlertForm(false)}
              >
                Cancel
              </button>
              <button className="button primary" type="submit">
                <Bell size={15} /> Create alert rule
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

function RelationshipFlow() {
  const items = [
    {
      icon: CloudRain,
      label: "External event",
      title: "Regional Flood",
      sub: "Rayong, Thailand",
      tone: "blue",
    },
    {
      icon: Factory,
      label: "Affected supplier",
      title: "Supplier A",
      sub: "Tier 1 · Active",
      tone: "purple",
    },
    {
      icon: Boxes,
      label: "Raw material",
      title: "Raw Material A",
      sub: "Critical input",
      tone: "gold",
    },
    {
      icon: AlertTriangle,
      label: "Business impact",
      title: "Production delay",
      sub: "Potential · High",
      tone: "red",
    },
  ];
  return (
    <div className="relationship-flow">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <div className="flow-wrap" key={item.label}>
            <div className="flow-node">
              <span className={`flow-icon ${item.tone}`}>
                <Icon size={21} />
              </span>
              <small>{item.label}</small>
              <strong>{item.title}</strong>
              <p>{item.sub}</p>
            </div>
            {index < items.length - 1 && (
              <div className="flow-arrow">
                <span />
                <ChevronRight size={18} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SupplierImpact({
  onSelect,
  goTo,
}: {
  onSelect: (event: RiskEvent) => void;
  goTo: (page: Page) => void;
}) {
  return (
    <>
      <PageHeader
        eyebrow="CONNECTED INTELLIGENCE"
        title="Supplier Impact Analysis"
        subtitle="Understand how external disruptions connect to your suppliers, materials, and operations."
        action={
          <button
            className="button secondary"
            onClick={() =>
              downloadCsv("nexsignal-impact-analysis.csv", [
                [
                  "Supplier",
                  "Location",
                  "Material",
                  "Inventory coverage",
                  "Expected delivery",
                  "Risk",
                ],
                ["Supplier A", "Rayong, Thailand", "Raw Material A", "12 days", "7 days", "High"],
              ])
            }
          >
            <PackageSearch size={16} /> Export analysis
          </button>
        }
      />
      <SimulationLabel />
      <section className="impact-hero panel">
        <div className="impact-hero-top">
          <div className="event-summary">
            <span className="event-icon blue">
              <CloudRain size={21} />
            </span>
            <div>
              <div className="intel-kicker">
                <span>Natural disaster</span>
                <i />
                Detected 18 min ago
              </div>
              <h2>Severe flooding near industrial corridor</h2>
              <p>
                <Globe2 size={14} /> Rayong, Thailand
              </p>
            </div>
          </div>
          <div className="impact-score">
            <small>POTENTIAL DISRUPTION</small>
            <SeverityBadge severity="High" />
            <strong>
              82<span>/100</span>
            </strong>
          </div>
        </div>
        <div className="impact-banner">
          <CircleCheck size={18} />
          <span>
            <strong>Supplier response received</strong>Supplier A confirmed partial disruption and a
            potential delivery delay of up to 5 days.
          </span>
          <SourceTag type="supplier" />
          <button onClick={() => onSelect(riskEvents[0])}>
            Review event <ArrowRight size={14} />
          </button>
        </div>
      </section>
      <section className="panel relationship-panel">
        <PanelHeader
          title="Impact Relationship"
          subtitle="How this external event may connect to business operations"
        />
        <RelationshipFlow />
      </section>
      <div className="impact-grid">
        <section className="panel supplier-profile">
          <PanelHeader
            title="Affected Supplier"
            action={
              <button className="text-button" onClick={() => goTo("suppliers")}>
                View profile <ArrowRight size={14} />
              </button>
            }
          />
          <div className="supplier-heading">
            <span className="supplier-logo">SA</span>
            <span>
              <h3>Supplier A</h3>
              <p>Industrial components · Tier 1</p>
            </span>
            <SeverityBadge severity="High" />
          </div>
          <div className="info-list">
            <div>
              <small>Operating location</small>
              <strong>Rayong, Thailand</strong>
            </div>
            <div>
              <small>Distance from event</small>
              <strong>24 km</strong>
            </div>
            <div>
              <small>Related material</small>
              <strong>Raw Material A</strong>
            </div>
            <div>
              <small>Supplier status</small>
              <strong className="status-ok">
                <i /> Active
              </strong>
            </div>
          </div>
        </section>
        <section className="panel delivery-profile">
          <PanelHeader title="Delivery & Inventory" subtitle="Company data snapshot" />
          <div className="coverage-stat">
            <div>
              <small>INVENTORY COVERAGE</small>
              <strong>
                12 <span>days</span>
              </strong>
            </div>
            <div className="coverage-ring">
              <span>12</span>
              <small>DAYS</small>
            </div>
            <div>
              <small>EXPECTED DELIVERY</small>
              <strong>
                7 <span>days</span>
              </strong>
            </div>
          </div>
          <div className="coverage-bar">
            <span style={{ width: "58%" }} />
          </div>
          <p className="coverage-note">
            <Check size={15} /> Current inventory may provide a 5-day buffer beyond the expected
            delivery date.
          </p>
        </section>
        <section className="panel action-profile">
          <PanelHeader title="Recommended Next Action" subtitle="Decision support for your team" />
          <div className="next-action">
            <span>01</span>
            <div>
              <strong>Verify delivery status with Supplier A</strong>
              <p>Confirm whether the flood has affected facility operations or transport access.</p>
            </div>
          </div>
          <button className="button primary full-button" onClick={() => onSelect(riskEvents[0])}>
            Open action checklist <ArrowRight size={15} />
          </button>
          <p className="human-note">
            Recommendations support human review and do not execute procurement decisions.
          </p>
        </section>
      </div>
    </>
  );
}

function SupplierNetwork({ goTo }: { goTo: (page: Page) => void }) {
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState<"All" | Severity>("All");
  const filtered = suppliers.filter(
    (supplier) =>
      `${supplier.name} ${supplier.location} ${supplier.materials}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (risk === "All" || supplier.risk === risk),
  );

  return (
    <>
      <PageHeader
        eyebrow="SUPPLY NETWORK"
        title="Supplier Network"
        subtitle="Monitor supplier exposure, connected materials, and current risk status."
        action={
          <button
            className="button secondary"
            onClick={() =>
              downloadCsv("nexsignal-suppliers.csv", [
                ["Supplier", "Location", "Tier", "Materials", "Risk", "Score", "Status"],
                ...suppliers.map((supplier) => [
                  supplier.name,
                  supplier.location,
                  supplier.tier,
                  supplier.materials,
                  supplier.risk,
                  supplier.score,
                  supplier.status,
                ]),
              ])
            }
          >
            <Download size={16} /> Export suppliers
          </button>
        }
      />
      <SimulationLabel />
      <div className="management-metrics">
        <MetricCard
          label="Monitored Suppliers"
          value="128"
          change="Across 31 countries"
          trend="neutral"
          icon={<Factory size={21} />}
          tone="blue"
        />
        <MetricCard
          label="High-Risk Suppliers"
          value="14"
          change="+3 this week"
          trend="up"
          icon={<AlertTriangle size={21} />}
          tone="red"
        />
        <MetricCard
          label="Tier-One Coverage"
          value="96%"
          change="+4% this quarter"
          trend="down"
          icon={<Users size={21} />}
          tone="green"
        />
      </div>
      <section className="panel data-panel">
        <div className="data-toolbar">
          <div className="local-search">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search suppliers or locations..."
            />
          </div>
          <div className="severity-filter">
            {(["All", "Critical", "High", "Medium", "Low"] as const).map((item) => (
              <button
                key={item}
                className={risk === item ? "active" : ""}
                onClick={() => setRisk(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="record-count">{filtered.length} suppliers shown</span>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Location</th>
                <th>Tier</th>
                <th>Connected material</th>
                <th>Risk score</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((supplier) => (
                <tr key={supplier.name}>
                  <td>
                    <div className="table-entity">
                      <span>{supplier.initials}</span>
                      <strong>{supplier.name}</strong>
                    </div>
                  </td>
                  <td>{supplier.location}</td>
                  <td>{supplier.tier}</td>
                  <td>{supplier.materials}</td>
                  <td>
                    <div className="score-cell">
                      <strong>{supplier.score}</strong>
                      <span>
                        <i style={{ width: `${supplier.score}%` }} />
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-chip ${supplier.status === "Stable" ? "stable" : ""}`}>
                      <i />
                      {supplier.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="icon-button"
                      aria-label={`View ${supplier.name}`}
                      onClick={() => goTo(supplier.name === "Supplier A" ? "impact" : "suppliers")}
                    >
                      <ChevronRight size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function MaterialsPage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"risk" | "coverage">("risk");
  const sortedMaterials = [...materials]
    .filter((material) =>
      `${material.name} ${material.category}`.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) =>
      sort === "coverage"
        ? a.coverage - b.coverage
        : ["Critical", "High", "Medium", "Low"].indexOf(a.risk) -
          ["Critical", "High", "Medium", "Low"].indexOf(b.risk),
    );

  return (
    <>
      <PageHeader
        eyebrow="MATERIAL EXPOSURE"
        title="Materials"
        subtitle="Track inventory coverage, lead times, and external risk across critical inputs."
        action={
          <button
            className="button secondary"
            onClick={() =>
              downloadCsv("nexsignal-materials.csv", [
                ["Material", "Category", "Suppliers", "Coverage days", "Lead time", "Risk"],
                ...materials.map((material) => [
                  material.name,
                  material.category,
                  material.suppliers,
                  material.coverage,
                  material.leadTime,
                  material.risk,
                ]),
              ])
            }
          >
            <Download size={16} /> Export materials
          </button>
        }
      />
      <SimulationLabel />
      <div className="material-summary-grid">
        <section className="panel material-risk-summary">
          <div className="metric-icon red">
            <AlertTriangle size={21} />
          </div>
          <div>
            <small>MATERIALS AT RISK</small>
            <strong>7</strong>
            <p>2 require immediate review</p>
          </div>
        </section>
        <section className="panel material-risk-summary">
          <div className="metric-icon gold">
            <Boxes size={21} />
          </div>
          <div>
            <small>LOWEST COVERAGE</small>
            <strong>12 days</strong>
            <p>Raw Material A</p>
          </div>
        </section>
        <section className="panel material-risk-summary">
          <div className="metric-icon blue">
            <Route size={21} />
          </div>
          <div>
            <small>AVERAGE LEAD TIME</small>
            <strong>18 days</strong>
            <p>Across critical materials</p>
          </div>
        </section>
      </div>
      <section className="panel data-panel">
        <div className="data-toolbar">
          <div className="local-search">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search materials..."
            />
          </div>
          <div className="sort-toggle">
            <span>Sort by</span>
            <button className={sort === "risk" ? "active" : ""} onClick={() => setSort("risk")}>
              Risk
            </button>
            <button
              className={sort === "coverage" ? "active" : ""}
              onClick={() => setSort("coverage")}
            >
              Coverage
            </button>
          </div>
          <span className="record-count">{sortedMaterials.length} materials shown</span>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>Material</th>
                <th>Category</th>
                <th>Suppliers</th>
                <th>Inventory coverage</th>
                <th>Lead time</th>
                <th>Cost trend</th>
                <th>Risk</th>
              </tr>
            </thead>
            <tbody>
              {sortedMaterials.map((material) => (
                <tr key={material.name}>
                  <td>
                    <div className="table-entity material">
                      <span>
                        <Boxes size={16} />
                      </span>
                      <strong>{material.name}</strong>
                    </div>
                  </td>
                  <td>{material.category}</td>
                  <td>{material.suppliers} active</td>
                  <td>
                    <div className="coverage-cell">
                      <strong>{material.coverage} days</strong>
                      <span>
                        <i style={{ width: `${Math.min(material.coverage * 2, 100)}%` }} />
                      </span>
                    </div>
                  </td>
                  <td>{material.leadTime} days</td>
                  <td
                    className={material.trend.startsWith("+") ? "trend-up-cell" : "trend-down-cell"}
                  >
                    {material.trend}
                  </td>
                  <td>
                    <SeverityBadge severity={material.risk} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function ReportsPage() {
  const [generated, setGenerated] = useState<string | null>(null);
  const [schedules, setSchedules] = useState([true, true, false]);
  const reportData: [string, string, string, typeof Activity][] = [
    [
      "Executive Risk Brief",
      "Weekly summary of global events and business exposure",
      "Updated today",
      ClipboardList,
    ],
    [
      "Supplier Exposure Report",
      "Supplier-level risk, connected events, and recommended actions",
      "Updated 18 min ago",
      Factory,
    ],
    [
      "Material Availability Report",
      "Inventory coverage and lead-time risk across critical inputs",
      "Updated 2 hr ago",
      Boxes,
    ],
  ];

  const exportReport = (name: string) => {
    downloadCsv(`${name.toLowerCase().replaceAll(" ", "-")}.csv`, [
      ["NexSignal report", name],
      ["Generated", new Date().toLocaleString()],
      ["Active events", 24],
      ["High-risk alerts", 8],
      ["Potentially affected suppliers", 14],
      ["Materials at risk", 7],
    ]);
    setGenerated(name);
  };

  return (
    <>
      <PageHeader
        eyebrow="DECISION SUPPORT"
        title="Reports"
        subtitle="Generate and export intelligence summaries for procurement and leadership teams."
        action={
          <button className="button primary" onClick={() => exportReport("Custom Risk Report")}>
            <FileBarChart size={16} /> Generate report
          </button>
        }
      />
      <SimulationLabel />
      <div className="report-grid">
        {reportData.map(([name, description, updated, Icon]) => (
          <section className="panel report-card" key={name}>
            <div className="report-card-top">
              <span>
                <Icon size={21} />
              </span>
              <button className="icon-button" aria-label={`More options for ${name}`}>
                <MoreHorizontal size={17} />
              </button>
            </div>
            <h2>{name}</h2>
            <p>{description}</p>
            <div className="report-card-footer">
              <small>
                <CalendarDays size={13} /> {updated}
              </small>
              <button className="text-button" onClick={() => exportReport(name)}>
                <Download size={14} /> Export CSV
              </button>
            </div>
          </section>
        ))}
      </div>
      <div className="reports-layout">
        <section className="panel report-preview">
          <PanelHeader
            title="Risk Overview"
            subtitle="Executive snapshot · Last 30 days"
            action={<span className="report-period">Jun 1 — Jun 30</span>}
          />
          <div className="report-stat-row">
            <div>
              <small>SUPPLIER RESPONSE RATE</small>
              <strong>83%</strong>
              <span className="positive">+7%</span>
            </div>
            <div>
              <small>AVG. RESPONSE TIME</small>
              <strong>4.2h</strong>
              <span className="positive">−38m</span>
            </div>
            <div>
              <small>AFFECTED SUPPLIERS</small>
              <strong>14</strong>
              <span className="negative">+3</span>
            </div>
            <div>
              <small>ACTIONS RESOLVED</small>
              <strong>64%</strong>
              <span className="positive">+9%</span>
            </div>
          </div>
          <div className="report-chart">
            <div className="report-bars">
              {[38, 52, 43, 68, 57, 76, 62, 88, 72, 93, 81, 70].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="report-axis">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>
        </section>
        <section className="panel scheduled-reports">
          <PanelHeader title="Scheduled Reports" subtitle="Automated delivery to your team" />
          {[
            ["Weekly procurement brief", "Every Monday · 08:00"],
            ["High-risk supplier digest", "Daily · 17:00"],
            ["Material exposure summary", "First day of month"],
          ].map(([name, schedule], index) => (
            <div className="schedule-row" key={name}>
              <span className="schedule-icon">
                <CalendarDays size={16} />
              </span>
              <div>
                <strong>{name}</strong>
                <small>{schedule}</small>
              </div>
              <button
                className={`toggle-switch ${schedules[index] ? "active" : ""}`}
                aria-label={`Toggle ${name}`}
                aria-pressed={schedules[index]}
                onClick={() =>
                  setSchedules((current) =>
                    current.map((value, itemIndex) => (itemIndex === index ? !value : value)),
                  )
                }
              >
                <span />
              </button>
            </div>
          ))}
        </section>
      </div>
      {generated && (
        <div className="toast-message">
          <Check size={16} />
          {generated} exported successfully
          <button onClick={() => setGenerated(null)}>
            <X size={14} />
          </button>
        </div>
      )}
    </>
  );
}

type VerificationStatus = "Response received" | "Awaiting response" | "No response";

const verificationRequests = [
  {
    id: "VR-2025-0618",
    supplier: "Supplier A",
    event: "Severe flooding near industrial corridor",
    material: "Raw Material A",
    sent: "Jun 18, 09:12",
    deadline: "Jun 19, 17:00",
    status: "Response received" as VerificationStatus,
    notification: "Delivered",
    response: "Delivery may be delayed by 5 days",
  },
  {
    id: "VR-2025-0617",
    supplier: "NordChem GmbH",
    event: "Port operations constrained by labor action",
    material: "Specialty Resin",
    sent: "Jun 18, 08:44",
    deadline: "Jun 19, 12:00",
    status: "Awaiting response" as VerificationStatus,
    notification: "Opened",
    response: "Not yet verified",
  },
  {
    id: "VR-2025-0615",
    supplier: "Pacific Metals Co.",
    event: "Export controls expanded for specialty metals",
    material: "Rare Earth Alloy",
    sent: "Jun 17, 14:20",
    deadline: "Jun 18, 14:20",
    status: "No response" as VerificationStatus,
    notification: "Delivered",
    response: "No response does not indicate disruption",
  },
];

function SourceTag({ type }: { type: "supplier" | "company" | "estimate" | "unverified" }) {
  const labels = {
    supplier: "Confirmed by Supplier",
    company: "Company Systems",
    estimate: "Estimated by NexSignal",
    unverified: "Not Yet Verified",
  };
  return <span className={`source-tag source-${type}`}>{labels[type]}</span>;
}

function VerificationCenter({ onOpenImpact }: { onOpenImpact: () => void }) {
  const [filter, setFilter] = useState<"All" | VerificationStatus>("All");
  const [reminders, setReminders] = useState<string[]>([]);
  const rows = verificationRequests.filter(
    (request) => filter === "All" || request.status === filter,
  );

  return (
    <>
      <PageHeader
        eyebrow="AUTOMATED SUPPLIER VERIFICATION"
        title="Supplier Verification Center"
        subtitle="Track automatically generated verification requests without assuming supplier disruption."
        action={
          <button className="button secondary">
            <RefreshCw size={16} /> Sync responses
          </button>
        }
      />
      <SimulationLabel />
      <div className="verification-metrics">
        <MetricCard
          label="Verification Requests"
          value="12"
          change="Last 30 days"
          trend="neutral"
          icon={<Send size={21} />}
          tone="blue"
        />
        <MetricCard
          label="Awaiting Responses"
          value="4"
          change="2 due today"
          trend="up"
          icon={<ClockIcon />}
          tone="gold"
        />
        <MetricCard
          label="Response Rate"
          value="83%"
          change="+7% this month"
          trend="down"
          icon={<UserCheck size={21} />}
          tone="green"
        />
        <MetricCard
          label="Average Response Time"
          value="4.2h"
          change="−38 min"
          trend="down"
          icon={<Activity size={21} />}
          tone="blue"
        />
      </div>
      <section className="panel verification-workflow">
        <PanelHeader
          title="Automated Verification Workflow"
          subtitle="NexSignal coordinates the request; suppliers provide the verified information"
        />
        <div className="workflow-steps">
          {[
            [Globe2, "1. Detect", "External event identified"],
            [Link2, "2. Connect", "Supplier location matched"],
            [Send, "3. Verify", "Request automatically sent"],
            [UserCheck, "4. Respond", "Supplier submits status"],
            [ClipboardList, "5. Assess", "Procurement reviews impact"],
          ].map(([Icon, title, copy], index) => {
            const WorkflowIcon = Icon as typeof Activity;
            return (
              <div className="workflow-step" key={String(title)}>
                <span>
                  <WorkflowIcon size={18} />
                </span>
                <div>
                  <strong>{String(title)}</strong>
                  <small>{String(copy)}</small>
                </div>
                {index < 4 && <ChevronRight size={16} />}
              </div>
            );
          })}
        </div>
      </section>
      <section className="panel data-panel verification-table">
        <div className="data-toolbar">
          <div className="filter-icon">
            <Filter size={16} /> Request status
          </div>
          <div className="severity-filter">
            {(["All", "Response received", "Awaiting response", "No response"] as const).map(
              (item) => (
                <button
                  key={item}
                  className={filter === item ? "active" : ""}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ),
            )}
          </div>
          <span className="record-count">{rows.length} requests</span>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>Request</th>
                <th>Supplier / Material</th>
                <th>Notification</th>
                <th>Response deadline</th>
                <th>Verification status</th>
                <th>Latest response</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((request) => (
                <tr key={request.id}>
                  <td>
                    <strong className="request-id">{request.id}</strong>
                    <small className="table-sub">{request.event}</small>
                  </td>
                  <td>
                    <strong className="table-main">{request.supplier}</strong>
                    <small className="table-sub">{request.material}</small>
                  </td>
                  <td>
                    <span className="delivery-status">
                      <Check size={13} />
                      {request.notification}
                    </span>
                    <small className="table-sub">Sent {request.sent}</small>
                  </td>
                  <td>{request.deadline}</td>
                  <td>
                    <span
                      className={`verification-status status-${request.status.toLowerCase().replaceAll(" ", "-")}`}
                    >
                      <i />
                      {request.status}
                    </span>
                  </td>
                  <td>
                    <span className="response-copy">{request.response}</span>
                  </td>
                  <td>
                    {request.status === "Response received" ? (
                      <button className="text-button" onClick={onOpenImpact}>
                        Assess <ChevronRight size={14} />
                      </button>
                    ) : (
                      <button
                        className="text-button"
                        disabled={reminders.includes(request.id)}
                        onClick={() => setReminders((current) => [...current, request.id])}
                      >
                        {reminders.includes(request.id) ? "Reminder sent" : "Send reminder"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="verification-note">
          <CircleHelp size={15} />
          <span>
            <strong>Important:</strong> “No Response” means the supplier has not submitted
            verification. It does not mean the supplier is disrupted.
          </span>
        </div>
      </section>
    </>
  );
}

function ClockIcon() {
  return <History size={21} />;
}

type ActionStatus =
  | "New Alert"
  | "Under Investigation"
  | "Waiting for Supplier"
  | "Action Required"
  | "Awaiting Approval"
  | "Approved"
  | "In Progress"
  | "Resolved";

function ActionCenter({
  onApprove,
  onOpenEvent,
}: {
  onApprove: () => void;
  onOpenEvent: () => void;
}) {
  const [status, setStatus] = useState<"All" | ActionStatus>("All");
  const actionItems = [
    {
      priority: "High" as Severity,
      event: "Severe flooding near industrial corridor",
      supplier: "Supplier A",
      material: "Raw Material A",
      action: "Review inventory and approved alternative suppliers",
      owner: "Maria K.",
      status: "Awaiting Approval" as ActionStatus,
    },
    {
      priority: "Critical" as Severity,
      event: "Port operations constrained by labor action",
      supplier: "NordChem GmbH",
      material: "Specialty Resin",
      action: "Evaluate alternative transportation routes",
      owner: "James L.",
      status: "Waiting for Supplier" as ActionStatus,
    },
    {
      priority: "Medium" as Severity,
      event: "Export controls expanded for specialty metals",
      supplier: "Pacific Metals Co.",
      material: "Rare Earth Alloy",
      action: "Confirm latest delivery schedule",
      owner: "Ari R.",
      status: "Under Investigation" as ActionStatus,
    },
  ];
  const visible = actionItems.filter((item) => status === "All" || item.status === status);

  return (
    <>
      <PageHeader
        eyebrow="HUMAN-CONTROLLED RESPONSE"
        title="Procurement Action Center"
        subtitle="Review recommendations, assign owners, and route response plans for human approval."
        action={
          <button className="button secondary">
            <Download size={16} /> Export action log
          </button>
        }
      />
      <SimulationLabel />
      <div className="action-summary">
        {[
          ["Action Required", "5", "#d95358"],
          ["Awaiting Approval", "3", "#c48a2c"],
          ["In Progress", "7", "#2563eb"],
          ["Resolved This Month", "18", "#2d9369"],
        ].map(([label, value, color]) => (
          <div className="panel action-summary-card" key={label}>
            <i style={{ background: color }} />
            <span>
              <small>{label}</small>
              <strong>{value}</strong>
            </span>
          </div>
        ))}
      </div>
      <section className="panel action-list-panel">
        <div className="data-toolbar">
          <div className="filter-icon">
            <Filter size={16} /> Workflow status
          </div>
          <div className="action-filter-scroll">
            {(
              [
                "All",
                "Under Investigation",
                "Waiting for Supplier",
                "Action Required",
                "Awaiting Approval",
                "In Progress",
              ] as const
            ).map((item) => (
              <button
                key={item}
                className={status === item ? "active" : ""}
                onClick={() => setStatus(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="action-cards">
          {visible.map((item) => (
            <article className="procurement-action-card" key={item.event}>
              <div className="action-card-priority">
                <SeverityBadge severity={item.priority} />
                <span
                  className={`workflow-status workflow-${item.status.toLowerCase().replaceAll(" ", "-")}`}
                >
                  {item.status}
                </span>
              </div>
              <div className="action-card-main">
                <button className="action-event-link" onClick={onOpenEvent}>
                  {item.event}
                </button>
                <div className="action-context">
                  <span>
                    <Factory size={14} />
                    {item.supplier}
                  </span>
                  <span>
                    <Boxes size={14} />
                    {item.material}
                  </span>
                </div>
                <div className="recommended-action">
                  <Sparkles size={16} />
                  <span>
                    <small>RECOMMENDED ACTION</small>
                    <strong>{item.action}</strong>
                  </span>
                </div>
              </div>
              <div className="action-owner">
                <small>ASSIGNED OWNER</small>
                <span>
                  <i>
                    {item.owner
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </i>
                  {item.owner}
                </span>
              </div>
              <button
                className={`button ${item.status === "Awaiting Approval" ? "primary" : "secondary"}`}
                onClick={item.status === "Awaiting Approval" ? onApprove : onOpenEvent}
              >
                {item.status === "Awaiting Approval" ? "Review for approval" : "Open action"}{" "}
                <ChevronRight size={14} />
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ApprovalPage({ onDecision }: { onDecision: () => void }) {
  const [comment, setComment] = useState("");
  const [decision, setDecision] = useState<"approved" | "rejected" | null>(null);
  return (
    <>
      <PageHeader
        eyebrow="MANAGER REVIEW"
        title="Response Plan Approval"
        subtitle="Review the evidence, alternatives, and proposed plan before making a decision."
        action={<span className="approval-id">APPROVAL AP-2025-0082</span>}
      />
      <SimulationLabel />
      <div className="approval-layout">
        <main className="approval-main">
          <section className="panel approval-overview">
            <PanelHeader title="Risk Assessment" action={<SeverityBadge severity="High" />} />
            <div className="approval-event">
              <span className="event-icon blue">
                <CloudRain size={20} />
              </span>
              <div>
                <small>NATURAL DISASTER · RAYONG, THAILAND</small>
                <h2>Severe flooding near industrial corridor</h2>
                <p>Detected Jun 18, 2025 · Regional Disaster Center</p>
              </div>
            </div>
            <div className="why-high-risk">
              <AlertTriangle size={18} />
              <div>
                <strong>Why this is considered high risk</strong>
                <p>
                  Supplier A is 24 km from the affected area, has confirmed a potential 5-day delay,
                  and inventory coverage is 12 days against a delivery expected in 7 days.
                </p>
              </div>
            </div>
          </section>
          <section className="panel evidence-panel">
            <PanelHeader
              title="Evidence & Data Provenance"
              subtitle="Each statement is labeled by its source"
            />
            {[
              ["Supplier operational status", "Partially disrupted", <SourceTag type="supplier" />],
              ["Expected delivery delay", "Up to 5 days", <SourceTag type="supplier" />],
              ["Inventory coverage", "12 days", <SourceTag type="company" />],
              ["Potential supply gap", "0–3 days", <SourceTag type="estimate" />],
              [
                "Alternative route availability",
                "Pending logistics review",
                <SourceTag type="unverified" />,
              ],
            ].map(([label, value, tag]) => (
              <div className="evidence-row" key={String(label)}>
                <span>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </span>
                {tag}
              </div>
            ))}
          </section>
          <section className="panel plan-panel">
            <PanelHeader
              title="Recommended Response Plan"
              subtitle="Recommendations do not execute procurement transactions"
            />
            {[
              [
                "Review available inventory",
                "Confirmed 12-day coverage; validate allocation priorities.",
                "Completed",
              ],
              [
                "Check approved alternative suppliers",
                "Request availability from two pre-approved sources.",
                "Proposed",
              ],
              [
                "Evaluate alternative transportation routes",
                "Assess road access and alternate consolidation point.",
                "Proposed",
              ],
            ].map(([title, copy, status], index) => (
              <div className="plan-row" key={title}>
                <span>{index + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{copy}</p>
                </div>
                <small className={status === "Completed" ? "complete" : ""}>{status}</small>
              </div>
            ))}
          </section>
          <section className="panel alternatives-panel">
            <PanelHeader
              title="Available Alternatives"
              subtitle="For comparison only; no supplier change will be executed"
            />
            <div className="alternative-table">
              <div className="alternative-row heading">
                <span>Option</span>
                <span>Lead time</span>
                <span>Estimated coverage</span>
                <span>Validation</span>
              </div>
              <div className="alternative-row">
                <strong>Continue with Supplier A</strong>
                <span>+5 days</span>
                <span>12 days</span>
                <SourceTag type="supplier" />
              </div>
              <div className="alternative-row">
                <strong>Approved Supplier B</strong>
                <span>9 days</span>
                <span>18 days</span>
                <SourceTag type="unverified" />
              </div>
            </div>
          </section>
        </main>
        <aside className="approval-aside">
          <section className="panel decision-card">
            <PanelHeader
              title="Manager Decision"
              subtitle="A comment is required for the audit trail"
            />
            {!decision ? (
              <div className="decision-content">
                <label>
                  Decision comment
                  <textarea
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Add context for your decision..."
                  />
                </label>
                <label>
                  Assign responsible owner
                  <select defaultValue="Maria K.">
                    <option>Maria K.</option>
                    <option>James L.</option>
                    <option>Ari R.</option>
                  </select>
                </label>
                <button
                  className="button approve-button"
                  disabled={!comment.trim()}
                  onClick={() => setDecision("approved")}
                >
                  <CircleCheck size={16} />
                  Approve response plan
                </button>
                <button
                  className="button reject-button"
                  disabled={!comment.trim()}
                  onClick={() => setDecision("rejected")}
                >
                  <CircleX size={16} />
                  Reject and request revision
                </button>
                <p>
                  <ShieldAlert size={14} />
                  Approval does not issue a purchase order, change suppliers, or commit spending.
                </p>
              </div>
            ) : (
              <div className={`decision-confirmed ${decision}`}>
                <span>
                  {decision === "approved" ? <CircleCheck size={26} /> : <CircleX size={26} />}
                </span>
                <h3>Plan {decision}</h3>
                <p>Your decision and comment have been added to the audit history.</p>
                <button className="button secondary" onClick={onDecision}>
                  Return to Action Center
                </button>
              </div>
            )}
          </section>
          <section className="panel history-panel">
            <PanelHeader title="Decision History" />
            <div className="history-entry">
              <i />
              <span>
                <strong>Submitted for approval</strong>
                <small>Maria K. · Today, 10:32</small>
                <p>Supplier response and inventory data attached.</p>
              </span>
            </div>
            <div className="history-entry">
              <i />
              <span>
                <strong>Impact assessment completed</strong>
                <small>NexSignal · Today, 10:18</small>
              </span>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}

function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="PLATFORM CONFIGURATION"
        title="Settings & Integrations"
        subtitle="Review how NexSignal complements existing procurement and planning systems."
      />
      <SimulationLabel />
      <section className="panel integration-overview">
        <PanelHeader
          title="Complementary Intelligence Layer"
          subtitle="Conceptual integration overview, subject to technical and business validation"
        />
        <div className="integration-flow">
          {[
            [Database, "SAP / ERP", "Supplier, inventory, and procurement information"],
            [Activity, "Blue Yonder", "Demand and supply planning signals"],
            [ShieldAlert, "Supplier Due Diligence", "Assessment and compliance processes"],
          ].map(([Icon, name, copy]) => {
            const IntegrationIcon = Icon as typeof Activity;
            return (
              <div className="integration-source" key={String(name)}>
                <span>
                  <IntegrationIcon size={20} />
                </span>
                <strong>{String(name)}</strong>
                <p>{String(copy)}</p>
              </div>
            );
          })}
          <div className="integration-connector">
            <ArrowRight size={20} />
          </div>
          <div className="integration-nexsignal">
            <div className="brand-mark">
              <span />
              <span />
              <span />
            </div>
            <strong>NexSignal</strong>
            <p>
              External risk monitoring, supplier verification coordination, and event-driven impact
              intelligence
            </p>
          </div>
        </div>
        <div className="integration-note">
          <CircleHelp size={16} />
          <span>
            NexSignal is positioned as a complementary intelligence layer. This prototype does not
            represent live production integrations.
          </span>
        </div>
      </section>
      <div className="settings-grid">
        <section className="panel settings-card">
          <PanelHeader title="Notification Preferences" />
          <label>
            <span>
              <strong>Critical risk alerts</strong>
              <small>Email and in-app notification</small>
            </span>
            <button className="toggle-switch active">
              <span />
            </button>
          </label>
          <label>
            <span>
              <strong>Supplier responses</strong>
              <small>Notify when verification is submitted</small>
            </span>
            <button className="toggle-switch active">
              <span />
            </button>
          </label>
          <label>
            <span>
              <strong>Daily intelligence digest</strong>
              <small>Delivered at 08:00 local time</small>
            </span>
            <button className="toggle-switch">
              <span />
            </button>
          </label>
        </section>
        <section className="panel settings-card">
          <PanelHeader title="Human Approval Controls" />
          <label>
            <span>
              <strong>Require manager approval</strong>
              <small>For High and Critical response plans</small>
            </span>
            <button className="toggle-switch active">
              <span />
            </button>
          </label>
          <label>
            <span>
              <strong>Prevent automatic procurement</strong>
              <small>No supplier, PO, or spend commitment actions</small>
            </span>
            <button className="toggle-switch active">
              <span />
            </button>
          </label>
        </section>
      </div>
    </>
  );
}

function RiskDetail({ event, goBack }: { event: RiskEvent; goBack: () => void }) {
  const [checked, setChecked] = useState<number[]>([1]);
  const actions = [
    "Verify the supplier's delivery status",
    "Review available inventory",
    "Contact the supplier",
    "Check approved alternative suppliers",
    "Evaluate alternative transportation routes",
  ];
  return (
    <>
      <button className="back-button" onClick={goBack}>
        <ArrowLeft size={16} /> Back to intelligence
      </button>
      <div className="detail-page-header">
        <div
          className="detail-title-icon"
          style={{
            color: categoryMeta[event.category].color,
            background: `${categoryMeta[event.category].color}12`,
          }}
        >
          {(() => {
            const Icon = categoryMeta[event.category].icon;
            return <Icon size={25} />;
          })()}
        </div>
        <div className="detail-title">
          <div className="intel-kicker">
            <span>{event.category}</span>
            <i />
            Last updated 12 min ago
          </div>
          <h1>{event.title}</h1>
          <p>
            <Globe2 size={15} /> {event.location}
            <span />
            Detected {event.date}
          </p>
        </div>
        <div className="detail-header-actions">
          <SeverityBadge severity={event.severity} />
          <button className="button secondary">
            <Bell size={16} /> Watch event
          </button>
          <button className="icon-button">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>
      <SimulationLabel />
      <div className="detail-layout">
        <main className="detail-main">
          <section className="panel overview-card">
            <PanelHeader
              title="Event Overview"
              action={<span className="confidence">92% source confidence</span>}
            />
            <p>
              Persistent heavy rainfall has caused localized flooding across a key industrial
              corridor. Primary road access may be constrained, with potential impacts to factory
              operations and outbound logistics over the next 48–72 hours.
            </p>
            <div className="overview-facts">
              <div>
                <small>AFFECTED AREA</small>
                <strong>65 km radius</strong>
              </div>
              <div>
                <small>ESTIMATED DURATION</small>
                <strong>2–4 days</strong>
              </div>
              <div>
                <small>SOURCE</small>
                <strong>{event.source}</strong>
              </div>
              <div>
                <small>VERIFICATION</small>
                <strong className="verified">
                  <Check size={14} /> Multi-source
                </strong>
              </div>
            </div>
          </section>
          <section className="panel location-card">
            <PanelHeader
              title="Location & Exposure"
              subtitle="Supplier proximity to the monitored event"
            />
            <WorldMap selected={event} events={[event]} compact />
            <div className="proximity-banner">
              <Factory size={17} />
              <span>
                <strong>Supplier A</strong> is located approximately <b>24 km</b> from the affected
                area.
              </span>
              <button>
                View supplier <ArrowRight size={14} />
              </button>
            </div>
          </section>
          <section className="panel timeline-card">
            <PanelHeader title="Timeline of Updates" subtitle="Verified event developments" />
            {[
              [
                "12 min ago",
                "Transport authority extends road closure",
                "Two access routes into the industrial corridor remain restricted.",
              ],
              [
                "2 hr ago",
                "Flood warning elevated to severe",
                "Water levels continued rising after sustained overnight rainfall.",
              ],
              [
                "Yesterday, 18:40",
                "Initial flood advisory issued",
                "Regional monitoring detected rainfall above seasonal thresholds.",
              ],
            ].map((item, index) => (
              <div className="timeline-item" key={item[0]}>
                <div className="timeline-track">
                  <i className={index === 0 ? "active" : ""} />
                  {index < 2 && <span />}
                </div>
                <div>
                  <small>{item[0]}</small>
                  <strong>{item[1]}</strong>
                  <p>{item[2]}</p>
                </div>
              </div>
            ))}
          </section>
        </main>
        <aside className="detail-aside">
          <section className="panel connected-card">
            <PanelHeader title="Connected Exposure" subtitle="Based on available company data" />
            <div className="supplier-confirmation-banner">
              <CircleCheck size={17} />
              <span>
                <small>SUPPLIER VERIFICATION RECEIVED</small>
                <strong>Delivery may be delayed by 5 days</strong>
              </span>
              <SourceTag type="supplier" />
            </div>
            <div className="connected-row">
              <span className="flow-icon purple">
                <Factory size={18} />
              </span>
              <div>
                <small>AFFECTED SUPPLIER</small>
                <strong>Supplier A</strong>
                <p>Tier 1 · 24 km away</p>
              </div>
              <ChevronRight size={17} />
            </div>
            <div className="connected-row">
              <span className="flow-icon gold">
                <Boxes size={18} />
              </span>
              <div>
                <small>RELATED MATERIAL</small>
                <strong>Raw Material A</strong>
                <p>Inventory coverage: 12 days</p>
              </div>
              <ChevronRight size={17} />
            </div>
            <div className="operational-impact">
              <AlertTriangle size={18} />
              <div>
                <small>POTENTIAL OPERATIONAL IMPACT</small>
                <strong>Delivery delay of 3–5 days</strong>
                <p>Based on current route restrictions and event duration.</p>
              </div>
            </div>
          </section>
          <section className="panel recommendations-card">
            <PanelHeader title="Recommended Actions" subtitle="Review and decide with your team" />
            {actions.map((action, index) => (
              <button
                className={`action-check ${checked.includes(index) ? "checked" : ""}`}
                key={action}
                onClick={() =>
                  setChecked((current) =>
                    current.includes(index)
                      ? current.filter((item) => item !== index)
                      : [...current, index],
                  )
                }
              >
                <span>{checked.includes(index) && <Check size={13} />}</span>
                <p>{action}</p>
                <ChevronRight size={15} />
              </button>
            ))}
            <div className="recommendation-note">
              <CircleHelp size={15} /> These recommendations support human decision-making and will
              not trigger automatic actions.
            </div>
            <div className="detail-approval-status">
              <span>
                <small>APPROVAL STATUS</small>
                <strong>Awaiting Procurement Manager</strong>
              </span>
              <span className="workflow-status workflow-awaiting-approval">Awaiting Approval</span>
            </div>
          </section>
          <section className="panel owners-card">
            <PanelHeader
              title="Review Owners"
              action={<button className="text-button">Manage</button>}
            />
            <div className="owner-avatars">
              <span>MK</span>
              <span>JL</span>
              <span>AR</span>
              <button>+</button>
              <p>3 team members reviewing</p>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}

type SupplierPortalPage = "home" | "requests" | "history" | "profile" | "settings";

function SupplierPortal({ onExit }: { onExit: () => void }) {
  const [page, setPage] = useState<SupplierPortalPage>("home");
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [operationalStatus, setOperationalStatus] = useState("Partially Disrupted");
  const [deliveryDelayed, setDeliveryDelayed] = useState("Yes");
  const impactFieldsDisabled = operationalStatus === "Normal";

  const openRequest = () => {
    setFormOpen(true);
  };

  return (
    <div className="supplier-portal">
      <header className="supplier-header">
        <div className="supplier-brand">
          <div className="brand-mark">
            <span />
            <span />
            <span />
          </div>
          <div>
            <strong>NexSignal</strong>
            <small>SUPPLIER PORTAL</small>
          </div>
        </div>
        <div className="supplier-security">
          <ShieldAlert size={15} />
          Secure workspace for Supplier A
        </div>
        <button className="supplier-user" onClick={onExit}>
          <span>SA</span>
          <div>
            <strong>Supplier A</strong>
            <small>Return to Procurement Demo</small>
          </div>
          <LogOut size={16} />
        </button>
      </header>
      <nav className="supplier-nav">
        {[
          ["home", "Home", LayoutDashboard],
          ["requests", "Verification Requests", ClipboardList],
          ["history", "Response History", History],
          ["profile", "Company Profile", Factory],
          ["settings", "Settings", Settings],
        ].map(([id, label, Icon]) => {
          const PortalIcon = Icon as typeof Activity;
          return (
            <button
              key={String(id)}
              className={page === id ? "active" : ""}
              onClick={() => setPage(id as SupplierPortalPage)}
            >
              <PortalIcon size={17} />
              {String(label)}
              {id === "requests" && <b>1</b>}
            </button>
          );
        })}
      </nav>
      <main className="supplier-content">
        {page === "home" && (
          <>
            <div className="supplier-welcome">
              <div>
                <span>SUPPLIER A · SECURE PORTAL</span>
                <h1>Welcome back, Supplier A</h1>
                <p>Review and respond to verification requests assigned only to your company.</p>
              </div>
              <SimulationLabel />
            </div>
            <div className="supplier-home-metrics">
              <div className="supplier-metric urgent">
                <span>
                  <AlertTriangle size={20} />
                </span>
                <div>
                  <small>NEW REQUESTS</small>
                  <strong>{submitted ? "0" : "1"}</strong>
                  <p>{submitted ? "All requests completed" : "Response requested by Jun 19"}</p>
                </div>
              </div>
              <div className="supplier-metric">
                <span>
                  <History size={20} />
                </span>
                <div>
                  <small>PREVIOUS SUBMISSIONS</small>
                  <strong>{submitted ? "7" : "6"}</strong>
                  <p>View response history</p>
                </div>
              </div>
              <div className="supplier-metric">
                <span>
                  <Bell size={20} />
                </span>
                <div>
                  <small>NOTIFICATIONS</small>
                  <strong>3</strong>
                  <p>1 unread notification</p>
                </div>
              </div>
            </div>
            <section className="supplier-section">
              <div className="supplier-section-header">
                <div>
                  <h2>Verification Requests</h2>
                  <p>Please provide accurate operational and delivery information.</p>
                </div>
                <button onClick={() => setPage("requests")}>
                  View all <ArrowRight size={14} />
                </button>
              </div>
              {!submitted ? (
                <div className="supplier-request-card">
                  <div className="request-accent" />
                  <span className="request-type">
                    <CloudRain size={20} />
                  </span>
                  <div className="request-main">
                    <div>
                      <span className="request-new">NEW REQUEST</span>
                      <small>VR-2025-0618</small>
                    </div>
                    <h3>Supply disruption verification: Regional flood</h3>
                    <p>
                      <Globe2 size={14} />
                      Rayong, Thailand · Detected Jun 18, 2025
                    </p>
                    <div className="request-context">
                      <strong>Why you received this</strong>
                      <span>
                        An external flood event was detected near your registered operating region.
                        Please confirm your actual status.
                      </span>
                    </div>
                  </div>
                  <div className="request-deadline">
                    <small>RESPONSE DUE</small>
                    <strong>Jun 19, 17:00</strong>
                    <span>About 1 day remaining</span>
                    <button className="button primary" onClick={openRequest}>
                      Respond now <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="supplier-empty-success">
                  <CircleCheck size={28} />
                  <h3>All verification requests completed</h3>
                  <p>
                    Your latest response was submitted successfully and is available to the assigned
                    procurement team.
                  </p>
                </div>
              )}
            </section>
            <div className="supplier-bottom-grid">
              <section className="supplier-section">
                <div className="supplier-section-header">
                  <div>
                    <h2>Recent Submissions</h2>
                    <p>Your company’s previous responses</p>
                  </div>
                </div>
                {[
                  ["Port access verification", "Jun 4, 2025", "Normal"],
                  ["Severe weather assessment", "May 17, 2025", "Normal"],
                ].map((item) => (
                  <div className="supplier-history-row" key={item[0]}>
                    <span>
                      <FileText size={17} />
                    </span>
                    <div>
                      <strong>{item[0]}</strong>
                      <small>Submitted {item[1]}</small>
                    </div>
                    <b>{item[2]}</b>
                    <ChevronRight size={16} />
                  </div>
                ))}
              </section>
              <section className="supplier-section supplier-help">
                <span>
                  <CircleHelp size={22} />
                </span>
                <h2>Need help responding?</h2>
                <p>
                  Contact your assigned procurement representative if you need clarification. Only
                  submit information you can verify.
                </p>
                <button>
                  View response guidance <ExternalLink size={14} />
                </button>
              </section>
            </div>
          </>
        )}
        {page === "requests" && (
          <>
            <div className="supplier-page-title">
              <span>VERIFICATION</span>
              <h1>Verification Requests</h1>
              <p>Requests assigned to Supplier A only.</p>
            </div>
            <section className="supplier-section">
              <div className="supplier-request-card">
                <div className="request-accent" />
                <span className="request-type">
                  <CloudRain size={20} />
                </span>
                <div className="request-main">
                  <div>
                    <span className={submitted ? "request-complete" : "request-new"}>
                      {submitted ? "SUBMITTED" : "ACTION REQUIRED"}
                    </span>
                    <small>VR-2025-0618</small>
                  </div>
                  <h3>Supply disruption verification: Regional flood</h3>
                  <p>
                    <Globe2 size={14} />
                    Rayong, Thailand · Raw Material A
                  </p>
                </div>
                <div className="request-deadline">
                  <small>{submitted ? "SUBMITTED" : "RESPONSE DUE"}</small>
                  <strong>{submitted ? "Today" : "Jun 19, 17:00"}</strong>
                  <button
                    className={`button ${submitted ? "secondary" : "primary"}`}
                    onClick={openRequest}
                  >
                    {submitted ? "View response" : "Respond now"} <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
        {page === "history" && (
          <>
            <div className="supplier-page-title">
              <span>YOUR COMPANY DATA</span>
              <h1>Response History</h1>
              <p>Previous verification requests and submissions for Supplier A.</p>
            </div>
            <section className="supplier-section supplier-history-table">
              <div className="responsive-table">
                <table>
                  <thead>
                    <tr>
                      <th>Request</th>
                      <th>Event</th>
                      <th>Submitted</th>
                      <th>Operational status</th>
                      <th>Request status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ...(submitted
                        ? [
                            [
                              "VR-2025-0618",
                              "Regional flood",
                              "Today, 10:06",
                              "Partially Disrupted",
                              "Submitted",
                            ],
                          ]
                        : []),
                      ["VR-2025-0517", "Severe weather", "May 17, 2025", "Normal", "Closed"],
                      [
                        "VR-2025-0504",
                        "Port access verification",
                        "May 4, 2025",
                        "Normal",
                        "Closed",
                      ],
                    ].map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, index) => (
                          <td key={cell}>
                            {index === 0 ? <strong className="request-id">{cell}</strong> : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
        {page === "profile" && (
          <SupplierSimplePage
            title="Company Profile"
            subtitle="Information visible to Supplier A users"
            icon={<Factory size={22} />}
            rows={[
              ["Company name", "Supplier A"],
              ["Operating region", "Rayong, Thailand"],
              ["Primary material", "Raw Material A"],
              ["Procurement contact", "Maria K."],
              ["Profile verification", "Verified Jun 2, 2025"],
            ]}
          />
        )}
        {page === "settings" && (
          <SupplierSimplePage
            title="Supplier Portal Settings"
            subtitle="Manage notifications for your company account"
            icon={<Settings size={22} />}
            rows={[
              ["Email notifications", "Enabled"],
              ["Verification reminders", "Enabled"],
              ["Recovery updates", "Enabled"],
              ["Portal language", "English"],
            ]}
          />
        )}
      </main>
      {formOpen && (
        <div className="supplier-form-shell">
          <div className="supplier-form-top">
            <button onClick={() => setFormOpen(false)}>
              <ArrowLeft size={16} />
              Back to requests
            </button>
            <div>
              <ShieldAlert size={15} />
              Supplier A secure response
            </div>
          </div>
          {!submitted ? (
            <form
              className="supplier-form"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="form-intro">
                <span>VR-2025-0618 · RESPONSE DUE JUN 19</span>
                <h1>Supply Disruption Assessment</h1>
                <p>
                  Please report your company’s current status. Your response will be shared only
                  with the assigned procurement team.
                </p>
                <SimulationLabel />
              </div>
              <section>
                <h2>1. Current operational status</h2>
                <p>Select the option that best reflects your operations now.</p>
                <div className="status-options">
                  {["Normal", "Partially Disrupted", "Fully Disrupted"].map((item) => (
                    <label className={operationalStatus === item ? "selected" : ""} key={item}>
                      <input
                        type="radio"
                        name="status"
                        value={item}
                        checked={operationalStatus === item}
                        onChange={() => setOperationalStatus(item)}
                      />
                      <span>
                        {item === "Normal" ? (
                          <CircleCheck size={19} />
                        ) : item === "Partially Disrupted" ? (
                          <AlertTriangle size={19} />
                        ) : (
                          <CircleX size={19} />
                        )}
                      </span>
                      <strong>{item}</strong>
                    </label>
                  ))}
                </div>
              </section>
              <section
                className={impactFieldsDisabled ? "impact-section-disabled" : undefined}
                aria-disabled={impactFieldsDisabled}
              >
                <h2>2. Facility and delivery impact</h2>
                <fieldset className="supplier-form-grid" disabled={impactFieldsDisabled}>
                  <label>
                    Has your facility or warehouse been affected?
                    <select required defaultValue="Yes — limited access">
                      <option>No</option>
                      <option>Yes — limited access</option>
                      <option>Yes — significant impact</option>
                    </select>
                  </label>
                  <label>
                    Are deliveries expected to be delayed?
                    <select
                      value={deliveryDelayed}
                      onChange={(event) => setDeliveryDelayed(event.target.value)}
                    >
                      <option>No</option>
                      <option>Yes</option>
                      <option>Uncertain</option>
                    </select>
                  </label>
                  <label>
                    Estimated delay in days
                    <input
                      type="number"
                      min="0"
                      defaultValue="5"
                      disabled={deliveryDelayed === "No"}
                    />
                  </label>
                  <label>
                    Available delivery quantity
                    <input type="text" defaultValue="70% of planned quantity" />
                  </label>
                  <label>
                    Expected recovery date
                    <input type="date" defaultValue="2025-06-23" />
                  </label>
                </fieldset>
              </section>
              <section>
                <h2>3. Supporting information</h2>
                <label className="comments-label">
                  Additional comments
                  <textarea defaultValue="Facility remains operational at reduced capacity. Primary outbound road access is restricted and deliveries may be delayed by up to 5 days." />
                </label>
                <label className="upload-area">
                  <Upload size={22} />
                  <strong>Upload supporting documents</strong>
                  <span>PDF, JPG, PNG, or DOCX · Maximum 10 MB</span>
                  <input type="file" />
                </label>
              </section>
              <div className="supplier-form-footer">
                <p>
                  <ShieldAlert size={15} />
                  Submit only information you are authorized to share. You can view this response in
                  your history.
                </p>
                <button
                  type="button"
                  className="button secondary"
                  onClick={() => setFormOpen(false)}
                >
                  Save and exit
                </button>
                <button type="submit" className="button primary">
                  Submit Response <Send size={15} />
                </button>
              </div>
            </form>
          ) : (
            <div className="submission-confirmation">
              <span>
                <CircleCheck size={34} />
              </span>
              <small>RESPONSE SUBMITTED</small>
              <h1>Thank you for your response</h1>
              <p>
                Your disruption assessment was submitted successfully and is now available to the
                assigned procurement team.
              </p>
              <div>
                <span>
                  <small>REQUEST</small>
                  <strong>VR-2025-0618</strong>
                </span>
                <span>
                  <small>SUBMITTED</small>
                  <strong>Today, 10:06</strong>
                </span>
                <span>
                  <small>STATUS</small>
                  <strong>{operationalStatus}</strong>
                </span>
              </div>
              <button
                className="button primary"
                onClick={() => {
                  setFormOpen(false);
                  setPage("history");
                }}
              >
                View response history
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SupplierSimplePage({
  title,
  subtitle,
  icon,
  rows,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
  rows: string[][];
}) {
  return (
    <>
      <div className="supplier-page-title">
        <span>SUPPLIER A</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <section className="supplier-section supplier-simple-page">
        <span className="simple-page-icon">{icon}</span>
        {rows.map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </section>
    </>
  );
}

export default function App() {
  const [experience, setExperience] = useState<"procurement" | "supplier">("procurement");
  const [page, setPage] = useState<Page>("overview");
  const [previousPage, setPreviousPage] = useState<Page>("intelligence");
  const [selectedEvent, setSelectedEvent] = useState<RiskEvent>(riskEvents[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");

  const selectEvent = (event: RiskEvent) => {
    setSelectedEvent(event);
    setPreviousPage(page === "detail" ? "intelligence" : page);
    setPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (experience === "supplier") {
    return <SupplierPortal onExit={() => setExperience("procurement")} />;
  }

  return (
    <div className={`app-shell ${collapsed ? "is-collapsed" : ""}`}>
      <Sidebar
        currentPage={page}
        setPage={setPage}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onCollapse={() => setCollapsed((value) => !value)}
      />
      <Topbar
        onMenu={() => setSidebarOpen(true)}
        search={search}
        onSearch={setSearch}
        onNavigate={setPage}
        onSupplierPortal={() => setExperience("supplier")}
      />
      <main className="content">
        {page === "overview" && <Overview goTo={setPage} onSelect={selectEvent} />}
        {page === "map" && <GlobalRiskMap onSelect={selectEvent} />}
        {page === "intelligence" && (
          <RiskIntelligence
            query={search}
            onSelect={selectEvent}
            onAssess={() => setPage("impact")}
          />
        )}
        {page === "impact" && <SupplierImpact onSelect={selectEvent} goTo={setPage} />}
        {page === "verification" && <VerificationCenter onOpenImpact={() => setPage("impact")} />}
        {page === "actions" && (
          <ActionCenter
            onApprove={() => setPage("approval")}
            onOpenEvent={() => selectEvent(riskEvents[0])}
          />
        )}
        {page === "approval" && <ApprovalPage onDecision={() => setPage("actions")} />}
        {page === "suppliers" && <SupplierNetwork goTo={setPage} />}
        {page === "materials" && <MaterialsPage />}
        {page === "reports" && <ReportsPage />}
        {page === "settings" && <SettingsPage />}
        {page === "detail" && (
          <RiskDetail event={selectedEvent} goBack={() => setPage(previousPage)} />
        )}
      </main>
    </div>
  );
}
