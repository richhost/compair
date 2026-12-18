export type SceneId = "eclipse" | "saddle" | "matrix" | "frequency" | "link";

export interface SceneSpec {
  id: SceneId;
  series: string;
  refCode: string;
  title: string;
  subtitle: string;
  indexCode: string;
  glyphId: string;
  metaLine: string;
  seed: string;
  beforeLabel: string;
  afterLabel: string;
  beforeUrl: string;
  afterUrl: string;
}

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

function regMarks(color: string): string {
  const pts = [
    [24, 24],
    [776, 24],
    [24, 476],
    [776, 476],
  ];
  return pts
    .map(
      ([x, y]) =>
        `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10" stroke="${color}" stroke-width="0.9" opacity="0.55" />`,
    )
    .join("");
}

function cornerTag(label: string, side: "left" | "right", inverted: boolean): string {
  const bg = inverted ? "#FFFFFF" : "#0B0B0B";
  const fg = inverted ? "#0B0B0B" : "#FFFFFF";
  const x = side === "left" ? 38 : 614;
  return `
    <rect x="${x}" y="22" width="148" height="22" fill="${bg}" />
    <text x="${x + 74}" y="37" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="600" letter-spacing="0.08em" fill="${fg}">${label}</text>
  `;
}

function buildTicksRect(
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  step = 18,
): string {
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${color}" stroke-width="1" />`;
  for (let px = x + step; px < x + w; px += step) {
    out += `<line x1="${px}" y1="${y}" x2="${px}" y2="${y + 5}" stroke="${color}" stroke-width="0.8" />`;
    out += `<line x1="${px}" y1="${y + h}" x2="${px}" y2="${y + h - 5}" stroke="${color}" stroke-width="0.8" />`;
  }
  for (let py = y + step; py < y + h; py += step) {
    out += `<line x1="${x}" y1="${py}" x2="${x + 5}" y2="${py}" stroke="${color}" stroke-width="0.8" />`;
    out += `<line x1="${x + w}" y1="${py}" x2="${x + w - 5}" y2="${py}" stroke="${color}" stroke-width="0.8" />`;
  }
  out += `<circle cx="${x}" cy="${y}" r="2.8" fill="${color}" />`;
  out += `<circle cx="${x + w}" cy="${y + h}" r="2.8" fill="${color}" />`;
  return out;
}

function buildRadialDial(
  cx: number,
  cy: number,
  r: number,
  color: string,
  ticks = 48,
): string {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="1" />`;
  for (let i = 0; i < ticks; i += 1) {
    const angle = (i / ticks) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const len = isMajor ? 11 : 5;
    const x1 = cx + Math.cos(angle) * r;
    const y1 = cy + Math.sin(angle) * r;
    const x2 = cx + Math.cos(angle) * (r + len);
    const y2 = cy + Math.sin(angle) * (r + len);
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${isMajor ? 1.1 : 0.75}" />`;
  }
  const ch = 22;
  out += `<line x1="${cx - r - ch}" y1="${cy}" x2="${cx - r + 14}" y2="${cy}" stroke="${color}" stroke-width="1" />`;
  out += `<line x1="${cx + r - 14}" y1="${cy}" x2="${cx + r + ch}" y2="${cy}" stroke="${color}" stroke-width="1" />`;
  out += `<line x1="${cx}" y1="${cy - r - ch}" x2="${cx}" y2="${cy - r + 14}" stroke="${color}" stroke-width="1" />`;
  out += `<line x1="${cx}" y1="${cy + r - 14}" x2="${cx}" y2="${cy + r + ch}" stroke="${color}" stroke-width="1" />`;
  return out;
}

