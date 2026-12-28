import GraphViewer, { type Point } from "../components/GraphViewer";
import { Title, Details, Links } from "../components/UI";
import { reqs, regs, models } from "../data/mockData";
const r = reqs[0];
const points: Point[] = [
  [regs[0][0], 1, 0],
  ["Article 13", 1, 1],
  ["Digital product", 0, 1],
  ["Scope exclusions", 2, 1],
  [r.id + " · " + r.name, 1, 2],
  ["IEC 62443", 0, 2],
  [models[2][0], 0.5, 3],
  [r.proof, 1.5, 3],
];
export default function KnowledgeGraph() {
  return (
    <>
      <Title sub="Select a node to inspect its source and relationships.">
        Knowledge Graph
      </Title>
      <GraphViewer
        points={points}
        edges={[
          [0, 1],
          [0, 2],
          [0, 3],
          [1, 4],
          [5, 4],
          [4, 6],
          [4, 7],
        ]}
        detail={(i) => (
          <>
            <Details
              data={{
                Type: [
                  "Regulation",
                  "Article",
                  "Definition",
                  "Exception",
                  "Requirement",
                  "Standard",
                  "Decision model",
                  "Evidence",
                ][i],
                Source: [
                  regs[0][0],
                  "CRA",
                  "CRA definitions",
                  "CRA scope",
                  r.clause,
                  "IEC",
                  "Decision library",
                  "Firmware update design",
                ][i],
              }}
            />
            <Links items={[r]} />
          </>
        )}
      />
    </>
  );
}
