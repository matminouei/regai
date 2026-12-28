import { tech, tools } from "../data/mockData";
import { Title, Table } from "../components/UI";
export default function Settings() {
  return (
    <>
      <Title sub="Planned architecture · No services connected">Settings</Title>
      <Table
        cols="Component|Planned technology"
        rows={tech.map((x, i) => [x, tools[i]])}
      />
    </>
  );
}
