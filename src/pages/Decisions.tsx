import { useProject } from "../data/projects";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import GraphViewer from "../components/GraphViewer";
import { Title, Table, Tabs } from "../components/UI";
import { models } from "../data/mockData";
export default function Decisions() {
  const { profile } = useProject();
  const [params, setParams] = useSearchParams(),
    id = Number(params.get("model")) || 0,
    m = models[id] || models[0];
  function defaults(model: number) {
    return model === 3
      ? [
          profile.ai === "None" ? "No" : "Yes",
          profile.safety ? "Yes" : "No",
          "Unknown",
        ]
      : ["Yes", "Yes", "Yes"];
  }
  const [tab, set] = useState(0),
    [values, input] = useState(defaults(id)),
    [path, mark] = useState<number[]>([]);
  const questions = m.slice(1, 4),
    labels = [
      ...questions.map((x) => x + "?"),
      m[4],
      ...questions.flatMap(() => [m[5], "Undetermined"]),
    ];
  function run() {
    const stop = values.findIndex((x) => x !== "Yes");
    mark(
      stop < 0
        ? [0, 1, 2, 3]
        : [
            ...[0, 1, 2].slice(0, stop + 1),
            4 + 2 * stop + Number(values[stop] === "Unknown"),
          ],
    );
  }
  return (
    <>
      <Title>Decision Explorer</Title>
      <select
        aria-label="Decision model"
        value={id}
        onChange={(e) => {
          setParams({ model: e.target.value });
          mark([]);
          input(defaults(+e.target.value));
        }}
      >
        {models.map(([n], i) => (
          <option value={i} key={i}>
            {n}
          </option>
        ))}
      </select>
      <Tabs
        names={["Decision graph", "Decision table", "Simulation"]}
        value={tab}
        set={set}
      />
      {tab === 1 ? (
        <Table
          cols="Condition|Yes|No|Unknown"
          rows={questions.map((q, i) => [
            q,
            questions[i + 1] || m[4],
            m[5],
            "Undetermined",
          ])}
        />
      ) : (
        <div className={tab === 2 ? "grid gap-5 lg:grid-cols-[270px_1fr]" : ""}>
          {tab === 2 && (
            <section>
              {questions.map((q, i) => (
                <label key={q}>
                  {q}?
                  <select
                    value={values[i]}
                    onChange={(e) => {
                      input(
                        values.map((v, j) => (i === j ? e.target.value : v)),
                      );
                      mark([]);
                    }}
                  >
                    {["Yes", "No", "Unknown"].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              ))}
              <button onClick={run}>Run simulation</button>
              {path.length > 0 && (
                <h3 role="status">{labels[path[path.length - 1]]}</h3>
              )}
            </section>
          )}
          <GraphViewer
            key={id + "-" + tab}
            path={path}
            points={labels.map((l, i) => [
              l,
              i < 4 ? 1 : (i % 2) * 2,
              i < 4 ? i : 1 + Math.floor((i - 4) / 2),
            ])}
            edges={questions.flatMap((_, i): [number, number, string][] => [
              [i, i + 1, "Yes"],
              [i, 4 + 2 * i, "No"],
              [i, 5 + 2 * i, "Unknown"],
            ])}
          />
        </div>
      )}
    </>
  );
}
