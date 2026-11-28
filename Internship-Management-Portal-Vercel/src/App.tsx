import { useState } from "react";
import type { ReactNode } from "react";

type Role = "Student" | "Company" | "Faculty" | "Admin";
type IconName =
  | "grid"
  | "search"
  | "briefcase"
  | "bell"
  | "arrow"
  | "chevron"
  | "check"
  | "clock"
  | "users"
  | "building"
  | "chart"
  | "plus"
  | "logout"
  | "settings"
  | "help"
  | "pin"
  | "money"
  | "calendar"
  | "file"
  | "close"
  | "menu"
  | "spark"
  | "shield"
  | "external";
function Icon({
  name,
  size = 20,
  ...props
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3M3 12c5 4 13 4 18 0M10 13h4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    arrow: (
      <>
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m9 5 7 7-7 7" />,
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 4c3 0 4 3 4 6" />
      </>
    ),
    building: (
      <>
        <path d="M4 21V3h12v18M16 9h4v12M2 21h20M8 7h4M8 11h4M8 15h4M9 21v-3h2" />
      </>
    ),
    chart: (
      <>
        <path d="M4 3v18h18M9 16v-5m5 5V6m5 10v-8" />
      </>
    ),
    plus: <path d="M12 4v16M4 12h16" />,
    logout: (
      <>
        <path d="M10 4H4v16h6m5-13 5 5-5 5m-7-5h12" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m9 3-1 3-3 1-2 5 2 5 3 1 1 3h6l1-3 3-1 2-5-2-5-3-1-1-3Z" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 8a3 3 0 0 1 6 1c0 2-3 2-3 5m0 3h.01" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    money: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <circle cx="12" cy="12" r="3" />
        <path d="M6 12h.01M18 12h.01" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4m10-4v4M3 11h18" />
      </>
    ),
    file: (
      <>
        <path d="M14 3H5v18h14V8Zm0 0v6h5M8 13h8m-8 4h5" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    spark: (
      <>
        <path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM20 2v4m-2-2h4" />
      </>
    ),
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    external: (
      <>
        <path d="M14 3h7v7m0-7L11 13M10 4H4v16h16v-6" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

const opportunities = [
  {
    id: 1,
    title: "UI/UX Design Intern",
    company: "Figma",
    mark: "figma",
    domain: "Design",
    mode: "Remote",
    stipend: "25,000",
    duration: "3 months",
    skills: ["Figma", "UI Design", "Prototyping"],
    deadline: "Oct 30, 2026",
    color: "peach",
    description:
      "Help shape thoughtful digital experiences. Collaborate with our design team on research, product interfaces, and interactive prototypes.",
  },
  {
    id: 2,
    title: "Frontend Developer Intern",
    company: "Microsoft",
    mark: "microsoft",
    domain: "Development",
    mode: "Hybrid",
    stipend: "35,000",
    duration: "6 months",
    skills: ["React", "JavaScript", "CSS"],
    deadline: "Nov 05, 2026",
    color: "blue",
    description:
      "Build accessible, high-quality web experiences with a collaborative team of engineers. Bring your curiosity and turn ideas into real products.",
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    company: "Deloitte",
    mark: "deloitte",
    domain: "Data Science",
    mode: "Onsite",
    stipend: "20,000",
    duration: "3 months",
    skills: ["Python", "SQL", "Power BI"],
    deadline: "Nov 08, 2026",
    color: "green",
    description:
      "Transform complex data into clear insights. Work alongside experienced analysts on business intelligence and real-world client projects.",
  },
  {
    id: 4,
    title: "Software Engineering Intern",
    company: "Google",
    mark: "google",
    domain: "Development",
    mode: "Remote",
    stipend: "45,000",
    duration: "6 months",
    skills: ["Java", "DSA", "Python"],
    deadline: "Oct 15, 2026",
    color: "purple",
    description:
      "Solve meaningful engineering challenges at scale and learn from a diverse team of experienced software engineers.",
    closed: true,
  },
  {
    id: 5,
    title: "Product Design Intern",
    company: "Notion",
    mark: "notion",
    domain: "Design",
    mode: "Remote",
    stipend: "30,000",
    duration: "4 months",
    skills: ["Figma", "Research", "Design Systems"],
    deadline: "Nov 12, 2026",
    color: "peach",
    description:
      "Make tools that help people think, write, and work better. Join our product design team for a hands-on internship.",
  },
  {
    id: 6,
    title: "Machine Learning Intern",
    company: "IBM",
    mark: "ibm",
    domain: "Data Science",
    mode: "Onsite",
    stipend: "28,000",
    duration: "6 months",
    skills: ["Python", "TensorFlow", "ML"],
    deadline: "Nov 15, 2026",
    color: "blue",
    description: "Explore machine learning and build useful models with our applied research team.",
  },
];
const initialApplications = [
  {
    id: 101,
    title: "Frontend Developer Intern",
    company: "Microsoft",
    mark: "microsoft",
    date: "Oct 18, 2026",
    status: "Interview",
  },
  {
    id: 102,
    title: "UI/UX Design Intern",
    company: "Figma",
    mark: "figma",
    date: "Oct 16, 2026",
    status: "Shortlisted",
  },
  {
    id: 103,
    title: "Software Engineering Intern",
    company: "Google",
    mark: "google",
    date: "Oct 12, 2026",
    status: "Applied",
  },
];
function BrandMark({ name }: { name: string }) {
  if (name === "microsoft")
    return (
      <span className="ms-mark">
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  if (name === "figma")
    return (
      <span className="figma-mark">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  return (
    <span className={`word-mark ${name}`}>
      {name === "google" ? (
        "G"
      ) : name === "deloitte" ? (
        <>
          D<span>.</span>
        </>
      ) : name === "notion" ? (
        "N"
      ) : (
        "IBM"
      )}
    </span>
  );
}
function Badge({ children }: { children: string }) {
  return (
    <span className={`badge badge-${children.toLowerCase().replaceAll(" ", "-")}`}>{children}</span>
  );
}
function Logo() {
  return (
    <>
      <span className="logo-icon">
        <svg viewBox="0 0 30 30" fill="none">
          <path d="m4 10 11-5 11 5-11 5-11-5Z" fill="white" />
          <path
            d="M8 14v6c5 4 9 4 14 0v-6M26 11v9"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="logo-name">
        ims<span>Internship Management</span>
      </span>
    </>
  );
}

export default function App() {
  const [role, setRole] = useState<Role>("Student");
  const [page, setPage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("All domains");
  const [mode, setMode] = useState("All modes");
  const [modal, setModal] = useState<(typeof opportunities)[number] | null>(null);
  const [applications, setApplications] = useState(initialApplications);
  const [toast, setToast] = useState("");
  const [register, setRegister] = useState(false);
  const [approval, setApproval] = useState<Record<string, string>>({});
  const [verified, setVerified] = useState<string[]>(["Microsoft", "Figma"]);
  const [applicantStatuses, setApplicantStatuses] = useState([
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
  ]);
  const [posted, setPosted] = useState<string[]>([]);
  const [readAlerts, setReadAlerts] = useState(false);
  const notify = (text: string) => {
    setToast(text);
    window.setTimeout(() => setToast(""), 4000);
  };
  const navigate = (next: string) => {
    setPage(next);
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  };
  const changeRole = (next: Role) => {
    setRole(next);
    navigate("Dashboard");
    setRoleOpen(false);
  };
  const menus: Record<Role, { label: string; icon: IconName; count?: string }[]> = {
    Student: [
      { label: "Dashboard", icon: "grid" },
      { label: "Find Internships", icon: "search" },
      { label: "My Applications", icon: "briefcase", count: String(applications.length) },
      { label: "Alerts", icon: "bell", count: readAlerts ? undefined : "3" },
    ],
    Company: [
      { label: "Dashboard", icon: "grid" },
      { label: "Post an Internship", icon: "plus" },
      { label: "Applicants", icon: "users", count: "4" },
    ],
    Faculty: [
      { label: "Dashboard", icon: "grid" },
      {
        label: "Pending Approvals",
        icon: "clock",
        count: String(3 - Object.keys(approval).length),
      },
      { label: "Decided", icon: "check" },
    ],
    Admin: [
      { label: "Dashboard", icon: "grid" },
      { label: "Company Verification", icon: "shield", count: String(4 - verified.length) },
    ],
  };
  const filtered = opportunities.filter(
    (item) =>
      (!query ||
        `${item.title} ${item.company} ${item.skills.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase())) &&
      (domain === "All domains" || item.domain === domain) &&
      (mode === "All modes" || item.mode === mode),
  );
  const isPublic = page === "Home" || page === "Sign In";

  function internshipCard(item: (typeof opportunities)[number]) {
    const applied = applications.some((a) => a.title === item.title && a.company === item.company);
    return (
      <article className="internship-card" key={item.id}>
        <div className="job-top">
          <div className={`company-logo ${item.color}`}>
            <BrandMark name={item.mark} />
          </div>
          <span className={`mode-tag ${item.mode === "Remote" ? "remote" : ""}`}>
            <span />
            {item.mode}
          </span>
        </div>
        <h3>{item.title}</h3>
        <p className="company-name">
          {item.company}
          <span className="verified-dot">
            <Icon name="check" size={9} />
          </span>
          <span className="job-location">
            {" "}
            {item.mode === "Onsite" ? "Hyderabad" : item.mode === "Hybrid" ? "Bengaluru" : "India"}
          </span>
        </p>
        <div className="job-meta">
          <span>
            <Icon name="money" size={15} />
            <b>₹{item.stipend}</b>
            <small>/ month</small>
          </span>
          <span>
            <Icon name="clock" size={15} />
            {item.duration}
          </span>
        </div>
        <div className="skill-list">
          {item.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
        <div className="job-bottom">
          <span>
            <Icon name="calendar" size={14} />
            Apply by {item.deadline.replace(", 2026", "")}
          </span>
          {item.closed ? (
            <Badge>Closed</Badge>
          ) : (
            <button className="apply-link" onClick={() => setModal(item)}>
              {applied ? "View details" : "Apply now"}
              <Icon name="arrow" size={15} />
            </button>
          )}
        </div>
      </article>
    );
  }
  function stats(
    items: { label: string; value: string; icon: IconName; color: string; foot: string }[],
  ) {
    return (
      <div className="stats-grid">
        {items.map((item) => (
          <div className="stat-card" key={item.label}>
            <div className="stat-heading">
              <span>{item.label}</span>
              <span className={`stat-icon ${item.color}`}>
                <Icon name={item.icon} size={19} />
              </span>
            </div>
            <div className="stat-number">
              {item.value}
              <span className="mini-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            <p>
              <span className={item.foot.startsWith("+") ? "positive" : ""}>
                {item.foot.split("|")[0]}
              </span>
              {item.foot.split("|")[1]}
            </p>
          </div>
        ))}
      </div>
    );
  }
  function applicationTable(compact = false) {
    return (
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>INTERNSHIP</th>
              <th>APPLIED ON</th>
              <th>STATUS</th>
              <th>{compact ? "" : "PROGRESS"}</th>
            </tr>
          </thead>
          <tbody>
            {applications.length ? (
              applications.map((a) => (
                <tr key={a.id}>
                  <td>
                    <div className="table-job">
                      <div className="small-company">
                        <BrandMark name={a.mark} />
                      </div>
                      <div>
                        <strong>{a.title}</strong>
                        <span>{a.company}</span>
                      </div>
                    </div>
                  </td>
                  <td>{a.date}</td>
                  <td>
                    <Badge>{a.status}</Badge>
                  </td>
                  <td>
                    {compact ? (
                      <button
                        className="icon-button"
                        aria-label={`View ${a.company} application`}
                        onClick={() => navigate("My Applications")}
                      >
                        <Icon name="chevron" size={17} />
                      </button>
                    ) : (
                      <div className="application-actions">
                        {a.status !== "Withdrawn" && (
                          <>
                            <div className="tracker">
                              {["Applied", "Shortlisted", "Interview", "Selected"].map((s, i) => (
                                <span
                                  className={
                                    i <=
                                    ["Applied", "Shortlisted", "Interview", "Selected"].indexOf(
                                      a.status,
                                    )
                                      ? "done"
                                      : ""
                                  }
                                  key={s}
                                  title={s}
                                >
                                  <i /> <small>{s}</small>
                                </span>
                              ))}
                            </div>
                            <button
                              className="text-button danger"
                              onClick={() => {
                                setApplications((prev) =>
                                  prev.map((x) =>
                                    x.id === a.id ? { ...x, status: "Withdrawn" } : x,
                                  ),
                                );
                                notify("Application withdrawn");
                              }}
                            >
                              Withdraw
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>No applications yet. Find your first opportunity.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }
  function approvals(decided = false) {
    const people = [
      {
        name: "Ananya Sharma",
        initials: "AS",
        title: "UI/UX Design Intern",
        company: "Figma",
        cgpa: "9.2",
        dept: "CSE · Semester 6",
      },
      {
        name: "Rahul Verma",
        initials: "RV",
        title: "Frontend Developer Intern",
        company: "Microsoft",
        cgpa: "8.8",
        dept: "CSE · Semester 6",
      },
      {
        name: "Priya Reddy",
        initials: "PR",
        title: "Data Analyst Intern",
        company: "Deloitte",
        cgpa: "9.0",
        dept: "CSE · Semester 4",
      },
    ];
    const list = people.filter((p) => (decided ? approval[p.name] : !approval[p.name]));
    return (
      <section className="panel">
        <div className="panel-title">
          <h2>{decided ? "Decided applications" : "Awaiting your approval"}</h2>
          <span className="count-pill">{list.length} applications</span>
        </div>
        {list.length ? (
          list.map((p) => (
            <div className="approval-row" key={p.name}>
              <div className="avatar">{p.initials}</div>
              <div className="approval-info">
                <h3>{p.name}</h3>
                <p>
                  {p.dept} <span>· CGPA {p.cgpa}</span>
                </p>
                <strong>
                  {p.title} <span>at {p.company}</span>
                </strong>
              </div>
              {decided ? (
                <Badge>{approval[p.name]}</Badge>
              ) : (
                <div className="button-row">
                  <button
                    className="button secondary"
                    onClick={() => {
                      setApproval({ ...approval, [p.name]: "Rejected" });
                      notify("Application rejected");
                    }}
                  >
                    Reject
                  </button>
                  <button
                    className="button primary"
                    onClick={() => {
                      setApproval({ ...approval, [p.name]: "Approved" });
                      notify("Application approved");
                    }}
                  >
                    <Icon name="check" size={16} />
                    Approve
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <Icon name="check" size={28} />
            <h3>{decided ? "No decisions yet" : "You’re all caught up"}</h3>
            <p>
              {decided
                ? "Your approved and rejected applications will appear here."
                : "There are no applications waiting for your review."}
            </p>
          </div>
        )}
      </section>
    );
  }

  return (
    <div className={isPublic ? "public-app" : "app-shell"}>
      {isPublic ? (
        <header className="public-header">
          <button className="brand" onClick={() => navigate("Home")}>
            <Logo />
          </button>
          <nav>
            <button
              onClick={() => {
                navigate("Home");
                setTimeout(
                  () => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" }),
                  0,
                );
              }}
            >
              Features
            </button>
            <button
              onClick={() => {
                navigate("Home");
                setTimeout(
                  () => document.getElementById("roles")?.scrollIntoView({ behavior: "smooth" }),
                  0,
                );
              }}
            >
              For everyone
            </button>
            <button
              className="button secondary"
              onClick={() => {
                setRegister(false);
                navigate("Sign In");
              }}
            >
              Sign in
            </button>
            <button
              className="button primary"
              onClick={() => {
                setRegister(true);
                navigate("Sign In");
              }}
            >
              Get started
              <Icon name="arrow" size={16} />
            </button>
          </nav>
        </header>
      ) : (
        <>
          {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}
          <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
            <button className="brand" onClick={() => navigate("Home")} aria-label="IMS home">
              <Logo />
            </button>
            <div className="workspace-switcher">
              <button onClick={() => setRoleOpen(!roleOpen)} className="workspace-button">
                <span className="workspace-icon">
                  <Icon
                    name={role === "Student" ? "users" : role === "Company" ? "building" : "shield"}
                    size={18}
                  />
                </span>
                <span>
                  <strong>{role} workspace</strong>
                  <small>VVITU · 2026–27</small>
                </span>
                <Icon name="chevron" size={15} className="rotate-down" />
              </button>
              {roleOpen && (
                <div className="role-dropdown">
                  {(["Student", "Company", "Faculty", "Admin"] as Role[]).map((r) => (
                    <button key={r} onClick={() => changeRole(r)}>
                      {r} portal{role === r && <Icon name="check" size={16} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="nav-label">WORKSPACE</div>
            <nav className="side-nav">
              {menus[role].map((item) => (
                <button
                  key={item.label}
                  className={page === item.label ? "active" : ""}
                  onClick={() => navigate(item.label)}
                >
                  <Icon name={item.icon} size={19} />
                  <span>{item.label}</span>
                  {item.count && (
                    <span className={`nav-count ${item.label === "Alerts" ? "alert-count" : ""}`}>
                      {item.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
            <div className="sidebar-bottom">
              <div className="help-card">
                <span className="help-icon">
                  <Icon name="spark" size={20} />
                </span>
                <h4>Your next chapter starts here.</h4>
                <p>A little guidance goes a long way.</p>
                <button onClick={() => navigate("Help & Resources")}>
                  Explore resources
                  <Icon name="external" size={13} />
                </button>
              </div>
              <button className="sidebar-utility" onClick={() => navigate("Settings")}>
                <Icon name="settings" size={18} />
                Settings
              </button>
              <button className="sidebar-utility" onClick={() => navigate("Help & Resources")}>
                <Icon name="help" size={18} />
                Help & resources
                <Icon name="external" size={13} />
              </button>
              <div className="sidebar-user">
                <span className="avatar user-photo">AS</span>
                <div>
                  <strong>
                    {role === "Student"
                      ? "Ananya Sharma"
                      : role === "Company"
                        ? "Alex Morgan"
                        : role === "Faculty"
                          ? "Dr. Ravi Kumar"
                          : "V. Srinivas"}
                  </strong>
                  <small>{role === "Student" ? "CSE · 3rd Year" : `${role} account`}</small>
                </div>
                <button
                  className="icon-button"
                  aria-label="Sign out"
                  onClick={() => {
                    navigate("Sign In");
                    setRegister(false);
                  }}
                >
                  <Icon name="logout" size={17} />
                </button>
              </div>
            </div>
          </aside>
          <div className="main-shell">
            <header className="topbar">
              <div className="breadcrumb">
                <button
                  className="mobile-menu icon-button"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open menu"
                >
                  <Icon name="menu" />
                </button>
                <span>Workspace</span>
                <Icon name="chevron" size={13} />
                <strong>{page}</strong>
              </div>
              <div className="topbar-right">
                <span className="academic-year">
                  <span />
                  Academic year 2026–27
                </span>
                <span className="top-divider" />
                <button
                  className="notification-button icon-button"
                  aria-label="View notifications"
                  onClick={() => navigate("Alerts")}
                >
                  <Icon name="bell" size={21} />
                  {!readAlerts && <i />}
                </button>
                <button
                  className="avatar top-avatar"
                  aria-label="Profile settings"
                  onClick={() => navigate("Settings")}
                >
                  AS
                </button>
              </div>
            </header>
            <main className="main-content">
              <div className="page-heading">
                <div>
                  <div className="eyebrow">
                    {role === "Student" && page === "Dashboard"
                      ? "YOUR CAREER, IN MOTION"
                      : `${role.toUpperCase()} WORKSPACE`}
                  </div>
                  <h1>
                    {page === "Dashboard" ? (
                      role === "Student" ? (
                        <>
                          Let’s build your future, Ananya <span className="greeting-spark">✦</span>
                        </>
                      ) : role === "Faculty" ? (
                        "Make the next step possible."
                      ) : role === "Admin" ? (
                        "A clear view of every opportunity."
                      ) : (
                        "Find your next great hire."
                      )
                    ) : (
                      page
                    )}
                  </h1>
                  <p>
                    {page === "Dashboard"
                      ? role === "Student"
                        ? "Your next opportunity is closer than you think. Let’s make it happen."
                        : "Everything you need to keep your internship workflow moving."
                      : page === "Find Internships"
                        ? "Discover opportunities that match your skills and ambitions."
                        : page === "My Applications"
                          ? "Every application. Every update. One place."
                          : page === "Alerts"
                            ? "Stay in the loop with your latest internship updates."
                            : "Manage your internship journey, all in one place."}
                  </p>
                </div>
                {page === "Dashboard" && (
                  <span className="date-display">
                    <Icon name="calendar" size={16} />
                    Monday, October 19, 2026
                  </span>
                )}
              </div>

              {page === "Dashboard" && role === "Student" && (
                <>
                  <section className="welcome-banner">
                    <div className="banner-copy">
                      <span className="banner-eyebrow">
                        <span /> YOUR NEXT BIG THING
                      </span>
                      <h2>
                        Big ambitions.
                        <br />
                        Even bigger opportunities.
                      </h2>
                      <p>
                        Connect with leading companies, gain real-world experience,
                        <br className="desktop-break" /> and take the first step toward a career
                        you’ll love.
                      </p>
                      <button
                        className="button white-button"
                        onClick={() => navigate("Find Internships")}
                      >
                        Explore internships
                        <Icon name="arrow" size={16} />
                      </button>
                      <div className="banner-social">
                        <span className="avatar-stack">
                          <i>AK</i>
                          <i>SR</i>
                          <i>MP</i>
                          <i>RV</i>
                        </span>
                        <span>
                          Join <strong>1,200+</strong> students taking their next step
                        </span>
                      </div>
                    </div>
                    <div className="banner-art" aria-hidden="true">
                      <div className="orbit orbit-one" />
                      <div className="orbit orbit-two" />
                      <div className="orbit orbit-three" />
                      <span className="art-star star-one">✦</span>
                      <span className="art-star star-two">✧</span>
                      <div className="floating-chip chip-top">
                        <span className="tiny-logo">
                          <BrandMark name="microsoft" />
                        </span>
                        <div>
                          <strong>Great careers start here</strong>
                          <small>Your potential. Limitless possibilities.</small>
                        </div>
                      </div>
                      <div className="illustration-card">
                        <div className="illustration-card-top">
                          <span className="illustration-briefcase">
                            <Icon name="briefcase" size={30} />
                          </span>
                          <span className="illustration-spark">✦</span>
                        </div>
                        <div className="art-line" />
                        <div className="art-line short" />
                        <div className="art-tags">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="art-card-footer">
                          <span className="art-avatars">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="art-button">
                            <Icon name="arrow" size={15} />
                          </span>
                        </div>
                      </div>
                      <div className="floating-chip chip-bottom">
                        <span className="success-check">
                          <Icon name="check" size={21} />
                        </span>
                        <div>
                          <strong>You’re on the right track!</strong>
                          <small>One application. A world of possibilities.</small>
                        </div>
                        <span className="chip-dot" />
                      </div>
                    </div>
                  </section>
                  {stats([
                    {
                      label: "Total applications",
                      value: String(9 + applications.length),
                      icon: "briefcase",
                      color: "lavender",
                      foot: "+3 |this month",
                    },
                    {
                      label: "In progress",
                      value: String(
                        applications.filter((a) => !["Selected", "Withdrawn"].includes(a.status))
                          .length + 2,
                      ),
                      icon: "clock",
                      color: "amber",
                      foot: "Keep going! |Great things take time",
                    },
                    {
                      label: "Selected",
                      value: "02",
                      icon: "check",
                      color: "mint",
                      foot: "+1 |this month",
                    },
                    {
                      label: "Available internships",
                      value: "48",
                      icon: "building",
                      color: "sky",
                      foot: "+12 |new opportunities this week",
                    },
                  ])}
                  <div className="dashboard-columns">
                    <div className="dashboard-primary">
                      <section className="recommended-section">
                        <div className="section-heading">
                          <div>
                            <h2>
                              Recommended for you <span className="small-pill">Just for you</span>
                            </h2>
                            <p>Handpicked opportunities that fit your profile.</p>
                          </div>
                          <button
                            className="text-button"
                            onClick={() => navigate("Find Internships")}
                          >
                            View all
                            <Icon name="arrow" size={15} />
                          </button>
                        </div>
                        <div className="internship-grid">
                          {opportunities.slice(0, 2).map(internshipCard)}
                        </div>
                      </section>
                      <section className="panel recent-panel">
                        <div className="panel-title">
                          <h2>Recent applications</h2>
                          <button
                            className="text-button"
                            onClick={() => navigate("My Applications")}
                          >
                            View all
                            <Icon name="arrow" size={15} />
                          </button>
                        </div>
                        {applicationTable(true)}
                      </section>
                    </div>
                    <aside className="dashboard-secondary">
                      <section className="panel profile-panel">
                        <div className="profile-top">
                          <span className="profile-icon">
                            <Icon name="users" size={20} />
                          </span>
                          <h3>
                            A stronger profile.
                            <br />A better first impression.
                          </h3>
                        </div>
                        <p>
                          You’re almost there! Help companies
                          <br className="desktop-break" /> see what makes you, you.
                        </p>
                        <div className="profile-progress-label">
                          <span>Profile completeness</span>
                          <strong>80%</strong>
                        </div>
                        <div className="progress-bar">
                          <span />
                        </div>
                        <div className="profile-task">
                          <span>
                            <Icon name="check" size={11} />
                          </span>
                          Basic information added
                        </div>
                        <div className="profile-task">
                          <span>
                            <Icon name="check" size={11} />
                          </span>
                          Academic details updated
                        </div>
                        <div className="profile-task incomplete">
                          <span />
                          Upload your resume
                        </div>
                        <button className="button secondary" onClick={() => navigate("Settings")}>
                          Complete profile
                          <Icon name="arrow" size={15} />
                        </button>
                      </section>
                      <section className="panel updates-panel">
                        <div className="panel-title">
                          <h2>What’s new</h2>
                          <span className="live-dot" />
                        </div>
                        <div className="news-item">
                          <span className="news-icon lavender">
                            <Icon name="calendar" size={17} />
                          </span>
                          <div>
                            <h4>Campus to career, together</h4>
                            <p>Internship orientation for CSE students on Oct 24.</p>
                            <small>2 hours ago</small>
                          </div>
                        </div>
                        <div className="news-item">
                          <span className="news-icon mint">
                            <Icon name="building" size={17} />
                          </span>
                          <div>
                            <h4>More doors are opening</h4>
                            <p>6 new companies joined our internship community.</p>
                            <small>5 hours ago</small>
                          </div>
                        </div>
                        <button className="text-button" onClick={() => navigate("Alerts")}>
                          See all updates
                          <Icon name="arrow" size={14} />
                        </button>
                      </section>
                    </aside>
                  </div>
                </>
              )}

              {page === "Find Internships" && (
                <>
                  <div className="filter-bar">
                    <div className="search-field">
                      <Icon name="search" size={20} />
                      <input
                        aria-label="Search internships"
                        placeholder="Search by title, company, or skill..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </div>
                    <select
                      aria-label="Filter by domain"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                    >
                      {["All domains", "Design", "Development", "Data Science"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter by mode"
                      value={mode}
                      onChange={(e) => setMode(e.target.value)}
                    >
                      {["All modes", "Remote", "Onsite", "Hybrid"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </div>
                  <div className="results-heading">
                    <span>
                      <strong>{filtered.length} opportunities</strong> to make your next move
                    </span>
                    <button
                      className="text-button"
                      onClick={() => {
                        setQuery("");
                        setDomain("All domains");
                        setMode("All modes");
                      }}
                    >
                      Reset filters
                    </button>
                  </div>
                  <div className="internship-grid browse-grid">{filtered.map(internshipCard)}</div>
                  {!filtered.length && (
                    <div className="empty-state">
                      <Icon name="search" size={32} />
                      <h3>No matching internships</h3>
                      <p>Try another keyword or adjust your filters.</p>
                    </div>
                  )}
                </>
              )}
              {page === "My Applications" && (
                <section className="panel">
                  <div className="panel-title">
                    <h2>Your applications</h2>
                    <span className="count-pill">{applications.length} total</span>
                  </div>
                  {applicationTable()}
                </section>
              )}
              {page === "Alerts" && (
                <section className="panel alerts-panel">
                  <div className="panel-title">
                    <h2>Latest notifications</h2>
                    <button
                      className="text-button"
                      onClick={() => {
                        setReadAlerts(true);
                        notify("All notifications marked as read");
                      }}
                    >
                      {readAlerts ? "All caught up" : "Mark all as read"}
                      <Icon name="check" size={15} />
                    </button>
                  </div>
                  {[
                    {
                      icon: "briefcase",
                      title: "You have an interview with Microsoft",
                      text: "Your application for Frontend Developer Intern is moving forward. Interview: October 23, 10:00 AM IST. The meeting link will be shared by email.",
                      time: "20 minutes ago",
                    },
                    {
                      icon: "check",
                      title: "You’ve been shortlisted by Figma",
                      text: "Congratulations! Your UI/UX Design Intern application stood out. Check My Applications for the latest status.",
                      time: "2 hours ago",
                    },
                    {
                      icon: "calendar",
                      title: "Let’s get you internship-ready",
                      text: "Join the CSE internship orientation on October 24 at 11:00 AM in Seminar Hall A. Bring your questions and your ambition.",
                      time: "5 hours ago",
                    },
                  ].map((n, i) => (
                    <div
                      className={`notification-row ${!readAlerts ? "unread" : ""}`}
                      key={n.title}
                    >
                      <span className={`news-icon ${i === 1 ? "mint" : "lavender"}`}>
                        <Icon name={n.icon as IconName} />
                      </span>
                      <div>
                        <h3>{n.title}</h3>
                        <p>{n.text}</p>
                        <small>{n.time}</small>
                      </div>
                      {!readAlerts && <span className="live-dot" />}
                    </div>
                  ))}
                </section>
              )}

              {page === "Dashboard" && role === "Company" && (
                <>
                  {stats([
                    {
                      label: "Active postings",
                      value: String(3 + posted.length),
                      icon: "briefcase",
                      color: "lavender",
                      foot: "+1 |this month",
                    },
                    {
                      label: "Total applicants",
                      value: "124",
                      icon: "users",
                      color: "sky",
                      foot: "+24 |this week",
                    },
                    {
                      label: "Shortlisted",
                      value: "18",
                      icon: "clock",
                      color: "amber",
                      foot: "Ready |for the next step",
                    },
                    {
                      label: "Selected",
                      value: "06",
                      icon: "check",
                      color: "mint",
                      foot: "+2 |this month",
                    },
                  ])}
                  <section className="panel">
                    <div className="panel-title">
                      <h2>Your internship postings</h2>
                      <button
                        className="button primary"
                        onClick={() => navigate("Post an Internship")}
                      >
                        <Icon name="plus" size={16} />
                        Post internship
                      </button>
                    </div>
                    {[
                      "Frontend Developer Intern",
                      "Product Design Intern",
                      "Data Analyst Intern",
                      ...posted,
                    ].map((title, i) => (
                      <div className="posting-row" key={`${title}-${i}`}>
                        <div className="news-icon lavender">
                          <Icon name="briefcase" />
                        </div>
                        <div className="posting-info">
                          <h3>{title}</h3>
                          <p>Remote · 6 months · ₹35,000/month</p>
                        </div>
                        <Badge>Open</Badge>
                        <button className="text-button" onClick={() => navigate("Applicants")}>
                          View applicants
                          <Icon name="arrow" size={16} />
                        </button>
                      </div>
                    ))}
                  </section>
                </>
              )}
              {page === "Post an Internship" && (
                <section className="panel form-panel">
                  <div className="panel-title">
                    <div>
                      <h2>Open a door to new talent</h2>
                      <p>Tell students what makes this opportunity special.</p>
                    </div>
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const data = new FormData(e.currentTarget);
                      setPosted([...posted, String(data.get("title"))]);
                      notify("Internship published successfully");
                      navigate("Dashboard");
                    }}
                  >
                    <div className="form-grid">
                      <Field
                        label="Internship title"
                        name="title"
                        placeholder="e.g. Frontend Developer Intern"
                        required
                      />
                      <label>
                        Domain
                        <select required>
                          <option>Development</option>
                          <option>Design</option>
                          <option>Data Science</option>
                          <option>Marketing</option>
                        </select>
                      </label>
                      <label>
                        Work mode
                        <select required>
                          <option>Remote</option>
                          <option>Onsite</option>
                          <option>Hybrid</option>
                        </select>
                      </label>
                      <Field
                        label="Monthly stipend (₹)"
                        type="number"
                        placeholder="25000"
                        min="0"
                        required
                      />
                      <Field label="Duration" placeholder="e.g. 3 months" required />
                      <Field label="Application deadline" type="date" min="2026-10-20" required />
                      <div className="full-width">
                        <Field
                          label="Required skills"
                          placeholder="React, JavaScript, CSS"
                          required
                        />
                      </div>
                      <label className="full-width">
                        About the internship
                        <textarea
                          placeholder="What will your intern work on? What will they learn?"
                          required
                          rows={5}
                        />
                      </label>
                    </div>
                    <div className="form-actions">
                      <button
                        className="button secondary"
                        type="button"
                        onClick={() => navigate("Dashboard")}
                      >
                        Cancel
                      </button>
                      <button className="button primary" type="submit">
                        Publish internship
                        <Icon name="arrow" size={16} />
                      </button>
                    </div>
                  </form>
                </section>
              )}
              {page === "Applicants" && (
                <section className="panel">
                  <div className="panel-title">
                    <h2>Meet your potential</h2>
                    <span className="count-pill">4 applicants</span>
                  </div>
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>STUDENT</th>
                          <th>CGPA</th>
                          <th>SKILLS</th>
                          <th>RESUME</th>
                          <th>STATUS</th>
                          <th>NEXT STEP</th>
                        </tr>
                      </thead>
                      <tbody>
                        {["Ananya Sharma", "Rahul Verma", "Priya Reddy", "Arjun Patel"].map(
                          (name, i) => (
                            <tr key={name}>
                              <td>
                                <strong>{name}</strong>
                                <span className="table-sub">CSE · Semester 6</span>
                              </td>
                              <td>{["9.2", "8.8", "9.0", "8.6"][i]}</td>
                              <td>
                                <div className="skill-list">
                                  <span>React</span>
                                  <span>JavaScript</span>
                                </div>
                              </td>
                              <td>
                                <a
                                  className="text-button"
                                  href={`data:text/plain;charset=utf-8,${encodeURIComponent(`${name}\nComputer Science Engineering\nSkills: React, JavaScript, CSS\nCGPA: ${["9.2", "8.8", "9.0", "8.6"][i]}\nSample resume for the IMS prototype.`)}`}
                                  download={`${name.replaceAll(" ", "-")}-resume.txt`}
                                >
                                  <Icon name="file" size={15} />
                                  Resume
                                </a>
                              </td>
                              <td>
                                <Badge>{applicantStatuses[i]}</Badge>
                              </td>
                              <td>
                                <div className="applicant-actions">
                                  {!["Rejected", "Selected"].includes(applicantStatuses[i]) && (
                                    <>
                                      <button
                                        className="button secondary small"
                                        onClick={() => {
                                          const next = [...applicantStatuses];
                                          next[i] =
                                            applicantStatuses[i] === "Applied"
                                              ? "Shortlisted"
                                              : applicantStatuses[i] === "Shortlisted"
                                                ? "Interview"
                                                : "Selected";
                                          setApplicantStatuses(next);
                                          notify(`Applicant status updated to ${next[i]}`);
                                        }}
                                      >
                                        {applicantStatuses[i] === "Applied"
                                          ? "Shortlist"
                                          : applicantStatuses[i] === "Shortlisted"
                                            ? "Schedule interview"
                                            : "Select"}
                                      </button>
                                      <button
                                        className="text-button danger"
                                        onClick={() =>
                                          setApplicantStatuses((s) =>
                                            s.map((x, n) => (n === i ? "Rejected" : x)),
                                          )
                                        }
                                      >
                                        Reject
                                      </button>
                                    </>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
              {role === "Faculty" &&
                ["Dashboard", "Pending Approvals", "Decided"].includes(page) && (
                  <>
                    {page === "Dashboard" &&
                      stats([
                        {
                          label: "Pending approvals",
                          value: String(3 - Object.keys(approval).length),
                          icon: "clock",
                          color: "amber",
                          foot: "Your review |makes a difference",
                        },
                        {
                          label: "Approved",
                          value: String(
                            Object.values(approval).filter((x) => x === "Approved").length,
                          ),
                          icon: "check",
                          color: "mint",
                          foot: "Ready |for their next chapter",
                        },
                        {
                          label: "Students mentored",
                          value: "86",
                          icon: "users",
                          color: "lavender",
                          foot: "+12 |this semester",
                        },
                        {
                          label: "Rejected",
                          value: String(
                            Object.values(approval).filter((x) => x === "Rejected").length,
                          ),
                          icon: "file",
                          color: "sky",
                          foot: "All decisions |in one place",
                        },
                      ])}
                    {approvals(page === "Decided")}
                  </>
                )}
              {page === "Dashboard" && role === "Admin" && (
                <>
                  {stats([
                    {
                      label: "Students placed",
                      value: "246",
                      icon: "users",
                      color: "lavender",
                      foot: "+18% |from last semester",
                    },
                    {
                      label: "Companies verified",
                      value: String(36 + verified.length),
                      icon: "shield",
                      color: "mint",
                      foot: "+6 |this month",
                    },
                    {
                      label: "Open internships",
                      value: "48",
                      icon: "briefcase",
                      color: "sky",
                      foot: "+12 |this week",
                    },
                    {
                      label: "Total applications",
                      value: "1,284",
                      icon: "file",
                      color: "amber",
                      foot: "+24% |from last semester",
                    },
                  ])}
                  <div className="admin-grid">
                    <section className="panel chart-panel">
                      <div className="panel-title">
                        <div>
                          <h2>Applications by domain</h2>
                          <p>A snapshot of where ambition is heading.</p>
                        </div>
                        <span className="count-pill">This semester</span>
                      </div>
                      <div className="chart">
                        <div className="chart-axis">
                          <span>600</span>
                          <span>450</span>
                          <span>300</span>
                          <span>150</span>
                          <span>0</span>
                        </div>
                        <div className="chart-bars">
                          {[
                            { name: "Development", n: 540 },
                            { name: "Design", n: 286 },
                            { name: "Data Science", n: 248 },
                            { name: "Marketing", n: 132 },
                            { name: "Other", n: 78 },
                          ].map((v, i) => (
                            <div className="bar-column" key={v.name}>
                              <span>{v.n}</span>
                              <div
                                style={{
                                  height: `${v.n / 6}%`,
                                  background: [
                                    "#6558e8",
                                    "#8b80ef",
                                    "#a49cf3",
                                    "#beb8f7",
                                    "#d8d4fb",
                                  ][i],
                                }}
                              />
                              <small>{v.name}</small>
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>
                    <section className="panel placement-panel">
                      <span className="stat-icon mint">
                        <Icon name="chart" size={25} />
                      </span>
                      <h2>Progress worth celebrating.</h2>
                      <strong>
                        78<span>%</span>
                      </strong>
                      <p>of eligible students secured an internship this semester.</p>
                      <div className="progress-bar">
                        <span style={{ width: "78%" }} />
                      </div>
                      <span className="positive">+14% from last semester</span>
                    </section>
                  </div>
                  <section className="panel">
                    <div className="panel-title">
                      <h2>Company verification</h2>
                      <button
                        className="text-button"
                        onClick={() => navigate("Company Verification")}
                      >
                        Review companies
                        <Icon name="arrow" size={16} />
                      </button>
                    </div>
                    <div className="posting-row">
                      <span className="news-icon amber">
                        <Icon name="shield" />
                      </span>
                      <div className="posting-info">
                        <h3>{4 - verified.length} companies are waiting for verification</h3>
                        <p>Help students connect with trusted employers.</p>
                      </div>
                      <Badge>Pending</Badge>
                    </div>
                  </section>
                </>
              )}
              {page === "Company Verification" && (
                <section className="panel">
                  <div className="panel-title">
                    <h2>A trusted network starts here</h2>
                    <span className="count-pill">4 companies</span>
                  </div>
                  {["Deloitte", "Notion", "Microsoft", "Figma"].map((company, i) => (
                    <div className="posting-row" key={company}>
                      <div className="small-company">
                        <BrandMark name={company.toLowerCase()} />
                      </div>
                      <div className="posting-info">
                        <h3>{company}</h3>
                        <p>
                          {
                            [
                              "careers@deloitte.com",
                              "recruiting@makenotion.com",
                              "careers@microsoft.com",
                              "careers@figma.com",
                            ][i]
                          }{" "}
                          · Registered Oct {18 - i}, 2026
                        </p>
                      </div>
                      <Badge>{verified.includes(company) ? "Verified" : "Pending"}</Badge>
                      {!verified.includes(company) && (
                        <button
                          className="button primary"
                          onClick={() => {
                            setVerified([...verified, company]);
                            notify(`${company} is now verified`);
                          }}
                        >
                          <Icon name="shield" size={16} />
                          Verify company
                        </button>
                      )}
                    </div>
                  ))}
                </section>
              )}
              {page === "Settings" && (
                <section className="panel form-panel">
                  <div className="panel-title">
                    <div>
                      <h2>Your profile</h2>
                      <p>A little about you. A lot of possibility.</p>
                    </div>
                    <span className="avatar">AS</span>
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      notify("Profile updated for this demo session");
                    }}
                  >
                    <div className="form-grid">
                      <Field label="Full name" defaultValue="Ananya Sharma" required />
                      <Field
                        label="Email address"
                        type="email"
                        defaultValue="ananya.sharma@vvitu.ac.in"
                        required
                      />
                      <Field
                        label="Phone number"
                        type="tel"
                        defaultValue="9876543210"
                        pattern="[0-9+ -]{10,15}"
                        required
                      />
                      <Field label="Department" defaultValue="Computer Science & Engineering" />
                      <Field
                        label="CGPA"
                        type="number"
                        defaultValue="9.2"
                        min="0"
                        max="10"
                        step="0.01"
                      />
                      <Field label="Semester" type="number" defaultValue="6" min="1" max="8" />
                      <label className="full-width">
                        Upload your resume
                        <input type="file" accept=".pdf,.doc,.docx" />
                        <small className="field-help">PDF or Word document, up to 5 MB.</small>
                      </label>
                    </div>
                    <div className="form-actions">
                      <button className="button primary">
                        Save changes
                        <Icon name="check" size={16} />
                      </button>
                    </div>
                  </form>
                </section>
              )}
              {page === "Help & Resources" && (
                <div className="resources-grid">
                  {[
                    {
                      icon: "file",
                      title: "Build a resume that opens doors",
                      text: "Keep it to one page. Highlight your projects, quantify your impact, and tailor your skills to the role.",
                    },
                    {
                      icon: "users",
                      title: "Walk into your interview prepared",
                      text: "Research the company, practice explaining your projects, and prepare thoughtful questions for your interviewer.",
                    },
                    {
                      icon: "shield",
                      title: "Understand the approval process",
                      text: "Apply to an internship, get shortlisted by the company, and let your faculty coordinator review and approve your placement.",
                    },
                  ].map((r) => (
                    <section className="panel resource-card" key={r.title}>
                      <span className="stat-icon lavender">
                        <Icon name={r.icon as IconName} />
                      </span>
                      <h2>{r.title}</h2>
                      <p>{r.text}</p>
                    </section>
                  ))}
                  <section className="panel resource-contact">
                    <h2>A little help, whenever you need it.</h2>
                    <p>Your CSE internship coordinator is here for you.</p>
                    <a className="text-button" href="mailto:internships@vvitu.ac.in">
                      internships@vvitu.ac.in
                      <Icon name="arrow" size={16} />
                    </a>
                  </section>
                </div>
              )}
              <footer className="workspace-footer">
                <span>© 2026 IMS · Made for your next chapter.</span>
                <span>
                  Department of CSE <span className="footer-dot">·</span> VVITU
                </span>
              </footer>
            </main>
          </div>
        </>
      )}
      {page === "Home" && (
        <>
          <section className="landing-hero">
            <span className="landing-tag">
              <span />
              THE NEXT CHAPTER STARTS HERE
            </span>
            <h1>
              One platform for
              <br />
              every <span>internship.</span>
            </h1>
            <p>
              From your first application to your first day. Bring students,
              <br className="desktop-break" /> companies, and coordinators together in one connected
              workspace.
            </p>
            <div className="landing-buttons">
              <button
                className="button primary"
                onClick={() => {
                  setRegister(true);
                  navigate("Sign In");
                }}
              >
                Find your next opportunity
                <Icon name="arrow" size={18} />
              </button>
              <button
                className="button secondary"
                onClick={() => {
                  setRegister(false);
                  navigate("Sign In");
                }}
              >
                Sign in to IMS
              </button>
            </div>
            <div className="landing-proof">
              <span>
                <Icon name="check" size={15} />
                One transparent workflow
              </span>
              <span>
                <Icon name="check" size={15} />
                Built for every role
              </span>
              <span>
                <Icon name="check" size={15} />
                Less busywork. More possibility.
              </span>
            </div>
            <div className="landing-preview">
              <div className="preview-chrome">
                <span />
                <span />
                <span />
                <small>YOUR CAREER, CONNECTED</small>
              </div>
              <div className="preview-content">
                <div>
                  <span className="landing-tag">FROM AMBITION TO OPPORTUNITY</span>
                  <h2>
                    Your next big move.
                    <br />
                    All in one place.
                  </h2>
                  <p>Explore. Apply. Track. Grow.</p>
                  <button className="button primary" onClick={() => changeRole("Student")}>
                    Explore the student portal
                    <Icon name="arrow" size={16} />
                  </button>
                </div>
                <div className="preview-jobs">
                  {opportunities.slice(0, 2).map((item) => (
                    <div className="preview-job" key={item.id}>
                      <div className="small-company">
                        <BrandMark name={item.mark} />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.company} · Remote</p>
                      </div>
                      <Badge>Open</Badge>
                    </div>
                  ))}
                  <div className="preview-success">
                    <Icon name="check" size={17} />
                    Your next chapter is looking good.
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="landing-section problem-section">
            <div>
              <span className="eyebrow">LESS CHAOS. MORE CLARITY.</span>
              <h2>
                Leave the spreadsheets.
                <br />
                Keep the possibilities.
              </h2>
            </div>
            <div className="problem-card">
              <h3>The old way</h3>
              <p>
                Scattered notices. Missed emails. Endless chat groups. No clear view of what comes
                next.
              </p>
            </div>
            <div className="solution-card">
              <Icon name="spark" size={24} />
              <h3>The IMS way</h3>
              <p>
                One connected, transparent workflow. Every opportunity, application, and update,
                right where you need it.
              </p>
            </div>
          </section>
          <section className="landing-section" id="roles">
            <div className="landing-section-title">
              <span className="eyebrow">DIFFERENT ROLES. SHARED POSSIBILITIES.</span>
              <h2>A place for everyone.</h2>
              <p>One ecosystem, built around the people who make it happen.</p>
            </div>
            <div className="role-cards">
              {(
                [
                  {
                    role: "Student",
                    icon: "users",
                    text: "Find your fit. Apply with confidence. Track every step of your journey.",
                  },
                  {
                    role: "Company",
                    icon: "building",
                    text: "Connect with curious minds. Share opportunities and find your next great hire.",
                  },
                  {
                    role: "Faculty",
                    icon: "briefcase",
                    text: "Guide the next generation. Review applications and help students move forward.",
                  },
                  {
                    role: "Admin",
                    icon: "shield",
                    text: "Bring it all together. Verify companies and see the bigger placement picture.",
                  },
                ] as const
              ).map((r) => (
                <button className="panel role-card" key={r.role} onClick={() => changeRole(r.role)}>
                  <span className="stat-icon lavender">
                    <Icon name={r.icon} size={23} />
                  </span>
                  <h3>
                    {r.role === "Faculty"
                      ? "Faculty Coordinator"
                      : r.role === "Admin"
                        ? "Administrator"
                        : r.role}
                  </h3>
                  <p>{r.text}</p>
                  <span className="text-button">
                    Explore portal
                    <Icon name="arrow" size={16} />
                  </span>
                </button>
              ))}
            </div>
          </section>
          <section className="landing-section feature-section" id="features">
            <div className="landing-section-title">
              <span className="eyebrow">THOUGHTFULLY CONNECTED</span>
              <h2>Everything you need. Nothing in your way.</h2>
            </div>
            <div className="feature-grid">
              {[
                {
                  icon: "grid",
                  title: "A workspace for every role",
                  text: "Purpose-built portals keep every stakeholder on the same page.",
                },
                {
                  icon: "search",
                  title: "Find the right fit",
                  text: "Search opportunities by role, skill, domain, and work mode.",
                },
                {
                  icon: "file",
                  title: "Apply with confidence",
                  text: "Validated applications keep your details complete and accurate.",
                },
                {
                  icon: "clock",
                  title: "Know where you stand",
                  text: "Follow your application from applied to selected, step by step.",
                },
                {
                  icon: "shield",
                  title: "Guidance at every step",
                  text: "Faculty approvals keep your academic journey on track.",
                },
                {
                  icon: "bell",
                  title: "Never miss a moment",
                  text: "Timely notifications bring important updates to you.",
                },
                {
                  icon: "chart",
                  title: "See the bigger picture",
                  text: "Placement statistics turn activity into meaningful insights.",
                },
              ].map((f) => (
                <div key={f.title}>
                  <span className="stat-icon lavender">
                    <Icon name={f.icon as IconName} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </section>
          <footer className="public-footer">
            <div className="brand">
              <Logo />
            </div>
            <p>
              Department of CSE
              <br />
              Vasireddy Venkatadri International Technological University
            </p>
            <span>© 2026 IMS. Every future starts somewhere.</span>
          </footer>
        </>
      )}
      {page === "Sign In" && (
        <main className="auth-layout">
          <div className="auth-story">
            <span className="landing-tag">YOUR NEXT CHAPTER</span>
            <h1>
              Great futures
              <br />
              start with
              <br />
              <span>a connection.</span>
            </h1>
            <p>
              One platform for every internship.
              <br />
              And everyone who makes it possible.
            </p>
            <div className="auth-story-bottom">
              <Icon name="shield" size={22} />
              <span>
                A connected campus.
                <br />
                <strong>A world of possibility.</strong>
              </span>
            </div>
            <div className="auth-orbit" />
          </div>
          <div className="auth-form-wrap">
            <div className="auth-form-heading">
              <span className="eyebrow">WELCOME TO IMS</span>
              <h1>{register ? "Your future starts here." : "Good to see you again."}</h1>
              <p>
                {register
                  ? "Create your account and take the next step."
                  : "Sign in to pick up where you left off."}
              </p>
            </div>
            <form
              className="auth-form"
              onSubmit={(e) => {
                e.preventDefault();
                navigate("Dashboard");
                notify(
                  register
                    ? "Welcome to the IMS demo! Your workspace is ready."
                    : "Welcome back! You’re exploring the IMS demo.",
                );
              }}
            >
              {register && (
                <Field
                  label="Full name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              )}
              <Field
                label="Email address"
                type="email"
                placeholder="you@college.edu"
                autoComplete="email"
                required
              />
              <Field
                label="Password"
                type="password"
                placeholder={register ? "At least 8 characters" : "Enter your password"}
                minLength={8}
                autoComplete={register ? "new-password" : "current-password"}
                required
              />
              <label>
                I am a
                <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
                  {(["Student", "Company", "Faculty", "Admin"] as Role[]).map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              {register && (
                <label className="checkbox-label">
                  <input type="checkbox" required />I agree to use this portal responsibly.
                </label>
              )}
              <button className="button primary auth-submit">
                {register ? "Create account" : "Sign in"}
                <Icon name="arrow" size={17} />
              </button>
              <p className="auth-toggle">
                {register ? "Already part of the community?" : "New to IMS?"}{" "}
                <button type="button" onClick={() => setRegister(!register)}>
                  {register ? "Sign in" : "Create an account"}
                </button>
              </p>
              <div className="demo-note">
                <Icon name="help" size={16} />
                <span>
                  This is an interactive prototype. No real account is created, and changes are not
                  saved after refresh.
                </span>
              </div>
              <button
                className="text-button demo-link"
                type="button"
                onClick={() => changeRole(role)}
              >
                Just exploring? Try the demo
                <Icon name="arrow" size={15} />
              </button>
            </form>
          </div>
        </main>
      )}
      {modal && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <section
            className="application-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-title"
          >
            <button
              className="modal-close icon-button"
              aria-label="Close application"
              onClick={() => setModal(null)}
            >
              <Icon name="close" />
            </button>
            <div className="modal-heading">
              <div className={`company-logo ${modal.color}`}>
                <BrandMark name={modal.mark} />
              </div>
              <div>
                <span className="eyebrow">YOUR NEXT CHAPTER</span>
                <h2 id="application-title">{modal.title}</h2>
                <p>
                  {modal.company} · {modal.mode} · ₹{modal.stipend}/month
                </p>
              </div>
            </div>
            <p className="modal-description">{modal.description}</p>
            {applications.some((a) => a.title === modal.title && a.company === modal.company) ? (
              <div className="already-applied">
                <Icon name="check" size={25} />
                <h3>You’re already in the running.</h3>
                <p>Follow your next steps in My Applications.</p>
                <button
                  className="button primary"
                  onClick={() => {
                    setModal(null);
                    navigate("My Applications");
                  }}
                >
                  View my applications
                  <Icon name="arrow" size={16} />
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const resume = new FormData(e.currentTarget).get("resume") as File;
                  if (resume.size > 5 * 1024 * 1024) {
                    notify("Please choose a resume smaller than 5 MB");
                    return;
                  }
                  setApplications([
                    ...applications,
                    {
                      id: Date.now(),
                      title: modal.title,
                      company: modal.company,
                      mark: modal.mark,
                      date: "Oct 19, 2026",
                      status: "Applied",
                    },
                  ]);
                  setModal(null);
                  notify("Application submitted. Your next chapter is underway!");
                  navigate("My Applications");
                }}
              >
                <div className="form-grid">
                  <Field label="Full name" defaultValue="Ananya Sharma" required />
                  <Field
                    label="Email"
                    type="email"
                    defaultValue="ananya.sharma@vvitu.ac.in"
                    required
                  />
                  <Field
                    label="Phone number"
                    type="tel"
                    pattern="[0-9+ -]{10,15}"
                    placeholder="10-digit phone number"
                    required
                  />
                  <Field
                    label="CGPA"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    defaultValue="9.2"
                    required
                  />
                  <label>
                    Department
                    <select required>
                      <option>Computer Science & Engineering</option>
                      <option>Information Technology</option>
                      <option>Electronics & Communication</option>
                      <option>Mechanical Engineering</option>
                    </select>
                  </label>
                  <label>
                    Semester
                    <select required defaultValue="6">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                  <label className="full-width">
                    Your skills
                    <input placeholder="e.g. React, Figma, Python" required />
                  </label>
                  <label className="full-width">
                    Resume
                    <input name="resume" type="file" accept=".pdf,.doc,.docx" required />
                    <small className="field-help">
                      PDF or Word document · Maximum 5 MB · Used in this demo only
                    </small>
                  </label>
                  <label className="full-width">
                    Why is this opportunity right for you?
                    <textarea
                      rows={3}
                      minLength={30}
                      placeholder="Share a little about your interests and what you’d bring to the team (at least 30 characters)."
                      required
                    />
                  </label>
                  <label className="checkbox-label full-width">
                    <input type="checkbox" required />I confirm that the information provided is
                    accurate.
                  </label>
                </div>
                <div className="form-actions">
                  <button className="button secondary" type="button" onClick={() => setModal(null)}>
                    Cancel
                  </button>
                  <button className="button primary" type="submit">
                    Submit application
                    <Icon name="arrow" size={16} />
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          <span>
            <Icon name="check" size={17} />
          </span>
          {toast}
          <button className="icon-button" onClick={() => setToast("")} aria-label="Dismiss message">
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label>
      {label}
      <input {...props} />
    </label>
  );
}
