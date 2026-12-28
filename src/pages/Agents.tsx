import GraphViewer from "../components/GraphViewer";
import { Title, Details } from "../components/UI";
import { steps } from "../data/mockData";
const agents = [
  "Document Discovery Agent",
  "Product Fact Extraction Agent",
  "Regulatory Applicability Agent",
  "Decision Engine",
  "Evidence Assessment Agent",
  "Gap Analysis Agent",
  "Verification Agent",
  "Report Generation Agent",
  "Human Expert Review",
];
const outputs = [
  "Project files",
  "Document inventory",
  "Product facts",
  "Scope",
  "Decision paths",
  "Evidence links",
  "Gaps",
  "Verified findings",
  "Draft report",
  "Review comments",
];
export default function Agents() {
  return (
    <>
      <Title sub="Inspect each step in the simulated assessment workflow.">
        Agent Workflow
      </Title>
      <GraphViewer
        points={agents.map((a, i) => [
          a,
          [0, 0, 0, 1, 1, 1, 2, 2, 2][i],
          [0, 1, 2, 2, 3, 4, 4, 5, 6][i],
        ])}
        edges={agents.slice(1).map((_, i) => [i, i + 1])}
        detail={(i) => (
          <Details
            data={{
              Responsibilities: [
                ...steps.slice(0, 2),
                steps[3],
                ...steps.slice(5),
                "Review and approve draft",
              ][i],
              Inputs: outputs[i],
              Outputs: outputs[i + 1],
              Tools: [
                "MCP",
                "Docling",
                "Neo4j",
                "DMN",
                "pgvector",
                "Rules",
                "Z3",
                "Templates",
                "Review console",
              ][i],
            }}
          />
        )}
      />
    </>
  );
}
