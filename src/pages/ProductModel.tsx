import { useProject } from "../data/projects";
import { useState } from "react";
import GraphViewer from "../components/GraphViewer";
import { Title, Table, Tabs, Details, Links } from "../components/UI";
import { parts } from "../data/mockData";
export default function ProductModel() {
  const { project, reqs, facts, docs, profile } = useProject();
  const [tab, set] = useState(0);
  return (
    <>
      <Title>Product Model</Title>
      <Tabs names={["Architecture", "Product facts"]} value={tab} set={set} />
      {tab ? (
        <Table
          cols="Fact|Value|Source"
          rows={facts.map(([k, v, d]) => [k, v, docs[d]])}
        />
      ) : (
        <GraphViewer
          horizontal
          points={[
            [project, 0, 2],
            ...parts.map((p, i): [string, number, number] => [
              p,
              [1, 2, 2, 2, 1, 2, 2, 1][i],
              [1, 0, 1, 2, 3.5, 3, 4, 5][i],
            ]),
          ]}
          edges={[
            [0, 1],
            [1, 2],
            [1, 3],
            [1, 4],
            [0, 5],
            [5, 6],
            [5, 7],
            [0, 8],
          ]}
          detail={(i) => {
            const items = reqs.filter((r) => !i || r.part === i - 1);
            return (
              <>
                <Details
                  data={
                    i
                      ? Object.fromEntries(facts.filter((f) => f[3] === i - 1))
                      : { Type: profile.type }
                  }
                />
                <h3>Related requirements</h3>
                <Links items={items} />
                <h3>Evidence</h3>
                {[...new Set(items.map((r) => r.proof))].join(" · ")}
              </>
            );
          }}
        />
      )}
    </>
  );
}
