import { useProject } from "../data/projects";
import { useState } from "react";
import { Title, Table, Badge } from "../components/UI";
const fields = [
  "Product type",
  "Target market",
  "Connectivity",
  "AI functionality",
  "Personal data processing",
  "Safety relevance",
  "Economic operator",
];
const options = [
  [
    "Industrial IoT",
    "Mechanical",
    "Medical device",
    "Mobile robot",
    "Smart lock",
  ],
  ["EU", "US"],
  ["Wireless", "Wired", "None"],
  ["Yes", "No"],
  ["Unknown", "Yes", "No"],
  ["No", "Yes"],
  ["Manufacturer", "Importer"],
];
function evaluate([type, market, net, ai, data, safety, role]: string[]) {
  if (market !== "EU") return "Outside EU scope";
  return [
    role,
    type !== "Mechanical" && net !== "None" && "CRA",
    net === "Wireless" && "RED",
    ai === "Yes" && "AI Act",
    data === "Unknown" ? "Privacy review" : data === "Yes" && "GDPR",
    safety === "Yes" && "Machinery",
  ]
    .filter(Boolean)
    .join(" · ");
}
const samples = [
  ["Industrial IoT baseline", "0000000", "CRA · RED · AI Act · Privacy review"],
  ["Wired", "0010000", "CRA · AI Act · Privacy review"],
  ["Offline", "0021200", ""],
  ["US export", "0100000", "Outside EU scope"],
  ["Telemetry", "0000100", "CRA · RED · AI Act · GDPR"],
  ["Safety", "0021210", "Machinery"],
  ["Importer", "0011201", "CRA"],
  ["No AI", "0001200", "CRA · RED"],
  ["Mechanical", "1021211", "Machinery"],
  ["Private AI", "0020200", "AI Act"],
];
export default function Scenarios() {
  const { profile, project } = useProject();
  const [values, set] = useState([
      profile.type,
      "EU",
      "Wireless",
      profile.ai === "None" ? "No" : "Yes",
      profile.data,
      profile.safety ? "Yes" : "No",
      "Manufacturer",
    ]),
    [result, show] = useState(""),
    [more, add] = useState(false);
  return (
    <>
      <Title sub={project}>Scenario Testing</Title>
      <section>
        <div className="grid gap-x-5 md:grid-cols-3">
          {fields.map((f, i) => (
            <label key={f}>
              {f}
              <select
                value={values[i]}
                onChange={(e) => {
                  set(values.map((x, j) => (i === j ? e.target.value : x)));
                  show("");
                }}
              >
                {options[i].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <button onClick={() => show(evaluate(values))}>Run Scenario</button>
        {result && <h3>{result}</h3>}
      </section>
      <div className="row justify-between mb-4">
        <h2>Test scenarios</h2>
        <button disabled={more} onClick={() => add(true)}>
          Generate Scenarios
        </button>
      </div>
      <Table
        cols="Load scenario|Expected scope|Test result"
        rows={samples.slice(0, more ? 10 : 8).map(([name, code, expected]) => {
          const v = [...code].map((n, i) => options[i][+n]);
          const scope =
            v[1] === "EU"
              ? [v[6], expected].filter(Boolean).join(" · ")
              : expected;
          return [
            <button
              className="plain"
              onClick={() => {
                set(v);
                show("");
              }}
            >
              {name}
            </button>,
            scope,
            <Badge>{evaluate(v) === scope ? "Passed" : "Failed"}</Badge>,
          ];
        })}
      />
    </>
  );
}
