import { related, guidedLink } from "../data/questionnaire";
import { useProject } from "../data/projects";
import { useState } from "react";
import { Link } from "react-router-dom";
import { regs, statuses, sources, finding } from "../data/mockData";
import {
  Title,
  Table,
  Badge,
  Panel,
  Details,
  Links,
  Path,
  ModelLink,
} from "../components/UI";
export default function Assessment() {
  const { entries, reqs, docs, project } = useProject();
  const [i, set] = useState(-1),
    r = reqs[i];
  return (
    <>
      <Title sub={project + " · Full baseline"}>Compliance Matrix</Title>
      <Table
        cols="Requirement ID|Description|Regulation|Applicability|Assessment status|Related declarations (unverified)|Evidence|Decision model"
        rows={reqs.map((x) => [
          x.id,
          x.name,
          regs[x.reg][1],
          x.scope,
          <Badge>{statuses[x.status]}</Badge>,
          <div className="grid gap-1">
            {entries
              .filter(({ d }) => related(d, [x]).length)
              .map(({ d, status }) => (
                <Link
                  key={d.id}
                  title={d.title}
                  onClick={(e) => e.stopPropagation()}
                  to={guidedLink(d.id)}
                >
                  {d.id.toUpperCase()} · {status}
                </Link>
              ))}
          </div>,
          x.proof,
          <ModelLink r={x} />,
        ])}
        select={set}
      />
      {r && (
        <Panel title={r.name} close={() => set(-1)}>
          <Links items={[r]} />
          <Details
            data={{
              Justification: r.gap
                ? "The record does not establish the control. Missing information — " +
                  r.gap
                : r.ev < 0
                  ? r.exception
                  : r.proof +
                    " supports the stated requirement under the simulated criteria.",
              "Product fact": r.observed,
              Evidence:
                r.ev < 0 ? "None" : docs[sources[r.ev]] + " · " + r.proof,
              "Decision path": <Path r={r} />,
            }}
          />
          {r.gap && <Link to={finding(r)}>View finding →</Link>}
        </Panel>
      )}
    </>
  );
}
