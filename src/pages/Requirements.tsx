import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { reqs, regs, models } from "../data/mockData";
import {
  Title,
  Table,
  Badge,
  Panel,
  Details,
  ModelLink,
} from "../components/UI";
export default function Requirements() {
  const [q, set] = useState(""),
    [params, show] = useSearchParams();
  const r = reqs.find((x) => x.id === params.get("id"));
  const rows = reqs.filter((x) =>
    [x.name, x.id, ...regs[x.reg], x.clause, x.condition, models[x.model][0]]
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase()),
  );
  return (
    <>
      <Title
        action={
          <input
            placeholder="Search requirements…"
            value={q}
            onChange={(e) => set(e.target.value)}
          />
        }
      >
        Requirements
      </Title>
      <Table
        cols="ID|Requirement|Framework|Source clause|Applicability|Decision model|Review status"
        rows={rows.map((x) => [
          x.id,
          x.name,
          regs[x.reg][1],
          x.clause,
          x.condition,
          <ModelLink r={x} />,
          <Badge>
            {x.status === 5 || x.status === 6 ? "Pending" : "Reviewed"}
          </Badge>,
        ])}
        select={(i) => show({ id: rows[i].id })}
      />
      {r && (
        <Panel title={r.id + " · " + r.name} close={() => show({})}>
          <Details
            data={{
              Description: r.description,
              Source: regs[r.reg][0] + " · " + r.clause,
              Conditions: r.condition,
              Exceptions: r.exception,
              "Required evidence":
                r.gap || (r.ev < 0 ? "Machine control test record" : r.proof),
              "Decision model": <ModelLink r={r} />,
            }}
          />
        </Panel>
      )}
    </>
  );
}