// 1. ECLIPSE — WIRE MODELS / REF.554
function buildEclipse(inverted: boolean): string {
  const bg = inverted ? "#0B0B0B" : "#FFFFFF";
  const fg = inverted ? "#FFFFFF" : "#0B0B0B";
  const hatch = inverted
    ? `
      <defs>
        <pattern id="hatchWhite" width="8" height="8" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#FFFFFF" stroke-width="1.5" />
        </pattern>
        <clipPath id="lensClip">
          <circle cx="352" cy="222" r="102" />
        </clipPath>
      </defs>
      <circle cx="448" cy="278" r="102" fill="url(#hatchWhite)" clip-path="url(#lensClip)" opacity="0.9" />
    `
    : "";

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="${bg}" />
      ${regMarks(fg)}
      ${buildTicksRect(210, 62, 380, 376, fg, 20)}
      ${hatch}
      <circle cx="352" cy="222" r="102" fill="none" stroke="${fg}" stroke-width="${inverted ? 1.8 : 1.2}" />
      <circle cx="448" cy="278" r="102" fill="none" stroke="${fg}" stroke-width="${inverted ? 1.8 : 1.2}" />
      <path d="M346 222h12M352 216v12M442 278h12M448 272v12" stroke="${fg}" stroke-width="1" />
      <line x1="305" y1="158" x2="495" y2="342" stroke="${fg}" stroke-width="${inverted ? 2 : 1.1}" ${inverted ? "" : 'stroke-dasharray="5 4"'} />
      <circle cx="354" cy="205" r="4" fill="${inverted ? fg : bg}" stroke="${fg}" stroke-width="1.5" />
      <circle cx="446" cy="295" r="4" fill="${inverted ? fg : bg}" stroke="${fg}" stroke-width="1.5" />
      ${cornerTag(inverted ? "NEGATIVE / HATCH" : "POSITIVE / WIRE", inverted ? "right" : "left", inverted)}
    </svg>
  `);
}

// 2. SADDLE — OPTICAL TESTS / CH.391
function buildSaddle(dense: boolean): string {
  const bg = dense ? "#F4F4F5" : "#FFFFFF";
  const fg = "#0B0B0B";
  const n = dense ? 18 : 7;
  const project = (u: number, v: number): [number, number] => {
    const x = (u / n) * 2 - 1;
    const y = (v / n) * 2 - 1;
    const z = (x * x - y * y) * 0.45;
    const px = 400 + (x - y * 0.72) * 112;
    const py = 256 + (x * 0.36 + y * 0.44 - z) * 98;
    return [px, py];
  };

  let paths = "";
  for (let i = 0; i <= n; i += 1) {
    let dRow = "";
    let dCol = "";
    for (let j = 0; j <= n; j += 1) {
      const [rx, ry] = project(i, j);
      const [cx, cy] = project(j, i);
      dRow += `${j === 0 ? "M" : "L"}${rx.toFixed(1)} ${ry.toFixed(1)} `;
      dCol += `${j === 0 ? "M" : "L"}${cx.toFixed(1)} ${cy.toFixed(1)} `;
    }
    const isEdge = i === 0 || i === n;
    const w = dense ? (isEdge ? 2.1 : 1.15) : isEdge ? 1.4 : 0.85;
    const op = dense ? 1 : isEdge ? 0.9 : 0.52;
    paths += `<path d="${dRow}" fill="none" stroke="${fg}" stroke-width="${w}" opacity="${op}" />`;
    paths += `<path d="${dCol}" fill="none" stroke="${fg}" stroke-width="${w}" opacity="${op}" />`;
  }

  const dotBg = dense
    ? `<defs><pattern id="dotBg" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="#0B0B0B" opacity="0.2" /></pattern></defs><rect width="800" height="500" fill="url(#dotBg)" />`
    : "";

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="${bg}" />
      ${dotBg}
      ${regMarks(fg)}
      ${buildTicksRect(205, 62, 390, 376, fg, 22)}
      ${paths}
      ${cornerTag(dense ? "DENSE / 18X18" : "SPARSE / 07X07", dense ? "right" : "left", false)}
    </svg>
  `);
}

