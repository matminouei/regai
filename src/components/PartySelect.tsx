import { useProject } from "../data/projects";
import { cra, review } from "../data/questionnaire";
export default function PartySelect({ onChange }: { onChange?: () => void }) {
  const { item, save, party } = useProject();
  return (
    <label>
      Accountable party
      <select
        value={party.id}
        onChange={(e) => {
          save({ ...item, partyId: e.target.value });
          onChange?.();
        }}
      >
        {cra.parties.map((p) => {
          const entries = review(p, item.responses ?? {});
          return (
            <option key={p.id} value={p.id}>
              {p.name} · {entries.filter((e) => e.response.answer).length}/
              {entries.length} answered · {entries.filter((e) => e.gap).length}{" "}
              gaps
            </option>
          );
        })}
      </select>
    </label>
  );
}
