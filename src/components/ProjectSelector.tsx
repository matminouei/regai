import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown, Plus, Settings2, Pencil } from "lucide-react";
import {
  useProject,
  templates,
  type Project,
  type Profile,
} from "../data/projects";
import { Panel } from "./UI";
export default function ProjectSelector({
  closeMenu,
}: {
  closeMenu: () => void;
}) {
  const { projects, item, select, save } = useProject();
  const [open, show] = useState(false),
    [manage, list] = useState(false),
    [draft, edit] = useState<Project>();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) show(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  function create() {
    show(false);
    edit({ ...templates[0], name: "", id: "" });
  }
  function choose(id: string) {
    select(id);
    list(false);
    show(false);
    closeMenu();
  }
  const duplicate =
    draft &&
    projects.some(
      (p) =>
        p.id !== draft.id &&
        p.name.toLowerCase() === draft.name.trim().toLowerCase(),
    );
  return (
    <div
      className="picker"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") show(false);
      }}
    >
      <small>Active project</small>
      <button
        className="secondary trigger"
        aria-label={"Active project: " + item.name}
        aria-expanded={open}
        onClick={() => show(!open)}
      >
        {item.name}
        <ChevronDown />
      </button>
      {open && (
        <div className="choices card">
          {projects.map((p) => (
            <button
              key={p.id}
              aria-pressed={p.id === item.id}
              onClick={() => choose(p.id)}
            >
              {p.name}
              {p.id === item.id && <Check />}
            </button>
          ))}
          <hr />
          <button onClick={create}>
            <Plus />
            Create New Project
          </button>
          <button
            onClick={() => {
              show(false);
              list(true);
            }}
          >
            <Settings2 />
            Manage Projects
          </button>
        </div>
      )}
      {draft ? (
        <Panel
          title={draft.id ? "Edit project" : "Create New Project"}
          close={() => edit(undefined)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (duplicate || !draft.name.trim() || !draft.purpose.trim())
                return;
              save({
                ...draft,
                id: draft.id || "project-" + Date.now(),
                name: draft.name.trim(),
                purpose: draft.purpose.trim(),
              });
              edit(undefined);
              list(false);
              closeMenu();
            }}
          >
            <label>
              Project name
              <input
                className="block w-full"
                required
                maxLength={70}
                value={draft.name}
                onChange={(e) => edit({ ...draft, name: e.target.value })}
              />
            </label>
            {duplicate && <p role="alert">Choose a unique project name.</p>}
            <label>
              Demo profile
              <select
                value={draft.profile}
                onChange={(e) => {
                  const profile = e.target.value as Profile;
                  const template = templates.find(
                    (t) => t.profile === profile,
                  )!;
                  edit({
                    ...draft,
                    profile,
                    purpose: templates.some((t) => t.purpose === draft.purpose)
                      ? template.purpose
                      : draft.purpose,
                  });
                }}
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.profile}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Product description
              <textarea
                className="block w-full border rounded p-3"
                required
                rows={4}
                maxLength={280}
                value={draft.purpose}
                onChange={(e) => edit({ ...draft, purpose: e.target.value })}
              />
            </label>
            <p className="mb-4">
              The profile supplies simulated documents, facts and assessment
              results. Projects are saved in this browser.
            </p>
            <button
              disabled={
                duplicate || !draft.name.trim() || !draft.purpose.trim()
              }
            >
              {draft.id ? "Save and select" : "Create project"}
            </button>
          </form>
        </Panel>
      ) : (
        manage && (
          <Panel title="Manage Projects" close={() => list(false)}>
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between border-b py-3"
              >
                <button
                  className="plain text-left"
                  onClick={() => choose(p.id)}
                >
                  {p.name}
                  {p.id === item.id && <Check />}
                </button>
                <button
                  className="plain"
                  aria-label={"Edit " + p.name}
                  onClick={() => edit(p)}
                >
                  <Pencil />
                </button>
              </div>
            ))}
            <button className="mt-4" onClick={create}>
              <Plus />
              Create New Project
            </button>
          </Panel>
        )
      )}
    </div>
  );
}
