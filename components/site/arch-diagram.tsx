"use client";

import { useState } from "react";

type Node = { id: string; x: number; y: number; w: number; step: string; label: string; sub: string; title: string; body: string };

const FLOWS = [
  "M190 200 H230",
  "M410 200 H450",
  "M630 200 C665 200 665 100 700 100",
  "M630 200 C665 200 665 300 700 300",
  "M880 100 C920 100 920 200 960 200",
  "M880 300 C920 300 920 200 960 200",
];

/** Interactive architecture diagram: hover, tap or Tab to a node. Below 700px it becomes a button list. */
export function ArchDiagram({ nodes, alt }: { nodes: Node[]; alt: string }) {
  const [active, setActive] = useState(nodes[0].id);
  const cur = nodes.find((n) => n.id === active) ?? nodes[0];

  return (
    <figure className="arch rv">
      <svg className="arch-svg" viewBox="0 0 1160 400" role="group" aria-label="Architecture diagram, six nodes">
        <g fill="none" stroke="var(--ac)" strokeWidth="2" aria-hidden="true">
          {FLOWS.map((d) => (
            <path key={d} className="flow" d={d} />
          ))}
        </g>
        {nodes.map((n) => (
          <g
            key={n.id}
            className={`nd${n.id === active ? " on" : ""}`}
            transform={`translate(${n.x} ${n.y})`}
            tabIndex={0}
            role="button"
            aria-pressed={n.id === active}
            aria-label={`${n.title}: ${n.sub}`}
            onFocus={() => setActive(n.id)}
            onMouseEnter={() => setActive(n.id)}
            onClick={() => setActive(n.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(n.id);
              }
            }}
          >
            <rect width={n.w} height="80" />
            <text x={n.w / 2} y="34" textAnchor="middle" fontSize="15" fontWeight="600" fontFamily="var(--sans)">
              {n.label}
            </text>
            <text className="sub" x={n.w / 2} y="56" textAnchor="middle" fontSize="11" fontFamily="var(--mono)">
              {n.sub}
            </text>
          </g>
        ))}
      </svg>
      <ol className="arch-list" aria-label="Architecture steps">
        {nodes.map((n) => (
          <li key={n.id}>
            <button type="button" aria-pressed={n.id === active} onClick={() => setActive(n.id)}>
              <span style={{ fontWeight: 600 }}>{n.label}</span>
              <span className="mono">{n.sub}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="arch-panel" aria-live="polite">
        <p className="mono">{cur.step}</p>
        <h3>{cur.title}</h3>
        <p>{cur.body}</p>
      </div>
      <figcaption>
        <strong style={{ color: "var(--tx)" }}>Text alternative:</strong> {alt}
      </figcaption>
    </figure>
  );
}
