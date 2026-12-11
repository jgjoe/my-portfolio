import { useEffect, useState } from "react";
import layout from "../aiDiagramLayout.json";

/* Geometry and strings come from the diagram-design swimlane checked with that skill's
   self_check and verify_geometry scripts. Colors and font come from the site tokens. */

const up4 = (value) => Math.ceil(value / 4) * 4;
const isWide = (ch) => /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]/.test(ch);
const textWidth = (text, size = 12) => [...text].reduce((sum, ch) => sum + (isWide(ch) ? size : size * 0.6), 0);

function useNarrow(max) {
  const query = `(max-width:${max}px)`;
  const [narrow, setNarrow] = useState(() => Boolean(window.matchMedia?.(query).matches));
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setNarrow(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return narrow;
}

function labelBox(text, label) {
  const w = up4(textWidth(text) + 8);
  const x = label.side === "c" ? label.cx - w / 2 : label.cx;
  return { x, y: label.cy, w, h: 16 };
}

function Node({ node, s }) {
  const { x, y, w, h, kind } = node;
  const tagW = up4(textWidth(s.tag) + 12);
  const badgeW = s.badge ? up4(textWidth(s.badge) + 12) : 0;
  return (
    <g>
      <rect className="dg-mask" x={x} y={y} width={w} height={h} rx="6" />
      <rect className={`dg-node is-${kind}`} x={x} y={y} width={w} height={h} rx="6" />
      <rect className="dg-tag" x={x + 8} y={y + 8} width={tagW} height="20" rx="2" />
      <text className="dg-tag-text" x={x + 8 + tagW / 2} y={y + 22} textAnchor="middle">{s.tag}</text>
      <text className="dg-name" x={x + 12} y={y + 44}>{s.name}</text>
      <text className="dg-line" x={x + 12} y={y + 62}>{s.l1}</text>
      {s.badge ? (
        <g>
          <rect className="dg-badge" x={x + 8} y={y + 68} width={badgeW} height="20" rx="2" />
          <text className="dg-badge-text" x={x + 8 + badgeW / 2} y={y + 82} textAnchor="middle">{s.badge}</text>
        </g>
      ) : (
        <text className="dg-line" x={x + 12} y={y + 80}>{s.l2}</text>
      )}
    </g>
  );
}

function Legend({ g, S }) {
  if (g.narrow) {
    const y = g.legendY;
    return (
      <g>
        <line className="dg-rule" x1="12" y1={y - 8} x2={g.W - 12} y2={y - 8} />
        <rect className="dg-node is-human" x="12" y={y + 8} width="16" height="12" rx="2" />
        <text className="dg-legend" x="36" y={y + 18}>{S.legend.human}</text>
        <rect className="dg-node is-focal" x="172" y={y + 8} width="16" height="12" rx="2" />
        <text className="dg-legend" x="196" y={y + 18}>{S.legend.lead}</text>
        <line className="dg-edge" x1="12" y1={y + 40} x2="40" y2={y + 40} markerEnd="url(#dg-arrow)" />
        <text className="dg-legend" x="48" y={y + 44}>{S.legend.flow}</text>
        <line className="dg-edge is-loop" x1="172" y1={y + 40} x2="200" y2={y + 40} markerEnd="url(#dg-arrow-loop)" />
        <text className="dg-legend" x="208" y={y + 44}>{S.legend.loop}</text>
      </g>
    );
  }
  const y = g.legendY;
  return (
    <g>
      <line className="dg-rule" x1="24" y1={y - 8} x2={g.W - 24} y2={y - 8} />
      <rect className="dg-node is-human" x="24" y={y + 12} width="16" height="12" rx="2" />
      <text className="dg-legend" x="48" y={y + 22}>{S.legend.human}</text>
      <rect className="dg-node is-focal" x="196" y={y + 12} width="16" height="12" rx="2" />
      <text className="dg-legend" x="220" y={y + 22}>{S.legend.lead}</text>
      <line className="dg-edge" x1="392" y1={y + 18} x2="420" y2={y + 18} markerEnd="url(#dg-arrow)" />
      <text className="dg-legend" x="428" y={y + 22}>{S.legend.flow}</text>
      <line className="dg-edge is-loop" x1="584" y1={y + 18} x2="612" y2={y + 18} markerEnd="url(#dg-arrow-loop)" />
      <text className="dg-legend" x="620" y={y + 22}>{S.legend.loop}</text>
    </g>
  );
}

export default function AiDiagramC({ t }) {
  const narrow = useNarrow(1000);
  const lang = t({ ko: "ko", en: "en" });
  const S = layout.strings[lang];
  const g = narrow ? layout.narrow : layout.wide;
  return (
    <figure className="dg-figure">
      <svg
        className={`dg-svg${narrow ? " is-narrow" : ""}`}
        viewBox={`0 0 ${g.W} ${g.H}`}
        role="img"
        aria-labelledby="dg-title dg-desc"
      >
        <title id="dg-title">{S.title}</title>
        <desc id="dg-desc">{S.desc}</desc>
        <defs>
          <marker id="dg-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon className="dg-head" points="0 0, 8 3, 0 6" /></marker>
          <marker id="dg-arrow-loop" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon className="dg-head is-loop" points="0 0, 8 3, 0 6" /></marker>
        </defs>
        {!narrow && (
          <g>
            {[...new Set(g.lanes.flatMap((lane) => [lane.y0, lane.y1]))].sort((a, b) => a - b).map((y) => (
              <line key={y} className="dg-rule" x1="24" y1={y} x2={g.W - 24} y2={y} />
            ))}
            <line className="dg-rule" x1={g.gutter} y1={g.lanes[0].y0} x2={g.gutter} y2={g.lanes[g.lanes.length - 1].y1} />
            {g.lanes.map((lane) => (
              <text key={lane.id} className="dg-lane" x="32" y={(lane.y0 + lane.y1) / 2 + 4}>{S.lanes[lane.id]}</text>
            ))}
          </g>
        )}
        {narrow && g.zones.map((zone) => (
          <g key={zone.id}>
            <rect className="dg-zone" x={zone.x} y={zone.y} width={zone.w} height={zone.h} rx="8" />
            <text className="dg-lane" x={zone.x + 12} y={zone.y + 20}>{S.lanes.exec}</text>
          </g>
        ))}
        {g.edges.map((edge) => (
          <path
            key={edge.d}
            className={`dg-edge${edge.loop ? " is-loop" : ""}`}
            d={edge.d}
            markerEnd={`url(#${edge.loop ? "dg-arrow-loop" : "dg-arrow"})`}
          />
        ))}
        {g.labels.map((label) => {
          const text = S.labels[label.key];
          const box = labelBox(text, label);
          return (
            <g key={label.key}>
              <rect className="dg-mask" x={box.x} y={box.y} width={box.w} height={box.h} rx="2" />
              <text className={`dg-label${label.loop ? " is-loop" : ""}`} x={box.x + box.w / 2} y={box.y + 12} textAnchor="middle">{text}</text>
            </g>
          );
        })}
        {g.nodes.map((node) => <Node key={node.id} node={node} s={S.nodes[node.id]} />)}
        <text className="dg-hook" x={g.hook.x} y={g.hook.y} textAnchor={g.hook.anchor}>{S.hook}</text>
        <Legend g={g} S={S} />
      </svg>
    </figure>
  );
}
