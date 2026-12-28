import { type ReactNode as R, useEffect, useRef } from "react";
import { ChevronRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  decision,
  requirement,
  models,
  statuses,
  trace,
  type Req,
} from "../data/mockData";
export function Title({
  children,
  sub,
  action,
}: {
  children: R;
  sub?: string;
  action?: R;
}) {
  return (
    <div className="row justify-between mb-6">
      <div>
        <h1>{children}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {action}
    </div>
  );
}
export function Badge({ children }: { children: R }) {
  return (
    <span
      className={"badge b" + Math.max(0, statuses.indexOf(String(children)))}
    >
      {children}
    </span>
  );
}
export function Table({
  cols,
  rows,
  select,
}: {
  cols: string;
  rows: R[][];
  select?: (i: number) => void;
}) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {cols.split("|").map((c) => (
              <th key={c}>{c}</th>
            ))}
            {select && <th />}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              tabIndex={select ? 0 : undefined}
              onClick={() => select?.(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target === e.currentTarget)
                  select?.(i);
              }}
            >
              {row.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
              {select && (
                <td>
                  <ChevronRight />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p className="p-5">No matching records.</p>}
    </div>
  );
}
export function Tabs({
  names,
  value,
  set,
}: {
  names: string[];
  value: number;
  set: (n: number) => void;
}) {
  return (
    <div className="row tabs">
      {names.map((n, i) => (
        <button key={i} aria-pressed={i === value} onClick={() => set(i)}>
          {n}
        </button>
      ))}
    </div>
  );
}
export function Panel({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: R;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section>
        <button
          className="float-right plain"
          aria-label="Close"
          onClick={close}
        >
          <X />
        </button>
        <small>Simulated data</small>
        <h2>{title}</h2>
        {children}
      </section>
    </dialog>
  );
}
export function Details({ data }: { data: Record<string, R> }) {
  return (
    <dl>
      {Object.entries(data).map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Links({ items }: { items: Req[] }) {
  return (
    <>
      {items.map((r) => (
        <div key={r.id} className="mb-2">
          <Link to={requirement(r)}>
            {r.id} · {r.name}
          </Link>
        </div>
      ))}
    </>
  );
}
export function Path({ r }: { r: Req }) {
  return (
    <div className="row path">
      {trace(r).map((v, i) => (
        <span key={i}>
          {i === 1 ? (
            <Link to={requirement(r)}>{v}</Link>
          ) : i === 2 ? (
            <Link to={decision(r)}>{v}</Link>
          ) : (
            v
          )}
        </span>
      ))}
    </div>
  );
}
export function Results({ items }: { items: Req[] }) {
  return (
    <div className="row">
      {[
        ["Satisfied", items.filter((r) => !r.status).length],
        ["Open findings", items.filter((r) => r.gap).length],
        ["Not applicable", items.filter((r) => r.status === 4).length],
      ].map(([k, v]) => (
        <div className="flex-1" key={k}>
          <h2>{v}</h2>
          {k}
        </div>
      ))}
    </div>
  );
}
export function ModelLink({ r }: { r: Req }) {
  return (
    <Link onClick={(e) => e.stopPropagation()} to={decision(r)}>
      {models[r.model][0]}
    </Link>
  );
}
export function Progress({ value }: { value: number }) {
  return (
    <div className="track">
      <div style={{ width: value + "%" }} />
    </div>
  );
}
