import { useEffect, useState } from "react";
import { portfolio } from "../portfolioData";

const AI = { w: 214, h: 104 };
const HUMAN = { w: 200, h: 64 };
const AI_B = { w: 152, h: 124 };
const HUMAN_B = { w: 152, h: 76 };
const AI_N = { w: 290, h: 100 };
const HUMAN_N = { w: 290, h: 56 };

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

/* Layouts return panels, nodes, edges and labels in one viewBox. Node size is fixed per node kind. */
function layoutHub() {
  const s = AI;
  return {
    w: 1160, h: 560,
    panels: [
      { x: 20, y: 72, w: 250, h: 308, label: "exec", lx: 38, ly: 96 },
      { x: 890, y: 72, w: 250, h: 308, label: "verify", lx: 908, ly: 96 },
    ],
    nodes: [
      { id: "gate1", x: 480, y: 0, ...HUMAN },
      { id: "lead", x: 473, y: 174, ...s },
      { id: "build", x: 38, y: 112, ...s },
      { id: "ui", x: 38, y: 248, ...s },
      { id: "daily", x: 908, y: 112, ...s },
      { id: "final", x: 908, y: 248, ...s },
      { id: "gate2", x: 480, y: 456, ...HUMAN },
    ],
    edges: [
      { d: "M580 64 V174" },
      { d: "M473 226 H270", dashed: true },
      { d: "M687 226 H890" },
      { d: "M1015 216 V248" },
      { d: "M1060 380 V478 Q1060 488 1050 488 H680" },
      { d: "M940 380 V418 Q940 430 928 430 H162 Q150 430 150 418 V382", loop: true },
    ],
    labels: [
      { key: "delegate", x: 371, y: 214, anchor: "middle" },
      { key: "review", x: 788, y: 214, anchor: "middle" },
      { key: "pass", x: 1070, y: 440, anchor: "start" },
      { key: "reject", x: 540, y: 420, anchor: "middle", loop: true },
    ],
    hook: { x: 580, y: 548, anchor: "middle" },
  };
}

function layoutLanes() {
  const col = (i) => 88 + i * 180;
  const laneY = [0, 106, 262, 558];
  const laneH = [96, 146, 296, 158];
  return {
    w: 1160, h: 740,
    lanes: ["human", "lead", "exec", "verify"].map((id, i) => ({ id, y: laneY[i], h: laneH[i] })),
    panels: [{ x: 440, y: 270, w: 172, h: 282, label: "", dash: true }],
    nodes: [
      { id: "gate1", x: col(0), y: 10, ...HUMAN_B },
      { id: "lead", x: col(1), y: 117, ...AI_B },
      { id: "build", x: 450, y: 280, ...AI_B },
      { id: "ui", x: 450, y: 418, ...AI_B },
      { id: "daily", x: col(3), y: 569, ...AI_B },
      { id: "final", x: col(4), y: 569, ...AI_B },
      { id: "gate2", x: col(5), y: 10, ...HUMAN_B },
    ],
    edges: [
      { d: "M164 86 V167 Q164 179 176 179 H268" },
      { d: "M344 241 V399 Q344 411 356 411 H440", dashed: true },
      { d: "M612 411 H692 Q704 411 704 423 V569" },
      { d: "M780 631 H808" },
      { d: "M960 631 H1052 Q1064 631 1064 619 V86" },
      { d: "M884 693 V712 Q884 724 872 724 H538 Q526 724 526 712 V554", loop: true },
    ],
    labels: [
      { key: "delegate", x: 352, y: 336, anchor: "start" },
      { key: "review", x: 714, y: 500, anchor: "start" },
      { key: "pass", x: 1074, y: 360, anchor: "start" },
      { key: "reject", x: 705, y: 716, anchor: "middle", loop: true },
    ],
    hook: { x: 780, y: 24, w: 196, align: "right", wrap: true },
  };
}

function layoutStack() {
  return {
    w: 360, h: 900, narrow: true,
    panels: [
      { x: 4, y: 222, w: 310, h: 254, label: "exec", lx: 14, ly: 242 },
      { x: 4, y: 510, w: 310, h: 264, label: "verify", lx: 14, ly: 530 },
    ],
    nodes: [
      { id: "gate1", x: 14, y: 0, ...HUMAN_N },
      { id: "lead", x: 14, y: 88, ...AI_N },
      { id: "build", x: 14, y: 252, ...AI_N },
      { id: "ui", x: 14, y: 364, ...AI_N },
      { id: "daily", x: 14, y: 540, ...AI_N },
      { id: "final", x: 14, y: 662, ...AI_N },
      { id: "gate2", x: 14, y: 808, ...HUMAN_N },
    ],
    edges: [
      { d: "M159 56 V88" },
      { d: "M159 188 V222", dashed: true },
      { d: "M159 476 V510" },
      { d: "M159 640 V662" },
      { d: "M159 774 V808" },
      { d: "M314 700 H324 Q336 700 336 688 V376 Q336 364 324 364 H316", loop: true },
    ],
    labels: [
      { key: "delegate", x: 168, y: 210, anchor: "start" },
      { key: "review", x: 168, y: 498, anchor: "start" },
      { key: "pass", x: 168, y: 796, anchor: "start" },
      { key: "rejectShort", x: 336, y: 536, anchor: "middle", loop: true, pill: true },
    ],
    hook: { x: 159, y: 884, anchor: "middle" },
  };
}

