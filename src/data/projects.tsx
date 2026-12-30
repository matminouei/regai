import { cra, review, type Responses } from "./questionnaire";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  project,
  purpose,
  reqs as catalog,
  docs as types,
  facts as defaults,
  regs,
  type Req,
} from "./mockData";

export const profiles = {
  X200: {
    name: project,
    purpose,
    type: "Industrial IoT",
    ai: "Predictive maintenance",
    data: "Unknown",
    safety: false,
    os: "Embedded Linux",
    radio: "Wi-Fi 6",
    scope: [0, 1, 2, 3, 4, 5],
  },
  M100: {
    name: "Smart Medical Monitor M100",
    purpose: "Patient monitoring with AI-assisted alerts for European clinics.",
    type: "Medical device",
    ai: "Patient alerts",
    data: "Yes",
    safety: true,
    os: "Embedded Linux",
    radio: "Wi-Fi 5",
    scope: [0, 1, 2, 4],
  },
  R300: {
    name: "Autonomous Mobile Robot R300",
    purpose:
      "Autonomous transport and obstacle avoidance in European warehouses.",
    type: "Mobile robot",
    ai: "Navigation",
    data: "No",
    safety: true,
    os: "Real-time Linux",
    radio: "Wi-Fi 6E",
    scope: [0, 1, 3, 4, 5],
  },
  S400: {
    name: "Connected Smart Lock S400",
    purpose: "Remote access control and entry logging for European households.",
    type: "Smart lock",
    ai: "None",
    data: "Yes",
    safety: false,
    os: "FreeRTOS",
    radio: "Bluetooth LE",
    scope: [0, 2, 4],
  },
};
export type Profile = keyof typeof profiles;
export type Project = {
  id: string;
  name: string;
  purpose: string;
  profile: Profile;
  partyId?: string;
  responses?: Responses;
};
export const templates = Object.entries(profiles).map(([id, p]) => ({
  id,
  name: p.name,
  purpose: p.purpose,
  profile: id as Profile,
}));
function workspace(item: Project) {
  const party =
    cra.parties.find((p) => p.id === item.partyId) ?? cra.parties[0];
  const entries = review(party, item.responses ?? {});
  const profile = profiles[item.profile];
  const { ai, data, safety, os, radio, scope } = profile;
  const values: Record<string, string> = {
    "Embedded AI": ai,
    "Personal data processing":
      data === "Unknown" ? "Unknown • review needed" : data,
    "Safety control": safety ? "Yes" : "No",
    "Operating system": os,
    Wireless: radio,
    Processor: item.profile === "S400" ? "Cortex-M" : "ARM64",
  };
  const facts = defaults.map(
    ([key, v, d, p]) => [key, values[key] ?? v, d, p] as const,
  );
  const docs = types.map((type) => item.name + " · " + type);
  const reqs: Req[] = catalog
    .filter((r) => scope.includes(r.reg))
    .map((r) => {
      const [key, value] = facts[r.fact];
      const result = { ...r, observed: key + ": " + value };
      if (safety && r.status === 4)
        return {
          ...result,
          scope: "Yes",
          status: 3,
          ev: 6,
          proof: "Safety scope review",
          gap: r.name + " verification",
          action: "Attach a witnessed functional safety test for this control.",
        };
      if (data === "Yes" && r.status === 5)
        return {
          ...result,
          scope: "Yes",
          status: 3,
          gap: "Documented retention period",
        };
      return result;
    });
  const findings = reqs.filter((r) => r.gap);
  const coverage = Math.round(
    (100 * reqs.filter((r) => ![2, 3, 5].includes(r.status)).length) /
      reqs.length,
  );
  return {
    party,
    entries,
    project: item.name,
    purpose: item.purpose,
    profile,
    facts,
    docs,
    reqs,
    findings,
    coverage,
    frameworks: scope.map((i) => regs[i]),
  };
}
type State = { projects: Project[]; active: string };
const storageKey = "regai.projects.v1";
function initial(): State {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (
      Array.isArray(saved?.projects) &&
      saved.projects.every(
        (p: Project) =>
          typeof p.id === "string" &&
          typeof p.name === "string" &&
          typeof p.purpose === "string" &&
          Object.hasOwn(profiles, p.profile),
      ) &&
      saved.projects.some((p: Project) => p.id === saved.active)
    )
      return saved;
  } catch {}
  return { projects: templates, active: templates[0].id };
}
type Context = State &
  ReturnType<typeof workspace> & {
    item: Project;
    select: (id: string) => void;
    save: (item: Project) => void;
  };
const ProjectContext = createContext<Context | null>(null);
export function useProject() {
  return useContext(ProjectContext)!;
}
export function ProjectProvider({ children }: { children: ReactNode }) {
  const [state, set] = useState(initial);
  const [temporary, warn] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      warn(true);
    }
  }, [state]);
  const item = state.projects.find((p) => p.id === state.active)!;
  function select(active: string) {
    set({ ...state, active });
  }
  function save(p: Project) {
    const projects = state.projects.some((x) => x.id === p.id)
      ? state.projects.map((x) => (x.id === p.id ? p : x))
      : [...state.projects, p];
    set({ projects, active: p.id });
  }
  return (
    <ProjectContext.Provider
      value={{ ...state, ...workspace(item), item, select, save }}
    >
      {temporary && (
        <div role="alert">
          Browser storage unavailable. Changes last only until reload.
        </div>
      )}
      {children}
    </ProjectContext.Provider>
  );
}
