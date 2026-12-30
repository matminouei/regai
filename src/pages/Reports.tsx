import { useProject } from "../data/projects";
import { Printer } from "lucide-react";
import { Title, Results, Links, Path } from "../components/UI";
export default function Reports() {
  const { entries, party, project, purpose, frameworks, reqs, findings } =
    useProject();
  return (
    <>
      <Title
        action={
          <button onClick={() => window.print()}>
            <Printer />
            Print Report
          </button>
        }
      >
        Reports
      </Title>
      <section>
        <small>Draft · Simulated full project assessment</small>
        <h2>{project}</h2>
        <h3>Executive summary</h3>
        <p>
          {findings.length} of {reqs.length} controls need follow-up.{" "}
          {reqs.filter((r) => r.status === 4).length} are outside the modeled
          scope.
        </p>
        <h3>Product description</h3>
        {purpose}
        <h3>Regulatory scope</h3>
        {frameworks.map((x) => x[0]).join(" · ")}
        <h3>Assessment methodology</h3>Map facts from eight documents to
        applicability rules, compare supporting records to evidence criteria and
        flag unresolved controls.
        <h3>Compliance results</h3>
        <Results items={reqs} />
        <h3>Evidence gaps and recommended engineering actions</h3>
        {findings.map((r) => (
          <p key={r.id}>
            <b>
              {r.id} · {r.gap}
            </b>{" "}
            — {r.action}
          </p>
        ))}
        {entries.some((e) => e.response.answer) && (
          <>
            <h3>CRA self-assessment · {party.name}</h3>
            <p>
              Unverified declarations are excluded from the examiner totals.
            </p>
            {entries
              .filter((e) => e.response.answer)
              .map(({ d, status, pending, response }) => (
                <p key={d.id}>
                  <b>{d.title}</b> — {status} · {pending} pending follow-ups.{" "}
                  {response.note}
                </p>
              ))}
          </>
        )}
        <h3>Decision traceability</h3>
        <Path r={reqs[0]} />
        <h3>Applicable requirements</h3>
        <Links items={reqs.filter((r) => r.scope === "Yes")} />
        <h3>Limitations and human review</h3>This simulated baseline uses
        fictional interpretations.{" "}
        {reqs.some((r) => r.status === 5) &&
          "Privacy scope remains undetermined for REQ-011."}{" "}
        An expert must validate scope and resolve each gap before sign-off.
      </section>
    </>
  );
}