// 3. MATRIX — FIGURE & GROUND / FIG.621
function buildMatrix(halftone: boolean): string {
  const bg = halftone ? "#0B0B0B" : "#FFFFFF";
  const fg = halftone ? "#FFFFFF" : "#0B0B0B";
  const cols = 9;
  const rows = 7;
  const startX = 252;
  const startY = 122;
  const gap = 37;

  let cells = "";
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const cx = startX + c * gap;
      const cy = startY + r * gap;
      if (!halftone) {
        cells += `<path d="M${cx - 4.5} ${cy}h9M${cx} ${cy - 4.5}v9" stroke="${fg}" stroke-width="1.15" />`;
      } else {
        const dx = c - 4;
        const dy = r - 3;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const wave = Math.sin(c * 0.8) * Math.cos(r * 0.7);
        const weight = Math.max(0, 1 - dist / 5.2 + wave * 0.22);
        if (weight < 0.26) {
          cells += `<path d="M${cx - 4} ${cy}h8M${cx} ${cy - 4}v8" stroke="${fg}" stroke-width="1" opacity="0.65" />`;
        } else {
          const radius = Math.min(13, 3 + weight * 10);
          cells += `<circle cx="${cx}" cy="${cy}" r="${radius.toFixed(1)}" fill="${fg}" />`;
        }
      }
    }
  }

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="${bg}" />
      ${regMarks(fg)}
      ${buildTicksRect(212, 76, 376, 348, fg, 22)}
      ${cells}
      ${cornerTag(halftone ? "HALFTONE / WEIGHT" : "GRID / MARKERS", halftone ? "right" : "left", halftone)}
    </svg>
  `);
}

// 4. FREQUENCY — FORM ARCHIVE / FIG.609
function buildFrequency(harmonics: boolean): string {
  const bg = harmonics ? "#F4F4F5" : "#FFFFFF";
  const fg = "#0B0B0B";

  let shapes = "";
  const count = harmonics ? 7 : 1;
  for (let i = 0; i < count; i += 1) {
    const rot = harmonics ? i * 13 - 26 : 0;
    const size = harmonics ? 124 - i * 8 : 116;
    const half = size / 2;
    const rx = size * 0.26;
    shapes += `<rect x="${400 - half}" y="${250 - half}" width="${size}" height="${size}" rx="${rx.toFixed(1)}" fill="none" stroke="${fg}" stroke-width="${harmonics ? 1.35 : 1.1}" transform="rotate(${rot} 400 250)" />`;
  }

  const accentArc = harmonics
    ? `
      <path d="M322 250 A 78 78 0 0 1 400 172" fill="none" stroke="${fg}" stroke-width="3.5" stroke-linecap="round" />
      <line x1="400" y1="250" x2="492" y2="174" stroke="${fg}" stroke-width="1.6" />
      <circle cx="400" cy="250" r="3.5" fill="${fg}" />
      <circle cx="492" cy="174" r="3.5" fill="${fg}" />
    `
    : `<circle cx="400" cy="250" r="2.5" fill="${fg}" />`;

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="${bg}" />
      ${regMarks(fg)}
      ${buildRadialDial(400, 250, 152, fg, 48)}
      <circle cx="552" cy="250" r="4" fill="${fg}" />
      ${shapes}
      ${accentArc}
      ${cornerTag(harmonics ? "HARMONICS / 07" : "BASE / RETICLE", harmonics ? "right" : "left", false)}
    </svg>
  `);
}

