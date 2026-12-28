import { Link } from "react-router-dom";
import {
  Library,
  ListChecks,
  GitBranch,
  Files,
  TriangleAlert,
  ChartPie,
  ArrowRight,
  ScanLine,
  Network,
  FlaskConical,
  Sparkles,
  FileText,
  ChevronRight,
} from "lucide-react";
import { Title } from "../components/UI";
import { useProject } from "../data/projects";
import { Bot, HeartPulse, LockKeyhole } from "lucide-react";
import Controller from "../components/Controller";
export default function Dashboard() {
  const {
    project,
    profile,
    item,
    purpose,
    frameworks,
    docs,
    reqs,
    findings,
    coverage,
  } = useProject();
  const counts = [
    reqs.filter((r) => !r.status).length,
    findings.length,
    reqs.filter((r) => r.status === 4).length,
  ];
  const start = (counts[0] * 100) / reqs.length,
    end = 100 - (counts[2] * 100) / reqs.length;
  const ProductIcon = {
    M100: HeartPulse,
    R300: Bot,
    S400: LockKeyhole,
    X200: Bot,
  }[item.profile];
  const metrics = [
    [
      "Regulatory frameworks",
      frameworks.length,
      Library,
      "regulations",
      "#2469cf",
      "#eaf2ff",
    ],
    [
      "Atomic requirements",
      reqs.length,
      ListChecks,
      "requirements",
      "#087e70",
      "#ddf6f1",
    ],
    [
      "Decision models",
      new Set(reqs.map((r) => r.model)).size,
      GitBranch,
      "decisions",
      "#8051cb",
      "#f2ecff",
    ],
    [
      "Project documents",
      docs.length,
      Files,
      "documents",
      "#3870ce",
      "#ebf2ff",
    ],
    [
      "Open findings",
      findings.length,
      TriangleAlert,
      "findings",
      "#d67a16",
      "#fff2df",
    ],
    [
      "Requirements coverage",
      coverage + "%",
      ChartPie,
      "coverage",
      "#087e70",
      "#ddf6f1",
    ],
  ] as const;
  const quick = [
    ["Knowledge Graph", Network, "knowledge-graph"],
    ["Scenario Testing", FlaskConical, "scenarios"],
    ["Compliance Copilot", Sparkles, "copilot"],
    ["View Report", FileText, "reports"],
  ] as const;

  return (
    <>
      <Title
        sub="An overview of your regulatory compliance workspace."
        action={
          <Link className="btn" to="/examiner">
            <ScanLine />
            Start Compliance Examination
          </Link>
        }
      >
        Dashboard
      </Title>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
        {metrics.map(([label, value, Icon, path, color, background]) => (
          <Link className="metric card" key={path} to={"/" + path}>
            <span style={{ color, background }}>
              <Icon size={24} />
            </span>
            <div>
              {label}
              <b>{value}</b>
            </div>
          </Link>
        ))}
      </div>
      <div className="grid gap-5 my-6 xl:grid-cols-[1.18fr_1fr]">
        <div className="card project">
          {item.profile === "X200" ? (
            <Controller label={item.id === "X200" ? "X200" : "IoT"} />
          ) : (
            <ProductIcon aria-hidden className="product-icon" />
          )}
          <div className="relative">
            <small>
              <i />
              Active project
            </small>
            <h2>{project}</h2>
            <p>{purpose}</p>
            <div className="row">
              {[
                "EU market",
                profile.os,
                profile.ai === "None" ? "No AI" : "AI-enabled",
              ].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
          <Link to="/projects">
            View project <ArrowRight />
          </Link>
        </div>
        <div className="card assessment">
          <h2>Latest assessment</h2>
          <div className="flex items-center gap-6 my-5">
            <div
              className="donut"
              style={{
                background: `conic-gradient(#0b9684 0 ${start}%,#f4ac43 ${start}% ${end}%,#cbd6df ${end}% 100%)`,
              }}
            >
              <div>
                <b>{reqs.length}</b>Requirements
              </div>
            </div>
            <div className="grow">
              {["Satisfied", "Open findings", "Not applicable"].map((x, i) => (
                <div className="legend" key={x}>
                  <i
                    style={{ background: ["#0b9684", "#f4ac43", "#cbd6df"][i] }}
                  />
                  {x}
                  <b className="ml-auto">{counts[i]}</b>
                </div>
              ))}
            </div>
          </div>
          <Link to="/assessment">
            View compliance matrix <ArrowRight />
          </Link>
        </div>
      </div>
      <h2>Quick access</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mt-4">
        {quick.map(([name, Icon, path]) => (
          <Link key={name} className="card quick" to={"/" + path}>
            <Icon />
            {name}
            <ChevronRight className="ml-auto" />
          </Link>
        ))}
      </div>
    </>
  );
}
