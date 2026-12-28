import { useProject } from "../data/projects";
import { useState } from "react";
import {
  Title,
  Table,
  Panel,
  Links,
  Details,
  ModelLink,
} from "../components/UI";
import { changes, reqs, regs, parts } from "../data/mockData";
export default function Changes() {
  const { profile, project } = useProject();
  const [i, set] = useState(-1),
    r = reqs[changes[i]?.[1]];
  return (
    <>
      <Title sub={project + " · Simulated change impact"}>
        Regulatory Changes
      </Title>
      <Table
        cols="Change event|Framework|Status"
        rows={changes.map(([x, j]) => [
          x,
          regs[reqs[j].reg][0],
          profile.scope.includes(reqs[j].reg)
            ? "Reassessment required"
            : "Outside project scope",
        ])}
        select={set}
      />
      {r && (
        <Panel title={changes[i][0]} close={() => set(-1)}>
          <Details
            data={{
              Clause: r.clause,
              Requirement: <Links items={[r]} />,
              "Decision model": <ModelLink r={r} />,
              Component: profile.scope.includes(r.reg)
                ? parts[r.part]
                : "None in scope",
              Reassessment: profile.scope.includes(r.reg)
                ? r.action + " Re-run the linked model and review the finding."
                : "No reassessment for this project.",
            }}
          />
        </Panel>
      )}
    </>
  );
}
