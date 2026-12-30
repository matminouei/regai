import PartySelect from "../components/PartySelect";
import { useProject } from "../data/projects";
import { Link } from "react-router-dom";
import { Title, Results, Details } from "../components/UI";
export default function Projects() {
  const { project, purpose, frameworks, docs, facts, reqs } = useProject();
  return (
    <>
      <Title>Project Overview</Title>
      <section>
        <h2>{project}</h2>
        <p>{purpose}</p>
        <div className="row my-4">
          <Link to="/documents">Documents →</Link>
          <Link to="/product-model">Product Model →</Link>
          <Link to="/examiner">Autonomous Examiner →</Link>
        </div>
        <PartySelect />
        <Link to="/guided">Full CRA self-assessment →</Link>
        <h3>Latest assessment</h3>
        <Results items={reqs} />
      </section>
      <div className="grid gap-5 md:grid-cols-2">
        <section>
          <h2>Product characteristics</h2>
          <Details data={Object.fromEntries(facts.slice(0, 7))} />
          Remote updates supported
        </section>
        <section>
          <h2>Frameworks under consideration</h2>
          {frameworks.map(([r]) => (
            <p key={r}>{r}</p>
          ))}
          <h3>Project documents</h3>
          {docs.map((d) => (
            <p key={d}>{d}</p>
          ))}
        </section>
      </div>
    </>
  );
}