function Node({ node, data, t }) {
  const d = data.nodes[node.id];
  if (d.kind === "human") {
    return (
      <div className="aid-node is-human">
        <p className="aid-model">{t(d.who)}</p>
        <p className="aid-why">{t(d.line)}</p>
      </div>
    );
  }
  return (
    <div className={`aid-node${node.id === "lead" ? " is-lead" : ""}`}>
      <p className="aid-role">{t(d.role)}</p>
      <p className="aid-model">{t(d.model)}</p>
      {d.why && <p className="aid-why">{t(d.why)}</p>}
      {d.badge && <p className="aid-badge">{t(d.badge)}</p>}
    </div>
  );
}

function Diagram({ variant, layout, t }) {
  const data = portfolio.aiFlow.diagram;
  const arrow = `aid-arrow-${variant}`;
  const loopArrow = `aid-arrow-loop-${variant}`;
  return (
    <svg
      className={`aid-svg${layout.narrow ? " is-narrow" : ""}`}
      viewBox={`0 0 ${layout.w} ${layout.h}`}
      role="group"
      aria-label={t(data.label)}
    >
      <defs>
        <marker id={arrow} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path className="aid-head" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id={loopArrow} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path className="aid-head is-loop" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      {(layout.lanes || []).map((lane, i) => (
        <g key={lane.id}>
          <rect className={`aid-lane${i % 2 ? " is-alt" : ""}`} x="0" y={lane.y} width={layout.w} height={lane.h} rx="12" />
          <text className="aid-panel-label" x="14" y={lane.y + lane.h / 2 + 4}>{t(data.panels.lanes[lane.id])}</text>
        </g>
      ))}
      {layout.panels.map((panel) => (
        <g key={`${panel.x}-${panel.y}`}>
          <rect className={`aid-panel${panel.dash ? " is-dash" : ""}`} x={panel.x} y={panel.y} width={panel.w} height={panel.h} rx="14" />
          {panel.label && <text className="aid-panel-label" x={panel.lx} y={panel.ly}>{t(data.panels.lanes[panel.label])}</text>}
        </g>
      ))}
      {layout.edges.map((edge) => (
        <path
          key={edge.d}
          className={`aid-edge${edge.dashed ? " is-dashed" : ""}${edge.loop ? " is-loop" : ""}`}
          d={edge.d}
          markerEnd={`url(#${edge.loop ? loopArrow : arrow})`}
        />
      ))}
      {layout.labels.map((label) => (
        <g key={label.key}>
          {label.pill && <rect className="aid-pill" x={label.x - 17} y={label.y - 12} width="34" height="22" rx="11" />}
          <text className={`aid-label${label.loop ? " is-loop" : ""}`} x={label.x} y={label.y + (label.pill ? 3 : 0)} textAnchor={label.anchor}>{t(data.labels[label.key])}</text>
        </g>
      ))}
      {layout.nodes.map((node) => (
        <foreignObject key={node.id} x={node.x} y={node.y} width={node.w} height={node.h}>
          <Node node={node} data={data} t={t} />
        </foreignObject>
      ))}
      {layout.hook && (
        layout.hook.wrap ? (
          <foreignObject x={layout.hook.x} y={layout.hook.y} width={layout.hook.w} height="52">
            <p className="aid-hook" style={{ textAlign: layout.hook.align }}>{t(data.hook)}</p>
          </foreignObject>
        ) : (
          <text className="aid-hook-text" x={layout.hook.x} y={layout.hook.y} textAnchor={layout.hook.anchor}>{t(data.hook)}</text>
        )
      )}
    </svg>
  );
}

export default function AiDiagram({ variant, t }) {
  const narrow = useNarrow(1000);
  const layout = narrow ? layoutStack() : variant === "b" ? layoutLanes() : layoutHub();
  const data = portfolio.aiFlow.diagram;
  return (
    <figure className="aid-figure">
      <Diagram variant={`${variant}${narrow ? "n" : ""}`} layout={layout} t={t} />
      {narrow && <figcaption className="aid-caption">{t(data.labels.reject)} ({t(data.labels.rejectShort)})</figcaption>}
    </figure>
  );
}
