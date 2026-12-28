import { useProject } from "../data/projects";
import { useState } from "react";
import { coverage, issues, models } from "../data/mockData";
import { Title, Table, Progress } from "../components/UI";
export default function Coverage() {
  const { project, coverage: projectCoverage } = useProject();
  const [run, set] = useState(0);
  return (
    <>
      <Title
        sub={
          project + " · " + projectCoverage + "% project requirement coverage"
        }
        action={<button onClick={() => set(run + 1)}>Run Verification</button>}
      >
        Coverage & Verification
      </Title>
      <h2 className="mb-3">Shared knowledge base</h2>
      <section className="grid gap-5 md:grid-cols-2">
        {coverage.map((x, i) => {
          const v = [91, 85, 80, 65, 90, 75, 60][i];
          return (
            <div key={x}>
              {x} coverage <b className="float-right">{v}%</b>
              <Progress value={v} />
            </div>
          );
        })}
      </section>
      {run > 0 && (
        <section>
          Verification #{run} complete · 5 issues detected across 5 models.
          Expert review required.
        </section>
      )}
      <Table
        cols="Verification finding|Decision model"
        rows={issues.map((x, i) => [x, models[i][0]])}
      />
    </>
  );
}
