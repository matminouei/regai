import { related } from "../data/questionnaire";
import { useProject } from "../data/projects";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Circle, LoaderCircle, Play } from "lucide-react";
import { Title, Progress, Results } from "../components/UI";
import { steps, sources } from "../data/mockData";
function Choices({
  title,
  options,
  value,
  set,
}: {
  title: string;
  options: string[];
  value: number[];
  set: (v: number[]) => void;
}) {
  return (
    <>
      <h3>
        {title} ({value.length})
      </h3>
      {options.map((x, i) => (
        <label className="check" key={x}>
          <input
            type="checkbox"
            checked={value.includes(i)}
            onChange={(e) =>
              set(
                e.target.checked ? [...value, i] : value.filter((j) => i !== j),
              )
            }
          />
          {x}
        </label>
      ))}
    </>
  );
}
export default function Examiner() {
  const {
    entries,
    project,
    projects,
    select,
    active,
    docs,
    reqs,
    facts,
    profile,
    frameworks,
  } = useProject();
  const [d, setDocs] = useState(docs.map((_, i) => i)),
    [f, setRegs] = useState(frameworks.map((_, i) => i)),
    [stage, set] = useState(-1);
  const running = stage >= 0 && stage < 10;
  useEffect(() => {
    if (running) {
      const timer = setInterval(() => set((i) => i + 1), 1200);
      return () => clearInterval(timer);
    }
  }, [running]);
  const items = reqs.filter((r) => f.includes(profile.scope.indexOf(r.reg))),
    available = items.filter((r) => r.ev < 0 || d.includes(sources[r.ev])),
    gaps = available.filter((r) => r.gap).length;
  const targets = available.filter(
    (r) => r.gap && entries.some(({ d }) => related(d, [r]).length),
  );
  const logs = [
    d.length + " documents discovered",
    facts.filter((x) => d.includes(x[2])).length + " facts extracted",
    "Component graph constructed",
    f.length + " frameworks screened",
    items.filter((r) => r.scope !== "No").length +
      " potentially applicable requirements",
    new Set(items.map((r) => r.model)).size + " decision models evaluated",
    available.filter((r) => r.ev >= 0).length + " evidence links examined",
    gaps + " findings generated",
    gaps + " findings verified",
    "Draft assessment report completed",
  ];
  return (
    <>
      <Title sub={project + " · Simulated assessment"}>
        Autonomous Examiner
      </Title>
      {stage < 0 ? (
        <section>
          <label>
            Project
            <select value={active} onChange={(e) => select(e.target.value)}>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <div className="grid md:grid-cols-2 mb-6">
            <div>
              <Choices
                title="Regulatory frameworks"
                options={frameworks.map((x) => x[0])}
                value={f}
                set={setRegs}
              />
            </div>
            <div>
              <Choices
                title="Engineering documents"
                options={docs}
                value={d}
                set={setDocs}
              />
            </div>
          </div>
          <button disabled={!d.length || !f.length} onClick={() => set(0)}>
            <Play />
            Start Examination
          </button>
        </section>
      ) : (
        <>
          {stage === 10 && (
            <section>
              <h2>Assessment complete</h2>
              <Results items={available} />
              <p>
                {items.length - available.length} requirements deferred due to
                excluded documents. Links open the full project baseline.
              </p>
              <div className="row mt-4">
                {targets.length > 0 && (
                  <Link
                    className="btn"
                    to={
                      "/guided?gaps=" +
                      targets.map((r) => r.id).join(",") +
                      "&project=" +
                      encodeURIComponent(active)
                    }
                  >
                    Resolve assessment gaps →
                  </Link>
                )}
                <Link to="/assessment">Compliance Matrix</Link>
                <Link to="/findings">Findings</Link>
                <Link to="/reports">Reports</Link>
                <button className="secondary" onClick={() => set(-1)}>
                  New examination
                </button>
              </div>
            </section>
          )}
          <section>
            <h2>Examination progress · {stage * 10}%</h2>
            <Progress value={stage * 10} />
            <div className="grid gap-6 lg:grid-cols-2 mt-6">
              <div>
                {steps.map((s, i) => (
                  <div className="row mb-3" key={s}>
                    {i < stage ? (
                      <CheckCircle2 color="teal" />
                    ) : i === stage ? (
                      <LoaderCircle className="animate-spin" />
                    ) : (
                      <Circle color="#ccd6df" />
                    )}
                    {s}
                  </div>
                ))}
              </div>
              <div className="log" aria-live="polite">
                <b>Execution log</b>
                {logs.slice(0, stage).map((l, i) => (
                  <div key={i}>› {l}.</div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
