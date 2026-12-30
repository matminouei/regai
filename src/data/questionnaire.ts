import { parties } from "./cra";
import type { Req } from "./mockData";

export const cra = { name: "Cyber Resilience Act", parties };
export type Party = (typeof parties)[number];
export type Duty = Party["duties"][number];
export const labels = {
  yes: "Yes",
  partial: "Partially",
  no: "No",
  na: "Not applicable",
};
export type Response = {
  answer?: keyof typeof labels;
  follow?: Record<string, string>;
  note?: string;
};
export type Responses = Record<string, Response>;

// These links indicate related topics, not proof of any individual control.
const links: Record<string, string[]> = {
  m1: ["REQ-003"],
  m2: ["REQ-005"],
  m4: ["REQ-004", "REQ-005"],
  m6: ["REQ-001", "REQ-004", "REQ-005"],
  i3: ["REQ-005"],
  s2: ["REQ-005"],
};
export function related(d: Duty, reqs: Req[]) {
  return reqs.filter((r) => links[d.id]?.includes(r.id));
}
export function review(party: Party, responses: Responses) {
  return party.duties.map((d) => {
    const response = responses[d.id] ?? {};
    const { answer, follow } = response;
    const questions = d.followUps.filter(
      (q) => answer && q.triggerOn.includes(answer),
    );
    const pending = questions.filter((q) => !follow?.[q.id]).length;
    const gap = answer === "no" || answer === "partial";
    return {
      d,
      response,
      questions,
      pending,
      gap,
      status: answer ? labels[answer] : "Unanswered",
    };
  });
}
export type Entry = ReturnType<typeof review>[number];
export function guidedLink(id: string) {
  return "/guided?duty=" + id;
}
export function exportReview(
  project: string,
  party: Party,
  entries: Entry[],
  format: "csv" | "txt",
) {
  const headers = [
    "Project",
    "Role",
    "Duty",
    "Reference",
    "Timing",
    "Question",
    "Declaration (unverified)",
    "Follow-ups",
    "Notes",
  ];
  const rows = entries.map(({ d, response, status, questions }) => [
    project,
    party.name,
    d.title,
    d.citation,
    d.timingLabel,
    d.question,
    status,
    questions
      .map((q) => q.prompt + " — " + (response.follow?.[q.id] || "Pending"))
      .join("\n"),
    response.note || "",
  ]);
  function quote(s: string) {
    const safe = /^\s*[=+@-]/.test(s) ? "'" + s : s;
    return '"' + safe.replaceAll('"', '""') + '"';
  }
  const csv = format === "csv";
  const content = csv
    ? [headers, ...rows].map((row) => row.map(quote).join(",")).join("\r\n")
    : rows
        .map((row) => row.map((v, i) => headers[i] + " — " + v).join("\n"))
        .join("\n\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([content], {
      type: csv ? "text/csv;charset=utf-8" : "text/plain;charset=utf-8",
    }),
  );
  a.download = "cra-" + party.id + "." + format;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