// 5. LINK — FIGURE & GROUND / FIG.449
function buildLink(routed: boolean): string {
  const bg = routed ? "#0B0B0B" : "#FFFFFF";
  const fg = routed ? "#FFFFFF" : "#0B0B0B";

  let lines = "";
  const count = 7;
  for (let i = 0; i < count; i += 1) {
    const t = i - (count - 1) / 2;
    const xOuter = 400 + t * 24;
    const xInner = routed ? 400 + t * 10 : xOuter;
    const yTop = 160;
    const yBot = 340;
    const d = routed
      ? `M${xOuter} ${yTop} C ${xOuter} 220, ${xInner} 225, ${xInner} 250 C ${xInner} 275, ${xOuter} 280, ${xOuter} ${yBot}`
      : `M${xOuter} ${yTop} L ${xOuter} ${yBot}`;
    lines += `<path d="${d}" fill="none" stroke="${fg}" stroke-width="${routed ? 1.65 : 1.1}" />`;
    lines += `<circle cx="${xOuter}" cy="${yTop}" r="3.4" fill="${routed ? fg : bg}" stroke="${fg}" stroke-width="1.3" />`;
    lines += `<circle cx="${xOuter}" cy="${yBot}" r="3.4" fill="${bg}" stroke="${fg}" stroke-width="1.3" />`;
  }

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="${bg}" />
      ${regMarks(fg)}
      ${buildRadialDial(400, 250, 152, fg, 48)}
      <circle cx="400" cy="402" r="4" fill="${fg}" />
      ${lines}
      ${cornerTag(routed ? "ROUTED / PINCHED" : "OPEN / STRAIGHT", routed ? "right" : "left", routed)}
    </svg>
  `);
}

export const SCENES: readonly SceneSpec[] = [
  {
    id: "eclipse",
    series: "WIRE MODELS",
    refCode: "REF.554",
    title: "ECLIPSE",
    subtitle: "TRANSIT",
    indexCode: "REF. 13 / C",
    glyphId: "VECTOR_13 / C04",
    metaLine: "DEPTH 04 / DENSITY 28",
    seed: "SEED 74793667554",
    beforeLabel: "POSITIVE / WIRE",
    afterLabel: "NEGATIVE / HATCH",
    beforeUrl: buildEclipse(false),
    afterUrl: buildEclipse(true),
  },
  {
    id: "saddle",
    series: "OPTICAL TESTS",
    refCode: "CH.391",
    title: "SADDLE",
    subtitle: "TENSION",
    indexCode: "INDEX 10 / B",
    glyphId: "SCREEN_10 / B04",
    metaLine: "DEPTH 04 / DENSITY 28",
    seed: "SEED 117550907391",
    beforeLabel: "SPARSE / 07X07",
    afterLabel: "DENSE / 18X18",
    beforeUrl: buildSaddle(false),
    afterUrl: buildSaddle(true),
  },
  {
    id: "matrix",
    series: "FIGURE & GROUND",
    refCode: "FIG.621",
    title: "MATRIX",
    subtitle: "SAMPLE",
    indexCode: "PL. 07 / C",
    glyphId: "GLYPH_07 / C04",
    metaLine: "DEPTH 04 / DENSITY 28",
    seed: "SEED 39931608621",
    beforeLabel: "GRID / MARKERS",
    afterLabel: "HALFTONE / WEIGHT",
    beforeUrl: buildMatrix(false),
    afterUrl: buildMatrix(true),
  },
  {
    id: "frequency",
    series: "FORM ARCHIVE",
    refCode: "FIG.609",
    title: "FREQUENCY",
    subtitle: "PHASE",
    indexCode: "SHEET 03 / A",
    glyphId: "GLYPH_03 / A04",
    metaLine: "WARP 62% / LEVEL 04",
    seed: "SEED 81598958609",
    beforeLabel: "BASE / RETICLE",
    afterLabel: "HARMONICS / 07",
    beforeUrl: buildFrequency(false),
    afterUrl: buildFrequency(true),
  },
  {
    id: "link",
    series: "FIGURE & GROUND",
    refCode: "FIG.449",
    title: "LINK",
    subtitle: "NETWORK",
    indexCode: "INDEX 04 / B",
    glyphId: "GLYPH_04 / B04",
    metaLine: "DEPTH 04 / DENSITY 28",
    seed: "SEED 70770219449",
    beforeLabel: "OPEN / STRAIGHT",
    afterLabel: "ROUTED / PINCHED",
    beforeUrl: buildLink(false),
    afterUrl: buildLink(true),
  },
];

export const SCENE_MAP: Record<SceneId, SceneSpec> = {
  eclipse: SCENES[0]!,
  saddle: SCENES[1]!,
  matrix: SCENES[2]!,
  frequency: SCENES[3]!,
  link: SCENES[4]!,
};
