import { useProject } from "./data/projects";
import ProjectSelector from "./components/ProjectSelector";
import { lazy, Suspense, useState, useEffect } from "react";
import {
  Routes,
  Route,
  NavLink,
  useLocation,
  Navigate,
} from "react-router-dom";
import {
  PanelLeft,
  ChevronRight,
  ShieldCheck as Logo,
  FlaskConical as Demo,
  LayoutDashboard,
  Library,
  Network,
  ListChecks,
  GitBranch,
  FlaskConical,
  ShieldCheck,
  FolderKanban,
  Files,
  Boxes,
  ClipboardCheck,
  ScanLine,
  TableProperties,
  FileSearch,
  Sparkles,
  Workflow,
  History,
  FileChartColumn,
  Settings2,
} from "lucide-react";
import Dashboard from "./pages/Dashboard";
import Regulations from "./pages/Regulations";

import Requirements from "./pages/Requirements";

import Scenarios from "./pages/Scenarios";
import Coverage from "./pages/Coverage";
import Projects from "./pages/Projects";
import Documents from "./pages/Documents";

import Guided from "./pages/Guided";
import Examiner from "./pages/Examiner";
import Assessment from "./pages/Assessment";
import Findings from "./pages/Findings";
import Copilot from "./pages/Copilot";

import Changes from "./pages/Changes";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
const KnowledgeGraph = lazy(() => import("./pages/KnowledgeGraph"));
const ProductModel = lazy(() => import("./pages/ProductModel"));
const Agents = lazy(() => import("./pages/Agents"));
const Decisions = lazy(() => import("./pages/Decisions"));
const routes = [
  {
    group: "Overview",
    path: "/",
    title: "Dashboard",
    Icon: LayoutDashboard,
    Page: Dashboard,
  },
  {
    group: "Knowledge Base",
    path: "/regulations",
    title: "Regulatory Library",
    Icon: Library,
    Page: Regulations,
  },
  {
    group: "",
    path: "/knowledge-graph",
    title: "Knowledge Graph",
    Icon: Network,
    Page: KnowledgeGraph,
  },
  {
    group: "",
    path: "/requirements",
    title: "Requirements",
    Icon: ListChecks,
    Page: Requirements,
  },
  {
    group: "Decision Models",
    path: "/decisions",
    title: "Decision Explorer",
    Icon: GitBranch,
    Page: Decisions,
  },
  {
    group: "",
    path: "/scenarios",
    title: "Scenario Testing",
    Icon: FlaskConical,
    Page: Scenarios,
  },
  {
    group: "",
    path: "/coverage",
    title: "Coverage & Verification",
    Icon: ShieldCheck,
    Page: Coverage,
  },
  {
    group: "Projects",
    path: "/projects",
    title: "Project Overview",
    Icon: FolderKanban,
    Page: Projects,
  },
  {
    group: "",
    path: "/documents",
    title: "Documents",
    Icon: Files,
    Page: Documents,
  },
  {
    group: "",
    path: "/product-model",
    title: "Product Model",
    Icon: Boxes,
    Page: ProductModel,
  },
  {
    group: "Assessment",
    path: "/examiner",
    title: "Autonomous Examiner",
    Icon: ScanLine,
    Page: Examiner,
  },
  {
    group: "",
    path: "/guided",
    title: "Guided Self-Assessment",
    Icon: ClipboardCheck,
    Page: Guided,
  },
  {
    group: "",
    path: "/assessment",
    title: "Compliance Matrix",
    Icon: TableProperties,
    Page: Assessment,
  },
  {
    group: "",
    path: "/findings",
    title: "Evidence & Findings",
    Icon: FileSearch,
    Page: Findings,
  },
  {
    group: "AI Assistant",
    path: "/copilot",
    title: "Compliance Copilot",
    Icon: Sparkles,
    Page: Copilot,
  },
  {
    group: "Management",
    path: "/agents",
    title: "Agent Workflow",
    Icon: Workflow,
    Page: Agents,
  },
  {
    group: "",
    path: "/changes",
    title: "Regulatory Changes",
    Icon: History,
    Page: Changes,
  },
  {
    group: "",
    path: "/reports",
    title: "Reports",
    Icon: FileChartColumn,
    Page: Reports,
  },
  {
    group: "",
    path: "/settings",
    title: "Settings",
    Icon: Settings2,
    Page: Settings,
  },
];
export default function App() {
  const { pathname } = useLocation();
  const { item } = useProject();
  const [hidden, toggle] = useState(false);
  const index = routes.findIndex((r) => r.path === pathname);
  useEffect(() => {
    window.scrollTo(0, 0);
    toggle(false);
  }, [pathname]);
  return (
    <div className={hidden ? "toggled" : ""}>
      {hidden && (
        <div className="shade md:hidden" onClick={() => toggle(false)} />
      )}
      <aside>
        <div className="brand">
          <Logo size={32} color="#087e70" fill="#dbf6ed" />
          RegAI
        </div>
        <ProjectSelector closeMenu={() => toggle(false)} />
        <nav>
          {routes.map(({ group, title, path, Icon }) => (
            <div key={path}>
              {group && <small>{group}</small>}
              <NavLink to={path}>
                <Icon />
                {title}
              </NavLink>
            </div>
          ))}
        </nav>
      </aside>
      <div className="workspace">
        <header>
          <button
            aria-label="Toggle menu"
            className="plain"
            onClick={() => toggle(!hidden)}
          >
            <PanelLeft />
          </button>
          <span className="hidden sm:flex items-center gap-3 border-l pl-5">
            {
              routes
                .slice(0, index + 1)
                .reverse()
                .find((r) => r.group)?.group
            }
            <ChevronRight />
          </span>
          <strong className="min-w-0">
            {routes[index]?.title}
            <span className="block truncate md:hidden text-xs">
              {item.name}
            </span>
          </strong>
          <span className="demo ml-auto">
            <Demo /> Simulated data
          </span>
          <span className="avatar">JD</span>
        </header>
        <main>
          <Suspense fallback={<p>Loading workspace…</p>}>
            <Routes>
              {routes.map(({ path, Page }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <Page
                      key={
                        [
                          "/regulations",
                          "/knowledge-graph",
                          "/requirements",
                          "/coverage",
                          "/agents",
                          "/settings",
                        ].includes(path)
                          ? path
                          : item.id + ":" + item.profile
                      }
                    />
                  }
                />
              ))}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <footer>
            Regulatory Compliance Assistant · All results are simulated and
            require expert review.
          </footer>
        </main>
      </div>
    </div>
  );
}
