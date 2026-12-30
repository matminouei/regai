import { Link, useSearchParams } from "react-router-dom";
import { useProject } from "../data/projects";
import {
  cra,
  labels,
  related,
  exportReview,
  type Response,
} from "../data/questionnaire";
import PartySelect from "../components/PartySelect";
import { Title, Progress, Links } from "../components/UI";

export default function Guided() {
  const { item, project, party, entries, save, findings, reqs } = useProject();
  const [params, set] = useSearchParams();
  const targets =
    params.get("project") === item.id
      ? params.get("gaps")?.split(",")
      : undefined;
  const gaps = findings.filter((r) => !targets || targets.includes(r.id));
  const filters = {
    all: entries,
    gaps: entries.filter(({ d }) => related(d, gaps).length),
    review: entries.filter((e) => e.gap || e.pending),
    unanswered: entries.filter((e) => !e.response.answer),
  };
  const mode = params.has("gaps")
    ? "gaps"
    : params.has("review")
      ? "review"
      : params.has("unanswered")
        ? "unanswered"
        : "all";
  const list = filters[mode];
  const current = list.find((e) => e.d.id === params.get("duty")) ?? list[0];
  const answered = entries.length - filters.unanswered.length;
  function go(id: string) {
    const next = new URLSearchParams(params);
    next.set("duty", id);
    set(next, { replace: true });
    document.getElementById("question")?.scrollIntoView({ block: "start" });
  }
  function update(value: Response) {
    const responses = { ...item.responses, [current.d.id]: value };
    save({ ...item, responses });
    // Keep a newly answered duty open for follow-ups, even if it leaves a filtered queue.
    if (
      (mode === "unanswered" && value.answer) ||
      (mode === "review" && !["partial", "no"].includes(value.answer ?? ""))
    )
      set({ duty: current.d.id }, { replace: true });
  }
  function reset() {
    if (
      !window.confirm(
        "Clear all answers and notes for " +
          party.name +
          " in " +
          project +
          "?",
      )
    )
      return;
    const responses = { ...item.responses };
    for (const { d } of entries) delete responses[d.id];
    save({ ...item, responses });
    set({});
  }
  const { d, response, questions } = current ?? {};
  const index = list.indexOf(current);
  return (
    <>
      <Title
        sub={project + " · " + cra.name}
        action={
          <div className="row">
            {(["csv", "txt"] as const).map((f) => (
              <button
                key={f}
                className="secondary"
                onClick={() => exportReview(project, party, entries, f)}
              >
                Export {f.toUpperCase()}
              </button>
            ))}
          </div>
        }
      >
        Guided Self-Assessment
      </Title>
      <section>
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <PartySelect onChange={() => set({})} />
          <div aria-live="polite">
            <b>
              {answered} of {entries.length} duties answered
            </b>
            <Progress value={(answered / entries.length) * 100} />
            <p>
              {entries.filter((e) => e.gap).length} declared gaps ·{" "}
              {entries.reduce((n, e) => n + e.pending, 0)} pending follow-ups
            </p>
          </div>
        </div>
        <details className="scope">
          <summary>{party.scopeTitle}</summary>
          <p>{party.scopeText}</p>
          <p>{party.scopeExemptions}</p>
        </details>
        <details className="scope">
          <summary>CRA statutory timeline</summary>
          <p>10 Dec 2024 · Entry into force</p>
          <p>11 Jun 2026 · Conformity assessment body notifications</p>
          <p>11 Sep 2026 · Article 14 reporting</p>
          <p>11 Dec 2027 · Full application and steward reporting</p>
          <p>11 Jun 2028 · Pre-CRA certificate sunset</p>
        </details>
        <p>
          Answers are saved for this project and role in this browser.
          Declarations do not verify evidence.
        </p>
      </section>
      <div className="row tabs">
        <button aria-pressed={mode === "all"} onClick={() => set({})}>
          Full assessment
        </button>
        <button
          aria-pressed={mode === "gaps"}
          onClick={() =>
            set({ gaps: gaps.map((r) => r.id).join(","), project: item.id })
          }
        >
          Examiner gaps ({filters.gaps.length})
        </button>
        <button
          aria-pressed={mode === "review"}
          onClick={() => set({ review: "1" })}
        >
          Needs review ({filters.review.length})
        </button>
        <button
          aria-pressed={mode === "unanswered"}
          onClick={() => set({ unanswered: "1" })}
        >
          Unanswered ({filters.unanswered.length})
        </button>
      </div>
      {mode === "gaps" && (
        <p className="mb-4">
          Showing duties related to unresolved examiner findings for this role.
          Evidence remains open for review.
        </p>
      )}
      {!current ? (
        <section>
          No matching duties.{" "}
          <button className="plain" onClick={() => set({})}>
            Show full assessment
          </button>
        </section>
      ) : (
        <div className="grid lg:grid-cols-[minmax(230px,30%)_1fr] gap-5 items-start">
          <div className="card p-2 hidden lg:block">
            {list.map((e) => (
              <button
                key={e.d.id}
                className="duty"
                aria-pressed={e === current}
                onClick={() => go(e.d.id)}
              >
                <small>
                  {e.d.id.toUpperCase()} · {e.status}
                  {e.pending ? " · Follow-up" : ""}
                </small>
                {e.d.title}
              </button>
            ))}
          </div>
          <section id="question" className="min-w-0 scroll-mt-4">
            <label className="lg:hidden">
              Duty
              <select value={d.id} onChange={(e) => go(e.target.value)}>
                {list.map((e) => (
                  <option key={e.d.id} value={e.d.id}>
                    {e.d.title} · {e.status}
                  </option>
                ))}
              </select>
            </label>
            <small>
              {d.id.toUpperCase()} · {d.timingLabel}
            </small>
            <h2 className="mt-2">{d.title}</h2>
            <p>{d.citation}</p>
            {related(d, reqs).length > 0 && (
              <div className="my-3">
                <Links items={related(d, reqs)} />
              </div>
            )}
            {mode === "gaps" &&
              related(d, gaps).map((r) => (
                <p className="bg-amber-50 p-2" key={r.id}>
                  Missing evidence · {r.gap}
                </p>
              ))}
            <fieldset className="mt-6">
              <legend className="font-semibold text-lg">{d.question}</legend>
              <p>{d.hint}</p>
              <div className="row tabs">
                {(Object.keys(labels) as Array<keyof typeof labels>)
                  .filter((a) => a !== "na" || d.allowNa)
                  .map((a) => (
                    <button
                      key={a}
                      aria-pressed={response.answer === a}
                      onClick={() =>
                        update({
                          ...response,
                          answer: a,
                          follow: Object.fromEntries(
                            d.followUps
                              .filter((q) => q.triggerOn.includes(a))
                              .map((q) => [
                                q.id,
                                response.follow?.[q.id] ?? "",
                              ]),
                          ),
                        })
                      }
                    >
                      {labels[a]}
                    </button>
                  ))}
                {response.answer && (
                  <button
                    className="plain"
                    onClick={() => update({ note: response.note })}
                  >
                    Clear answer
                  </button>
                )}
              </div>
            </fieldset>
            {questions.map((q) => (
              <div key={q.id} className={q.alert ? "follow alert" : "follow"}>
                <small>{q.kicker}</small>
                <label>
                  {q.prompt}
                  <select
                    value={response.follow?.[q.id] ?? ""}
                    onChange={(e) =>
                      update({
                        ...response,
                        follow: { ...response.follow, [q.id]: e.target.value },
                      })
                    }
                  >
                    <option value="">Select a response</option>
                    {q.choices.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <p>{q.guidance}</p>
              </div>
            ))}
            <label>
              Notes and evidence references
              <textarea
                rows={3}
                value={response.note ?? ""}
                onChange={(e) => update({ ...response, note: e.target.value })}
              />
            </label>
            <div className="row justify-between">
              <button
                className="secondary"
                disabled={!index}
                onClick={() => go(list[index - 1].d.id)}
              >
                Previous
              </button>
              {index + 1} / {list.length}
              {index + 1 < list.length ? (
                <button onClick={() => go(list[index + 1].d.id)}>
                  Next duty →
                </button>
              ) : (
                <Link className="btn" to="/findings">
                  Review findings →
                </Link>
              )}
            </div>
          </section>
        </div>
      )}
      <div className="row mt-4">
        <Link to="/assessment">Compliance Matrix →</Link>
        <Link to="/findings">Evidence & Findings →</Link>
        <button className="plain ml-auto" onClick={reset}>
          Reset role answers
        </button>
      </div>
    </>
  );
}
