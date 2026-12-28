import { useState } from "react";
import {
  Title,
  Table,
  Badge,
  Panel,
  Details,
  Links,
  ModelLink,
} from "../components/UI";
import { reqs, regs } from "../data/mockData";
const items = (i: number) => reqs.filter((r) => r.reg === i);
const unique = (i: number) =>
  items(i).filter((r, j, a) => a.findIndex((x) => r.model === x.model) === j);
export default function Regulations() {
  const [i, set] = useState(-1),
    [added, add] = useState(false);
  return (
    <>
      <Title
        action={
          <button disabled={added} onClick={() => add(true)}>
            + Add Regulatory Source
          </button>
        }
      >
        Regulatory Library
      </Title>
      {added && (
        <section>
          Sample guidance imported into the review queue. Extraction pending.
        </section>
      )}
      <Table
        cols="Name|Jurisdiction|Category|Requirements|Decision models|Knowledge base"
        rows={regs.map(([name, , cat], j) => [
          name,
          j === 5 ? "International" : "EU",
          cat,
          items(j).length,
          unique(j).length,
          <Badge>Indexed</Badge>,
        ])}
        select={set}
      />
      {i >= 0 && (
        <Panel title={regs[i][0]} close={() => set(-1)}>
          <Details
            data={{
              Description: regs[i][3],
              Clauses: [...new Set(items(i).map((r) => r.clause))].join(", "),
              Requirements: <Links items={items(i)} />,
              "Decision models": unique(i).map((r) => (
                <div key={r.id}>
                  <ModelLink r={r} />
                </div>
              )),
            }}
          />
        </Panel>
      )}
    </>
  );
}
