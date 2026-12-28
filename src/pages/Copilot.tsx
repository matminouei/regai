import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Send } from "lucide-react";
import { Title, Links, ModelLink } from "../components/UI";
import { useProject } from "../data/projects";
import { finding } from "../data/mockData";
export default function Copilot() {
  const { project, frameworks, reqs, findings, profile } = useProject();
  const prompts = [
    [
      "Which regulations potentially apply to this product?",
      project +
        " screening covers " +
        frameworks.map((r) => r[0]).join(", ") +
        ". Confirm scope with an expert.",
      1,
    ],
    [
      "Why is this requirement applicable?",
      "Remote updates expose this product to substituted firmware, so the model calls for authenticated updates.",
      0,
    ],
    [
      "What evidence is missing?",
      "Missing records for " +
        project +
        " — " +
        findings.map((r) => r.gap).join(", ") +
        ".",
      reqs.indexOf(findings[findings.length - 1]),
    ],
    [
      "What happens if we remove wireless connectivity?",
      "The radio branch drops out. Ethernet still triggers the connected product checks.",
      reqs.findIndex((r) => r.reg === 4),
    ],
    [
      "Explain the secure software update finding.",
      "Design notes specify signature checks. A test must show the updater rejects a modified image.",
      0,
    ],
    [
      "Which regulatory decisions require human review?",
      profile.ai === "None"
        ? "Review diagnostic retention and radio test evidence."
        : "Review AI oversight and validate the safety classification.",
      reqs.findIndex(
        (r) => r.id === (profile.ai === "None" ? "REQ-011" : "REQ-008"),
      ),
    ],
  ] as const;

  const [messages, set] = useState<[string, number][]>([]),
    [q, input] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (messages.length) end.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);
  function send(text: string, i: number) {
    if (text.trim()) {
      set([...messages, [text, i]]);
      input("");
    }
  }
  return (
    <>
      <Title sub={project + " · Simulated answers"}>Compliance Copilot</Title>
      <section>
        <div className="row">
          {prompts.map(([x], i) => (
            <button className="secondary" key={x} onClick={() => send(x, i)}>
              {x}
            </button>
          ))}
        </div>
        {messages.map(([x, i], j) => {
          const a = prompts[i],
            r = a && reqs[a[2]];
          return (
            <div key={j}>
              <h3>{x}</h3>
              {r ? (
                <>
                  <p>{a[1]}</p>
                  <Links items={[r]} />
                  <div className="row">
                    <ModelLink r={r} />
                    <Link to={r.gap ? finding(r) : "/findings?evidence=all"}>
                      Evidence & findings →
                    </Link>
                  </div>
                </>
              ) : (
                <p>
                  This demo supports the six questions above. Choose one to
                  explore related records.
                </p>
              )}
            </div>
          );
        })}
        <form
          className="row mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            send(
              q,
              [
                /regulation/i,
                /applicab/i,
                /missing|evidence/i,
                /wireless/i,
                /update|secure/i,
                /review/i,
              ].findIndex((x) => x.test(q)),
            );
          }}
        >
          <input
            className="flex-1"
            placeholder="Ask Copilot…"
            value={q}
            onChange={(e) => input(e.target.value)}
          />
          <button aria-label="Send">
            <Send />
          </button>
        </form>
        <div ref={end} />
      </section>
    </>
  );
}
