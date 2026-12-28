import { useState, type ReactNode } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MarkerType,
  Position,
} from "@xyflow/react";
import { Details } from "./UI";
export type Point = [label: string, column: number, row: number];
export default function GraphViewer({
  points,
  edges,
  detail,
  path = [],
  horizontal = false,
}: {
  points: Point[];
  edges: [number, number, string?][];
  detail?: (i: number) => ReactNode;
  path?: number[];
  horizontal?: boolean;
}) {
  const [selected, set] = useState(0);
  return (
    <div className={detail ? "grid gap-4 xl:grid-cols-[1fr_290px]" : ""}>
      <div className="graph">
        <ReactFlow
          fitView
          fitViewOptions={{ padding: 0.13, maxZoom: 1.15 }}
          minZoom={0.2}
          nodesDraggable={false}
          nodesConnectable={false}
          onNodeClick={(_, n) => set(Number(n.id))}
          nodes={points.map(([label, x, y], i) => ({
            id: String(i),
            position: { x: x * 215, y: y * 117 },
            data: { label },
            sourcePosition: horizontal ? Position.Right : Position.Bottom,
            targetPosition: horizontal ? Position.Left : Position.Top,
            style: {
              width: 170,
              fontSize: 13,
              fontWeight: 550,
              borderRadius: 9,
              padding: 13,
              borderColor: "#becdd5",
              ...(path.includes(i) || (detail && selected === i)
                ? {
                    background: "#087d70",
                    color: "white",
                    borderColor: "#087d70",
                  }
                : {}),
            },
          }))}
          edges={edges.map(([a, b, label], i) => {
            const active = path.includes(a) && path[path.indexOf(a) + 1] === b,
              color = active ? "#098a79" : "#98acbb";
            return {
              id: String(i),
              source: String(a),
              target: String(b),
              type: "smoothstep",
              zIndex: active ? 1 : 0,
              label,
              style: { stroke: color, strokeWidth: active ? 3 : 1.5 },
              markerEnd: { type: MarkerType.ArrowClosed, color },
            };
          })}
        >
          <Controls showInteractive={false} />
          <Background />
        </ReactFlow>
      </div>
      {detail && (
        <section>
          <small>Selected node</small>
          <h2>{points[selected][0]}</h2>
          {detail(selected)}
          <Details
            data={{
              Connections: edges
                .filter(([a, b]) => a === selected || b === selected)
                .map(([a, b]) => points[a === selected ? b : a][0])
                .join(" · "),
            }}
          />
        </section>
      )}
    </div>
  );
}
