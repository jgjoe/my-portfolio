import { useEffect, useState } from "react";
import layout from "../aiDiagramLayout.json";

/* Geometry and strings come from scripts/ai-diagram/gen.py (diagram-design swimlane).
   Colors and font come from the site tokens. */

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

function Defs({ prefix }) {
  const w = 8;
  const h = 6;
  return (
    <defs>
      <marker id={`${prefix}-arrow`} markerWidth={w} markerHeight={h} refX={w - 1} refY={h / 2} orient="auto">
        <polygon className="dg-head" points={`0 0, ${w} ${h / 2}, 0 ${h}`} />
      </marker>
      <marker id={`${prefix}-arrow-loop`} markerWidth={w} markerHeight={h} refX={w - 1} refY={h / 2} orient="auto">
        <polygon className="dg-head is-loop" points={`0 0, ${w} ${h / 2}, 0 ${h}`} />
      </marker>
    </defs>
  );
}

function Edges({ edges, prefix }) {
  return edges.map((edge) => (
    <path
      key={edge.d}
      className={`dg-edge${edge.loop ? " is-loop" : ""}`}
      d={edge.d}
      markerEnd={`url(#${prefix}-${edge.loop ? "arrow-loop" : "arrow"})`}
    />
  ));
}

function Node({ node, s }) {
  const { x, y, w, h, kind } = node;
  const tagW = up4(textWidth(s.tag) + 12);
  const badgeW = s.badge ? up4(textWidth(s.badge) + 12) : 0;
  const off = s.l2 || s.badge ? 0 : 13;
  return (
    <g>
      <rect className="dg-mask" x={x} y={y} width={w} height={h} rx="6" />
      <rect className={`dg-node is-${kind}`} x={x} y={y} width={w} height={h} rx="6" />
      <rect className="dg-tag" x={x + 8} y={y + 8} width={tagW} height="20" rx="2" />
      <text className="dg-tag-text" x={x + 8 + tagW / 2} y={y + 22} textAnchor="middle">{s.tag}</text>
      <text className="dg-name" x={x + 12} y={y + 44 + off}>{s.name}</text>
      <text className="dg-line" x={x + 12} y={y + 62 + off}>{s.l1}</text>
      {s.badge ? (
        <g>
          <rect className="dg-badge" x={x + 8} y={y + 68} width={badgeW} height="20" rx="2" />
          <text className="dg-badge-text" x={x + 8 + badgeW / 2} y={y + 82} textAnchor="middle">{s.badge}</text>
        </g>
      ) : (
        s.l2 && <text className="dg-line" x={x + 12} y={y + 80}>{s.l2}</text>
      )}
    </g>
  );
}

function Legend({ g, S, prefix }) {
  const y = g.legendY;
  if (g.narrow) {
    return (
      <g>
        <line className="dg-rule" x1="12" y1={y - 8} x2={g.W - 12} y2={y - 8} />
        <rect className="dg-node is-human" x="12" y={y + 8} width="16" height="12" rx="2" />
        <text className="dg-legend" x="36" y={y + 18}>{S.legend.human}</text>
        <rect className="dg-node is-focal" x="172" y={y + 8} width="16" height="12" rx="2" />
        <text className="dg-legend" x="196" y={y + 18}>{S.legend.lead}</text>
        <line className="dg-edge" x1="12" y1={y + 40} x2="40" y2={y + 40} markerEnd={`url(#${prefix}-arrow)`} />
        <text className="dg-legend" x="48" y={y + 44}>{S.legend.flow}</text>
        <line className="dg-edge is-loop" x1="172" y1={y + 40} x2="200" y2={y + 40} markerEnd={`url(#${prefix}-arrow-loop)`} />
        <text className="dg-legend" x="208" y={y + 44}>{S.legend.loop}</text>
      </g>
    );
  }
  return (
    <g>
      <line className="dg-rule" x1="24" y1={y - 8} x2={g.W - 24} y2={y - 8} />
      <rect className="dg-node is-human" x="24" y={y + 12} width="16" height="12" rx="2" />
      <text className="dg-legend" x="48" y={y + 22}>{S.legend.human}</text>
      <rect className="dg-node is-focal" x="196" y={y + 12} width="16" height="12" rx="2" />
      <text className="dg-legend" x="220" y={y + 22}>{S.legend.lead}</text>
      <line className="dg-edge" x1="392" y1={y + 18} x2="420" y2={y + 18} markerEnd={`url(#${prefix}-arrow)`} />
      <text className="dg-legend" x="428" y={y + 22}>{S.legend.flow}</text>
      <line className="dg-edge is-loop" x1="584" y1={y + 18} x2="612" y2={y + 18} markerEnd={`url(#${prefix}-arrow-loop)`} />
      <text className="dg-legend" x="620" y={y + 22}>{S.legend.loop}</text>
    </g>
  );
}

function ScreenDiagram({ lang, forceWide, prefix }) {
  const narrowViewport = useNarrow(1000);
  const narrow = !forceWide && narrowViewport;
  const S = layout.strings[lang];
  const g = narrow ? layout.narrow : layout.wide;
  return (
    <svg
      className={`dg-svg${narrow ? " is-narrow" : ""}`}
      viewBox={`0 0 ${g.W} ${g.H}`}
      role="img"
      aria-labelledby={`${prefix}-title ${prefix}-desc`}
    >
      <title id={`${prefix}-title`}>{S.title}</title>
      <desc id={`${prefix}-desc`}>{S.desc}</desc>
      <Defs prefix={prefix} />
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
      {g.zones.map((zone) => (
        <g key={zone.id}>
          <rect className="dg-zone" x={zone.x} y={zone.y} width={zone.w} height={zone.h} rx="8" />
          {zone.label && <text className="dg-lane" x={zone.x + 12} y={zone.y + 20}>{S.lanes[zone.id]}</text>}
        </g>
      ))}
      <Edges edges={g.edges} prefix={prefix} />
      {g.labels.map((label) => {
        const text = S.labels[label.key];
        const w = up4(textWidth(text) + 8);
        const x = label.side === "c" ? label.cx - w / 2 : label.cx;
        return (
          <g key={label.key}>
            <text className={`dg-label${label.loop ? " is-loop" : ""}`} x={x + w / 2} y={label.cy + 12} textAnchor="middle">{text}</text>
          </g>
        );
      })}
      {g.nodes.map((node) => <Node key={node.id} node={node} s={S.nodes[node.id]} />)}
      {S.hook.map((line, index) => (
        <text key={line} className="dg-hook" x={g.hook.x} y={g.hook.y + index * g.hook.lh} textAnchor={g.hook.anchor}>{line}</text>
      ))}
      <Legend g={g} S={S} prefix={prefix} />
    </svg>
  );
}

/* forceWide keeps the swimlane layout regardless of viewport (the print page uses it);
   idPrefix keeps marker, title and desc IDs unique when two copies share a document. */
export default function AiDiagram({ t, forceWide = false, idPrefix = "dg" }) {
  return (
    <figure className="dg-figure">
      <ScreenDiagram lang={t({ ko: "ko", en: "en" })} forceWide={forceWide} prefix={idPrefix} />
    </figure>
  );
}
