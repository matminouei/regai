import { useProject } from "../data/projects";
import { useSearchParams } from "react-router-dom";
import {
  Title,
  Table,
  Tabs,
  Details,
  Links,
  Path,
  Badge,
} from "../components/UI";
import { evidence, sources, statuses, parts } from "../data/mockData";
export default function Findings() {
  const { project, docs, reqs, findings } = useProject();
  const records = evidence
    .map((x, i) => ({ x, i }))
    .filter(({ i }) => reqs.some((r) => r.ev === i));
  const [params, set] = useSearchParams(),
    tab = params.has("evidence") ? 0 : 1;
  return (
    <>
      <Title
        sub={
          project +
          " · " +
          records.length +
          " evidence records and " +
          findings.length +
          " open findings"
        }
      >
        Evidence & Findings
      </Title>
      <Tabs
        names={["Evidence", "Findings"]}
        value={tab}
        set={(i) => set(i ? {} : { evidence: "all" })}
      />
      {tab === 0 ? (
        <Table
          cols="Record|Engineering document|Evidence|Supported requirements"
          rows={records.map(({ x, i }) => [
            "EV-" + (i + 1),
            docs[sources[i]],
            x,
            <Links items={reqs.filter((r) => r.ev === i)} />,
          ])}
        />
      ) : (
        findings.map((r, i) => (
          <details
            key={r.id}
            open={
              params.get("id") === r.id ||
              (!findings.some((x) => x.id === params.get("id")) && !i)
            }
          >
            <summary>
              F-0{i + 1} · {r.gap} <Badge>{statuses[r.status]}</Badge>
            </summary>
            <Details
              data={{
                Requirement: <Links items={[r]} />,
                "Product component": parts[r.part],
                "Observed fact": r.observed,
                "Existing evidence": docs[sources[r.ev]] + " · " + r.proof,
                "Missing evidence": r.gap,
                Assessment:
                  statuses[r.status] + " — compliance not fully demonstrated.",
                "Recommended action": r.action,
              }}
            />
            <h3>Traceability</h3>
            <Path r={r} />
          </details>
        ))
      )}
    </>
  );
}
