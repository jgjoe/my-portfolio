"""Builds src/aiDiagramLayout.json and standalone HTML for the diagram-design checks.

Usage: python scripts/ai-diagram/gen.py <out-dir>
Then run the skill scripts (self_check.py, verify_geometry.py) on the HTML files and copy
<out-dir>/layout.json to src/aiDiagramLayout.json.
"""
import json, unicodedata, sys
from pathlib import Path

def tw(s, size=12):
    w = 0.0
    for ch in s:
        if unicodedata.combining(ch):
            continue
        w += size if unicodedata.east_asian_width(ch) in ("W", "F") else size * 0.6
    return w

def up4(v): return int(-(-v // 4) * 4)

STR = {
 "ko": {
  "lanes": {"human": "사람", "lead": "조율", "exec": "실행", "verify": "검증"},
  "nodes": {
   "gate1": {"tag": "기준", "name": "제가", "l1": "요구사항과 판정 기준을", "l2": "먼저 정합니다"},
   "lead":  {"tag": "리드", "name": "Gemini", "l1": "계획·위임·판단", "l2": "조율 담당 Gemini"},
   "ui":    {"tag": "화면", "name": "Claude Opus", "l1": "화면·디자인 작업"},
   "build": {"tag": "구현", "name": "Codex", "l1": "출력·커밋으로 보고", "l2": "구현 담당 Codex"},
   "daily": {"tag": "교차 검토", "name": "Claude Opus · Codex", "l1": "읽기 전용 교차 검토", "badge": "작성자와 다른 회사"},
   "final": {"tag": "최종 검수", "name": "Codex 고강도 추론", "l1": "외부 공개·보안 변경 검수", "badge": "읽기 전용·작성과 분리"},
   "gate2": {"tag": "승인", "name": "제가", "l1": "push·배포·외부 공개를", "l2": "직접 승인합니다"},
  },
  "labels": {"delegate": "위임", "review": "검토 요청", "pass": "통과", "reject": "반려 · 재작업"},
  "hook": ["되돌리기 어려운 git·파일", "삭제·루트 탐색은 훅이 막습니다"],
  "legend": {"human": "사람 단계", "lead": "리드(조율)", "flow": "전달·위임", "loop": "반려 루프"},
  "title": "AI 작업 체계 구조도",
  "desc": "사람이 기준을 정하면 리드 Gemini가 구현(Codex)과 화면(Claude Opus)에 일을 맡기고, 작성자와 다른 회사 모델(Claude Opus·Codex)의 읽기 전용 교차 검토와 작성 세션과 분리된 Codex 고강도 추론의 읽기 전용 최종 검수(외부 공개·보안 변경)를 거쳐 사람이 승인한다. 지적이 나오면 구현으로 되돌린다.",
 },
 "en": {
  "lanes": {"human": "Human", "lead": "Lead", "exec": "Execute", "verify": "Verify"},
  "nodes": {
   "gate1": {"tag": "Criteria", "name": "Me", "l1": "I set requirements", "l2": "and pass criteria first"},
   "lead":  {"tag": "Lead", "name": "Gemini", "l1": "Plan, delegate, decide", "l2": "Strong at coordination"},
   "ui":    {"tag": "UI", "name": "Claude Opus", "l1": "Screen and design"},
   "build": {"tag": "Build", "name": "Codex", "l1": "Reports test output", "l2": "Strong at implementing"},
   "daily": {"tag": "Cross review", "name": "Claude Opus · Codex", "l1": "Read-only cross-check", "badge": "Different from builder"},
   "final": {"tag": "Final check", "name": "Codex (higher reasoning)", "l1": "External release & security", "badge": "Own read-only session"},
   "gate2": {"tag": "Approval", "name": "Me", "l1": "I approve every push,", "l2": "deploy, and release"},
  },
  "labels": {"delegate": "delegate", "review": "review", "pass": "pass", "reject": "back to build"},
  "hook": ["Hook blocks destructive", "Git & file deletions,", "and root-level scans"],
  "legend": {"human": "Human step", "lead": "Lead (coordinator)", "flow": "Handoff", "loop": "Rejection loop"},
  "title": "AI work system diagram",
  "desc": "A person sets the criteria, the Gemini lead delegates building to Codex and screens to Claude Opus, a model from a different company than the builder (Claude Opus or Codex) cross-checks read-only, Codex with higher reasoning effort, in its own read-only session, checks external releases and security changes, and the person approves. Findings go back to the builder.",
 },
}

NW, NH = 200, 96
def node(id, x, y, kind, w=NW, h=NH): return dict(id=id, x=x, y=y, w=w, h=h, kind=kind)

def narrow():
    W, H = 360, 1000
    x = 24; w = 240
    nodes = [
        node("gate1", x, 0, "human", w),
        node("lead", x, 124, "focal", w),
        node("ui", x, 300, "ai", w),
        node("build", x, 416, "ai", w),
        node("daily", x, 584, "ai", w),
        node("final", x, 700, "ai", w),
        node("gate2", x, 844, "human", w),
    ]
    zones = [dict(id="exec", x=12, y=268, w=264, h=252, label="exec")]
    edges = [
        dict(d="M144 96 V124"),
        dict(d="M144 220 V268"),
        dict(d="M144 520 V584"),
        dict(d="M144 680 V700"),
        dict(d="M144 796 V844"),
        dict(d="M264 748 H304 Q312 748 312 740 V404 Q312 396 304 396 H276", loop=True),
    ]
    labels = [
        dict(key="delegate", cx=156, cy=244, side="r"),
        dict(key="review", cx=156, cy=552, side="r"),
        dict(key="pass", cx=156, cy=820, side="r"),
        dict(key="reject", cx=322, cy=560, side="narrowloop", loop=True),
    ]
    return dict(W=W, H=H, nodes=nodes, zones=zones, edges=edges, labels=labels, hook=dict(x=144, y=964, anchor="middle"), legendY=0, narrow=True)

def label_box(lang, lab, size=12):
    t = STR[lang]["labels"][lab["key"]]
    w = up4(tw(t, size) + 8); h = 16
    if lab["side"] == "c": x = lab["cx"] - w // 2
    elif lab["side"] == "r": x = lab["cx"]
    else: x = lab["cx"] - w // 2
    return t, x, lab["cy"], w, h

def wide():
    W, H = 1160, 808
    cx = [112, 376, 640, 904]
    nodes = [
        node("gate1", cx[0], 16, "human"),
        node("lead", cx[0], 192, "focal"),
        node("ui", cx[1], 320, "ai"),
        node("build", cx[1], 436, "ai"),
        node("daily", cx[2], 564, "ai"),
        node("final", cx[3], 564, "ai", 216),
        node("gate2", cx[3], 16, "human", 216),
    ]
    lanes = [("human", 0, 176), ("lead", 176, 304), ("exec", 304, 548), ("verify", 548, 724)]
    zones = [dict(id="exec", x=360, y=312, w=232, h=228, label=False)]
    edges = [
        dict(d="M212 112 V192"),
        dict(d="M312 224 H344 Q352 224 352 232 V360 Q352 368 360 368 H376"),
        dict(d="M312 256 H328 Q336 256 336 264 V476 Q336 484 344 484 H376"),
        dict(d="M576 368 H764 Q772 368 772 376 V564"),
        dict(d="M576 484 H700 Q708 484 708 492 V564"),
        dict(d="M840 612 H904"),
        dict(d="M1092 564 V112"),
        dict(d="M1004 660 V692 Q1004 700 996 700 H484 Q476 700 476 692 V540", loop=True),
    ]
    labels = [
        dict(key="delegate", cx=362, cy=280, side="r"),
        dict(key="review", cx=670, cy=344, side="c"),
        dict(key="pass", cx=1102, cy=348, side="r"),
        dict(key="reject", cx=740, cy=674, side="c", loop=True),
    ]
    return dict(W=W, H=H, nodes=nodes, lanes=lanes, zones=zones, edges=edges, labels=labels, gutter=96, laneX0=24, laneX1=W-24,
                hook=dict(x=884, y=52, anchor="end", lh=16), legendY=748, narrow=False)

def narrow2():
    g = narrow()
    g["H"] = 1096
    g["zones"] = [dict(id="exec", x=12, y=268, w=264, h=256, label=True)]
    g["edges"][2] = dict(d="M144 524 V584")
    g["labels"] = [
        dict(key="delegate", cx=154, cy=236, side="r"),
        dict(key="review", cx=154, cy=538, side="r"),
        dict(key="pass", cx=154, cy=812, side="r"),
        dict(key="rejectShort", cx=320, cy=556, side="r", loop=True),
    ]
    g["hook"] = dict(x=144, y=960, anchor="middle", lh=16)
    g["legendY"] = 1020
    return g

STR["ko"]["labels"]["rejectShort"] = "반려"
STR["en"]["labels"]["rejectShort"] = "back"

# ---- html render for skill checks (default skin colors; site skin applied in React) ----
C = dict(paper="#f7f8fa", surface="#ffffff", ink="#191f28", muted="#5f6977", line="#e5e8eb", accent="#2563eb", tint="#edf4ff", soft="#f1f3f5")
FONT = "'Geist','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif"

def render(g, lang, slug):
    S = STR[lang]
    o = []
    A = o.append
    A(f'<svg viewBox="0 0 {g["W"]} {g["H"]}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="{slug}-title {slug}-desc">')
    A(f'<title id="{slug}-title">{S["title"]}</title><desc id="{slug}-desc">{S["desc"]}</desc>')
    A(f'<defs><marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="{C["muted"]}"/></marker><marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="{C["accent"]}"/></marker></defs>')
    A(f'<rect width="100%" height="100%" fill="{C["paper"]}"/>')
    if not g["narrow"]:
        x0, x1 = g["laneX0"], g["laneX1"]
        ys = sorted({l[1] for l in g["lanes"]} | {l[2] for l in g["lanes"]})
        for y in ys:
            A(f'<line x1="{x0}" y1="{y}" x2="{x1}" y2="{y}" stroke="{C["line"]}" stroke-width="1"/>')
        A(f'<line x1="{g["gutter"]}" y1="{ys[0]}" x2="{g["gutter"]}" y2="{ys[-1]}" stroke="{C["line"]}" stroke-width="1"/>')
        for id, y0, y1 in g["lanes"]:
            A(f'<text x="{x0+8}" y="{(y0+y1)//2+4}" fill="{C["muted"]}" font-size="12" font-weight="500" font-family="{FONT}">{S["lanes"][id]}</text>')
    for z in g["zones"]:
        A(f'<rect x="{z["x"]}" y="{z["y"]}" width="{z["w"]}" height="{z["h"]}" rx="8" fill="{C["soft"]}" stroke="{C["line"]}" stroke-width="1"/>')
        if z["label"]:
            A(f'<text x="{z["x"]+12}" y="{z["y"]+20}" fill="{C["muted"]}" font-size="12" font-weight="500" font-family="{FONT}">{S["lanes"]["exec"]}</text>')
    for e in g["edges"]:
        if e.get("loop"):
            A(f'<path d="{e["d"]}" fill="none" stroke="{C["accent"]}" stroke-width="1.4" stroke-dasharray="5,4" marker-end="url(#arrow-accent)"/>')
        else:
            A(f'<path d="{e["d"]}" fill="none" stroke="{C["muted"]}" stroke-width="1.2" marker-end="url(#arrow)"/>')
    for l in g["labels"]:
        t, x, y, w, h = label_box(lang, l)
        col = C["accent"] if l.get("loop") else C["muted"]
        A(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="{C["paper"]}"/>')
        A(f'<text x="{x+w//2}" y="{y+12}" fill="{col}" font-size="12" font-weight="500" font-family="{FONT}" text-anchor="middle">{t}</text>')
    for n in g["nodes"]:
        s = S["nodes"][n["id"]]; x, y, w, h = n["x"], n["y"], n["w"], n["h"]
        fill, stroke = {"human": (C["soft"], C["muted"]), "focal": (C["tint"], C["accent"]), "ai": (C["surface"], C["ink"])}[n["kind"]]
        A(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{C["paper"]}"/>')
        A(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{fill}" stroke="{stroke}" stroke-width="1"/>')
        tg = s["tag"]; tgw = up4(tw(tg) + 12)
        A(f'<rect x="{x+8}" y="{y+8}" width="{tgw}" height="20" rx="2" fill="transparent" stroke="{stroke}" stroke-opacity="0.4" stroke-width="0.8"/>')
        A(f'<text x="{x+8+tgw//2}" y="{y+22}" fill="{C["muted"]}" font-size="12" font-weight="500" font-family="{FONT}" text-anchor="middle">{tg}</text>')
        off = 13 if ("l2" not in s and "badge" not in s) else 0
        A(f'<text x="{x+12}" y="{y+44+off}" fill="{C["ink"]}" font-size="12" font-weight="600" font-family="{FONT}">{s["name"]}</text>')
        A(f'<text x="{x+12}" y="{y+62+off}" fill="{C["muted"]}" font-size="12" font-family="{FONT}">{s["l1"]}</text>')
        if "badge" in s:
            bw = up4(tw(s["badge"]) + 12)
            A(f'<rect x="{x+8}" y="{y+68}" width="{bw}" height="20" rx="2" fill="{C["soft"]}" stroke="{C["muted"]}" stroke-opacity="0.5" stroke-width="0.8"/>')
            A(f'<text x="{x+8+bw//2}" y="{y+82}" fill="{C["ink"]}" font-size="12" font-weight="500" font-family="{FONT}" text-anchor="middle">{s["badge"]}</text>')
        elif "l2" in s:
            A(f'<text x="{x+12}" y="{y+80}" fill="{C["muted"]}" font-size="12" font-family="{FONT}">{s["l2"]}</text>')
    hk = g["hook"]
    for k, line in enumerate(S["hook"]):
        A(f'<text x="{hk["x"]}" y="{hk["y"]+k*hk["lh"]}" fill="{C["muted"]}" font-size="12" font-family="{FONT}" text-anchor="{hk["anchor"]}">{line}</text>')
    # legend
    if not g["narrow"]:
        ly = g["legendY"]
        A(f'<line x1="24" y1="{ly-8}" x2="{g["W"]-24}" y2="{ly-8}" stroke="{C["line"]}" stroke-width="0.8"/>')
        items = [("human", 24), ("lead", 196), ("flow", 392), ("loop", 584)]
        for k, x in items:
            if k == "human": A(f'<rect x="{x}" y="{ly+12}" width="16" height="12" rx="2" fill="{C["soft"]}" stroke="{C["muted"]}" stroke-width="1"/>')
            if k == "lead": A(f'<rect x="{x}" y="{ly+12}" width="16" height="12" rx="2" fill="{C["tint"]}" stroke="{C["accent"]}" stroke-width="1"/>')
            if k == "flow": A(f'<line x1="{x}" y1="{ly+18}" x2="{x+28}" y2="{ly+18}" stroke="{C["muted"]}" stroke-width="1.2" marker-end="url(#arrow)"/>')
            if k == "loop": A(f'<line x1="{x}" y1="{ly+18}" x2="{x+28}" y2="{ly+18}" stroke="{C["accent"]}" stroke-width="1.4" stroke-dasharray="5,4" marker-end="url(#arrow-accent)"/>')
            off = 24 if k in ("flow", "loop") else 24
            A(f'<text x="{x+(36 if k in ("flow","loop") else 24)}" y="{ly+22}" fill="{C["muted"]}" font-size="12" font-family="{FONT}">{S["legend"][k]}</text>')
    else:
        ly = g["legendY"]
        A(f'<line x1="12" y1="{ly-8}" x2="{g["W"]-12}" y2="{ly-8}" stroke="{C["line"]}" stroke-width="0.8"/>')
        A(f'<rect x="12" y="{ly+8}" width="16" height="12" rx="2" fill="{C["soft"]}" stroke="{C["muted"]}" stroke-width="1"/>')
        A(f'<text x="36" y="{ly+18}" fill="{C["muted"]}" font-size="12" font-family="{FONT}">{S["legend"]["human"]}</text>')
        A(f'<rect x="172" y="{ly+8}" width="16" height="12" rx="2" fill="{C["tint"]}" stroke="{C["accent"]}" stroke-width="1"/>')
        A(f'<text x="196" y="{ly+18}" fill="{C["muted"]}" font-size="12" font-family="{FONT}">{S["legend"]["lead"]}</text>')
        A(f'<line x1="12" y1="{ly+40}" x2="40" y2="{ly+40}" stroke="{C["muted"]}" stroke-width="1.2" marker-end="url(#arrow)"/>')
        A(f'<text x="48" y="{ly+44}" fill="{C["muted"]}" font-size="12" font-family="{FONT}">{S["legend"]["flow"]}</text>')
        A(f'<line x1="172" y1="{ly+40}" x2="200" y2="{ly+40}" stroke="{C["accent"]}" stroke-width="1.4" stroke-dasharray="5,4" marker-end="url(#arrow-accent)"/>')
        A(f'<text x="208" y="{ly+44}" fill="{C["muted"]}" font-size="12" font-family="{FONT}">{S["legend"]["loop"]}</text>')
    A('</svg>')
    return "\n".join(o)

HTML = '''<!DOCTYPE html><html lang="{lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Noto+Sans+KR:wght@400;500;600&display=swap" rel="stylesheet">
<style>*{{box-sizing:border-box;margin:0;padding:0}}body{{background:#f7f8fa;padding:2rem}}.diagram-container{{width:100%;overflow-x:auto}}svg{{width:100%;min-width:{w}px;display:block}}@media print{{.diagram-container{{overflow-x:visible}}svg{{min-width:0}}}}</style></head>
<body><div class="diagram-container">{svg}</div></body></html>'''


if __name__ == "__main__":
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    for name, g in (("wide", wide()), ("narrow", narrow2())):
        for lang in ("ko", "en"):
            slug = f"ai-system-{name}-{lang}"
            svg = render(g, lang, slug)
            (out / f"{slug}.html").write_text(HTML.format(lang=lang, title=STR[lang]["title"], w=g["W"], svg=svg), encoding="utf-8")
    # layout export for React
    def lay(g):
        d = dict(W=g["W"], H=g["H"], narrow=g["narrow"], nodes=g["nodes"], edges=g["edges"], labels=[{k: v for k, v in l.items()} for l in g["labels"]], hook=g["hook"], legendY=g["legendY"])
        d["zones"] = g["zones"]
        if not g["narrow"]:
            d["lanes"] = [dict(id=a, y0=b, y1=c) for a, b, c in g["lanes"]]; d["gutter"] = g["gutter"]
        return d
    data = dict(wide=lay(wide()), narrow=lay(narrow2()), strings=STR)
    (out / "layout.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print("ok")
