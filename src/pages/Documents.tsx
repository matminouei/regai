import { useProject } from "../data/projects";
import { useState } from "react";
import { Title, Table, Badge, Panel, Details } from "../components/UI";
import { docs } from "../data/mockData";
export default function Documents() {
  const { project, purpose, profile, facts, item } = useProject();
  const extracted = (i: number) => facts.filter((f) => f[2] === i);
  const [i, set] = useState(-1),
    [added, add] = useState(false);
  return (
    <>
      <Title
        action={
          <button disabled={added} onClick={() => add(true)}>
            Upload document
          </button>
        }
      >
        Documents
      </Title>
      {added && (
        <section>
          Sample appendix.pdf uploaded to the simulated processing queue.
        </section>
      )}
      <Table
        cols="Filename|Document type|Revision|Processing status|Extracted facts"
        rows={docs.map((d, j) => [
          (item.id === item.profile ? item.id : project.replaceAll(" ", "_")) +
            "_" +
            d.replaceAll(" ", "_") +
            ".pdf",
          d,
          "1." + j,
          <Badge>Processed</Badge>,
          extracted(j).length,
        ])}
        select={set}
      />
      {i >= 0 && (
        <Panel title={docs[i]} close={() => set(-1)}>
          <h3>Sample text</h3>
          <p>
            {
              [
                purpose,
                project + " connects via Ethernet and " + profile.radio + ".",
                profile.os + " sends diagnostics to the hosted service.",
                "Safety control — " +
                  facts[8][1] +
                  ". Personal data processing — " +
                  facts[7][1] +
                  ".",
                "Attackers may supply modified images over the network.",
                "The manifest tracks build dependencies by version.",
                "The updater checks signed images before installation.",
                "The TLS handshake passed the integration suite.",
              ][i]
            }
          </p>
          <h3>Extracted facts</h3>
          <Details data={Object.fromEntries(extracted(i))} />
        </Panel>
      )}
    </>
  );
}
