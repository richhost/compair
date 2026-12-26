export type SceneId = "hero" | "dashboard" | "photo" | "brand" | "mobile";

export interface SceneSpec {
  id: SceneId;
  title: string;
  category: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  beforeUrl: string;
  afterUrl: string;
}

const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

function svg(body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" style="font-family:${SANS};">${body}</svg>`;
}

function heroScene(after: boolean): string {
  const ink = after ? "#ffffff" : "#1c2430";
  const mute = after ? "rgba(255,255,255,0.84)" : "#5c6778";
  const line = after ? "rgba(36,55,85,0.12)" : "#d5dae2";
  const card = "#ffffff";
  const cardInk = "#243755";
  const cardMute = "rgba(36,55,85,0.58)";
  const radius = after ? 22 : 6;
  const pill = after ? 20 : 6;
  const chart = after ? "#0994f4" : "#8b95a3";
  const btn = after ? "#161616" : "#2c3544";
  const ghost = after ? "rgba(255,255,255,0.16)" : "#ffffff";
  const ghostInk = after ? "#ffffff" : "#2c3544";
  const ghostLine = after ? "rgba(255,255,255,0.72)" : "#cfd5de";
  const chip = after ? "rgba(18,183,106,0.14)" : "#eef1f4";
  const chipInk = after ? "#0d9f6e" : "#667085";
  const title = after ? "url(#hero-title)" : "#1c2430";
  const navFill = after ? "rgba(255,255,255,0.14)" : "#ffffff";
  const navLine = after ? "rgba(255,255,255,0.7)" : "#e1e5eb";
  const mark = after ? "#ffffff" : "#1c2430";
  const markInk = after ? "#093f92" : "#ffffff";

  const defs = `
    <defs>
      ${
        after
          ? `<linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#072a5c"/>
              <stop offset="20%" stop-color="#08448e"/>
              <stop offset="46%" stop-color="#0b78d4"/>
              <stop offset="66%" stop-color="#49bdf3"/>
              <stop offset="84%" stop-color="#c6eaf8"/>
              <stop offset="100%" stop-color="#eef6f8"/>
            </linearGradient>
            <linearGradient id="hero-title" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stop-color="#b9ecff"/>
              <stop offset="42%" stop-color="#ffffff"/>
            </linearGradient>`
          : ""
      }
      <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${chart}" stop-opacity="${after ? 0.38 : 0.28}"/>
        <stop offset="100%" stop-color="${chart}" stop-opacity="0"/>
      </linearGradient>
      <filter id="hero-shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#093f92" flood-opacity="${after ? 0.18 : 0}"/>
      </filter>
    </defs>`;

  const clouds = after
    ? `<g fill="#ffffff">
        <g opacity="0.2">${cloud(118, 250, 1.35, "#ffffff", 1)}</g>
        <g opacity="0.16">${cloud(700, 150, 1.45, "#ffffff", 1)}</g>
      </g>`
    : "";

  const cards = [
    ["Shared views", "Same numbers, fewer tabs"],
    ["Quiet alerts", "Only the moves that matter"],
    ["Monday digest", "One page, every week"],
  ];

  return svg(`
    ${defs}
    <rect width="800" height="500" fill="${after ? "url(#hero-sky)" : "#e7eaee"}"/>
    ${clouds}
    <rect x="${after ? 24 : 0}" y="${after ? 16 : 0}" width="${after ? 752 : 800}" height="${after ? 52 : 72}" rx="${after ? 26 : 0}" fill="${navFill}" stroke="${navLine}" stroke-width="1"/>
    <rect x="40" y="28" width="26" height="26" rx="${after ? 8 : 4}" fill="${mark}"/>
    <path d="M49 34h8v16h-8z" fill="${markInk}"/>
    <path d="M57 34h8a6 6 0 0 1 0 16h-8z" fill="${markInk}" fill-opacity="0.45"/>
    <text x="76" y="47" fill="${ink}" font-size="16" font-weight="700" letter-spacing="-0.3">Lumen</text>
    <text x="250" y="47" fill="${after ? mute : "#4b5568"}" font-size="14" font-weight="560">Product</text>
    <text x="332" y="47" fill="${after ? mute : "#4b5568"}" font-size="14" font-weight="560">Customers</text>
    <text x="438" y="47" fill="${after ? mute : "#4b5568"}" font-size="14" font-weight="560">Docs</text>
    <rect x="648" y="24" width="116" height="36" rx="${pill}" fill="${btn}"/>
    <text x="706" y="47" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="650">Start free</text>

    <text x="40" y="156" fill="${title}" font-size="52" font-weight="560" letter-spacing="-1.6">Light for</text>
    <text x="40" y="214" fill="${title}" font-size="52" font-weight="560" letter-spacing="-1.6">your data.</text>
    <text x="40" y="262" fill="${mute}" font-size="16">One workspace for the numbers</text>
    <text x="40" y="286" fill="${mute}" font-size="16">your team already shares.</text>
    <rect x="40" y="312" width="128" height="40" rx="${pill}" fill="${btn}"/>
    <text x="104" y="337" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="650">Start free</text>
    <rect x="180" y="312" width="128" height="40" rx="${pill}" fill="${ghost}" stroke="${ghostLine}" stroke-width="1"/>
    <text x="244" y="337" text-anchor="middle" fill="${ghostInk}" font-size="14" font-weight="650">Watch tour</text>

    <g filter="url(#hero-shadow)">
      <rect x="456" y="112" width="308" height="228" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
    </g>
    <text x="478" y="146" fill="${cardMute}" font-size="11" font-weight="650" letter-spacing="1.4" font-family="${MONO}">THIS WEEK</text>
    <text x="478" y="184" fill="${cardInk}" font-size="34" font-weight="650" letter-spacing="-1">24,918</text>
    <rect x="620" y="160" width="78" height="24" rx="12" fill="${chip}"/>
    <text x="659" y="176" text-anchor="middle" fill="${chipInk}" font-size="12" font-weight="700">+18.2%</text>
    <g transform="translate(478 214)">
      <path d="M0 86 C48 80 78 84 118 54 C162 20 198 46 236 30 C258 22 268 24 286 14 L286 96 L0 96 Z" fill="url(#hero-area)"/>
      <path d="M0 86 C48 80 78 84 118 54 C162 20 198 46 236 30 C258 22 268 24 286 14" fill="none" stroke="${chart}" stroke-width="2.75" stroke-linecap="round"/>
      <circle cx="198" cy="46" r="5" fill="#ffffff" stroke="${chart}" stroke-width="2.5"/>
    </g>

    ${cards
      .map(([titleText, copy], index) => {
        const x = 36 + index * 248;
        return `<g filter="url(#hero-shadow)">
          <rect x="${x}" y="376" width="232" height="96" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
        </g>
        <circle cx="${x + 32}" cy="414" r="14" fill="${after ? "#e7f5ff" : "#eef1f4"}"/>
        <circle cx="${x + 32}" cy="414" r="5" fill="${after ? "#0994f4" : "#98a2b3"}"/>
        <text x="${x + 56}" y="410" fill="${cardInk}" font-size="15" font-weight="680">${titleText}</text>
        <text x="${x + 56}" y="432" fill="${cardMute}" font-size="12">${copy}</text>`;
      })
      .join("")}
  `);
}

function dashboardScene(after: boolean): string {
  const page = after ? "#f3f3f3" : "#12141a";
  const card = after ? "#ffffff" : "#1c2028";
  const ink = after ? "#243755" : "#f4f6f8";
  const mute = after ? "rgba(36,55,85,0.55)" : "rgba(255,255,255,0.52)";
  const faint = after ? "rgba(36,55,85,0.08)" : "rgba(255,255,255,0.06)";
  const line = after ? "rgba(36,55,85,0.12)" : "rgba(255,255,255,0.08)";
  const radius = after ? 18 : 6;
  const chart = after ? "#0994f4" : "#f05252";
  const good = after ? "#12b76a" : "#f0b429";
  const goodBg = after ? "rgba(18,183,106,0.14)" : "rgba(240,180,41,0.16)";
  const active = after ? "#093f92" : "#f4f6f8";
  const side = after ? "#ffffff" : "#181b22";

  const kpis = [
    ["Revenue", "$128.4k", "+12.4%", false],
    ["Sessions", "48,291", "+3.1%", false],
    ["Churn", "2.8%", "-0.4%", true],
  ] as const;
  const rows = [
    ["Northwind", "Studio", "$18,420", "Paid"],
    ["Acme Radio", "Team", "$12,080", "Paid"],
    ["Harbor Co", "Team", "$9,640", "Review"],
    ["Kepler", "Free", "$6,210", "Trial"],
  ];

  return svg(`
    <defs>
      <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${chart}" stop-opacity="${after ? 0.32 : 0.22}"/>
        <stop offset="100%" stop-color="${chart}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="${page}"/>
    <rect x="20" y="16" width="164" height="468" rx="${radius}" fill="${side}" stroke="${line}" stroke-width="1"/>
    <rect x="40" y="36" width="22" height="22" rx="${after ? 7 : 3}" fill="${active}"/>
    <text x="72" y="53" fill="${ink}" font-size="15" font-weight="700">Lumen</text>
    ${["Overview", "Revenue", "Cohorts", "Alerts"]
      .map((label, index) => {
        const y = 84 + index * 44;
        const on = index === 0;
        return `${on ? `<rect x="32" y="${y}" width="140" height="36" rx="${after ? 12 : 4}" fill="${after ? "#eef6ff" : "rgba(255,255,255,0.06)"}"/>` : ""}
          <circle cx="52" cy="${y + 18}" r="4" fill="${on ? (after ? "#0994f4" : "#f4f6f8") : mute}"/>
          <text x="68" y="${y + 23}" fill="${on ? ink : mute}" font-size="13" font-weight="${on ? 700 : 560}">${label}</text>`;
      })
      .join("")}
    <circle cx="48" cy="446" r="14" fill="${after ? "#dbeafe" : "#2a3140"}"/>
    <text x="48" y="450" text-anchor="middle" fill="${after ? "#093f92" : "#f4f6f8"}" font-size="11" font-weight="700">AC</text>
    <text x="70" y="442" fill="${ink}" font-size="12" font-weight="650">A. Chen</text>
    <text x="70" y="458" fill="${mute}" font-size="11">Admin</text>

    ${kpis
      .map(([label, value, delta, warn], index) => {
        const x = 204 + index * 192;
        const deltaBg = warn && !after ? "rgba(240,82,82,0.18)" : goodBg;
        const deltaInk = warn && !after ? "#f05252" : good;
        return `<rect x="${x}" y="16" width="180" height="118" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
          <text x="${x + 18}" y="42" fill="${mute}" font-size="12" font-weight="600">${label}</text>
          <text x="${x + 18}" y="78" fill="${ink}" font-size="28" font-weight="680" letter-spacing="-0.8">${value}</text>
          <rect x="${x + 18}" y="92" width="64" height="22" rx="11" fill="${deltaBg}"/>
          <text x="${x + 50}" y="107" text-anchor="middle" fill="${deltaInk}" font-size="11" font-weight="700">${delta}</text>`;
      })
      .join("")}

    <rect x="204" y="150" width="572" height="172" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
    <text x="224" y="178" fill="${ink}" font-size="15" font-weight="700">Revenue, 30 days</text>
    <text x="748" y="178" text-anchor="end" fill="${mute}" font-size="12">Updated 09:41</text>
    ${[0, 1, 2, 3]
      .map((index) => {
        const y = 196 + index * 26;
        return `<line x1="224" y1="${y}" x2="752" y2="${y}" stroke="${faint}" stroke-width="1"/>`;
      })
      .join("")}
    <g transform="translate(224 196)">
      <path d="M0 92 C70 88 120 96 180 58 C250 14 310 40 380 30 C450 20 490 42 528 16 L528 104 L0 104 Z" fill="url(#dash-area)"/>
      <path d="M0 92 C70 88 120 96 180 58 C250 14 310 40 380 30 C450 20 490 42 528 16" fill="none" stroke="${chart}" stroke-width="2.75" stroke-linecap="round"/>
      <circle cx="380" cy="30" r="5" fill="${card}" stroke="${chart}" stroke-width="2.5"/>
    </g>

    <rect x="204" y="338" width="572" height="146" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
    <text x="224" y="364" fill="${mute}" font-size="11" font-weight="700" letter-spacing="0.8">CUSTOMER</text>
    <text x="430" y="364" fill="${mute}" font-size="11" font-weight="700" letter-spacing="0.8">PLAN</text>
    <text x="560" y="364" fill="${mute}" font-size="11" font-weight="700" letter-spacing="0.8">AMOUNT</text>
    <text x="690" y="364" fill="${mute}" font-size="11" font-weight="700" letter-spacing="0.8">STATUS</text>
    ${rows
      .map(([name, plan, amount, status], index) => {
        const y = 388 + index * 22;
        const review = status !== "Paid";
        const pillFill = review ? (after ? "rgba(9,63,146,0.08)" : "rgba(255,255,255,0.08)") : goodBg;
        const pillInk = review ? (after ? "#093f92" : "#d5dbe3") : good;
        return `<text x="224" y="${y}" fill="${ink}" font-size="13" font-weight="620">${name}</text>
          <text x="430" y="${y}" fill="${mute}" font-size="13">${plan}</text>
          <text x="560" y="${y}" fill="${ink}" font-size="13" font-family="${MONO}">${amount}</text>
          <rect x="690" y="${y - 13}" width="58" height="18" rx="9" fill="${pillFill}"/>
          <text x="719" y="${y}" text-anchor="middle" fill="${pillInk}" font-size="11" font-weight="700">${status}</text>`;
      })
      .join("")}
  `);
}

function cloud(cx: number, cy: number, scale: number, fill: string, opacity: number): string {
  const s = scale;
  return `<g fill="${fill}" opacity="${opacity}">
    <ellipse cx="${cx}" cy="${cy + 4 * s}" rx="${58 * s}" ry="${22 * s}"/>
    <ellipse cx="${cx - 36 * s}" cy="${cy + 8 * s}" rx="${36 * s}" ry="${18 * s}"/>
    <ellipse cx="${cx + 38 * s}" cy="${cy + 7 * s}" rx="${38 * s}" ry="${19 * s}"/>
    <ellipse cx="${cx + 4 * s}" cy="${cy - 12 * s}" rx="${30 * s}" ry="${18 * s}"/>
    <ellipse cx="${cx - 16 * s}" cy="${cy - 6 * s}" rx="${24 * s}" ry="${14 * s}"/>
  </g>`;
}

function photoScene(after: boolean): string {
  const sky = after
    ? `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#08275f"/>
        <stop offset="26%" stop-color="#0a5cbc"/>
        <stop offset="52%" stop-color="#1494ea"/>
        <stop offset="76%" stop-color="#f2d7a4"/>
        <stop offset="100%" stop-color="#f8e7c8"/>
      </linearGradient>
      <radialGradient id="sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fffaf0"/>
        <stop offset="35%" stop-color="#ffe3a3" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#ffe3a3" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8fd0f2"/>
        <stop offset="22%" stop-color="#1b86d4"/>
        <stop offset="100%" stop-color="#08356f"/>
      </linearGradient>`
    : `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8e939b"/>
        <stop offset="58%" stop-color="#c4c7cd"/>
        <stop offset="100%" stop-color="#dddfe3"/>
      </linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#b7bcc3"/>
        <stop offset="100%" stop-color="#8b919a"/>
      </linearGradient>`;

  const cloudFill = after ? "#ffffff" : "#e6e8eb";
  const cloudOpacity = after ? 0.95 : 0.7;
  const far = after ? "#8eafd4" : "#b4b8be";
  const mid = after ? "#6f8fbf" : "#a3a8b0";
  const sand = after ? "#e7c48a" : "#a8a49c";
  const sandDeep = after ? "#c9965a" : "#8f8c86";
  const grass = after ? "#3f6d4e" : "#7d828a";
  const tower = after ? "#f7f4ee" : "#d5d8dd";
  const roof = after ? "#d24b4b" : "#6d737c";
  const lamp = after ? "#ffe08a" : "#c5c8ce";
  const boat = after ? "#243755" : "#5e646c";
  const sail = after ? "#ffffff" : "#eceff2";
  const bird = after ? "#17315c" : "#5c636c";
  const glint = after ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.28)";

  return svg(`
    <defs>${sky}</defs>
    <rect width="800" height="500" fill="url(#sky)"/>
    ${after ? `<circle cx="168" cy="118" r="92" fill="url(#sun)"/><circle cx="168" cy="118" r="26" fill="#fffaf0"/>` : `<circle cx="168" cy="118" r="26" fill="#d8dbe0"/>`}
    ${cloud(340, 78, 1.2, cloudFill, cloudOpacity)}
    ${cloud(575, 128, 0.82, cloudFill, after ? 0.92 : 0.8)}
    ${cloud(470, 168, 0.48, cloudFill, after ? 0.88 : 0.72)}
    <path d="M0 332 C70 300 130 318 210 286 C290 254 340 292 430 268 C520 244 575 286 660 252 C730 226 770 248 800 236 L800 348 L0 348 Z" fill="${far}"/>
    <path d="M0 360 C90 332 150 356 240 334 C340 308 390 348 490 356 C560 362 600 330 660 346 C730 360 770 348 800 352 L800 390 L0 390 Z" fill="${mid}"/>
    <rect x="0" y="348" width="800" height="152" fill="url(#sea)"/>
    <path d="M0 500 L0 402 C90 384 150 430 240 408 C340 384 400 446 510 438 C590 432 615 372 648 332 C678 296 724 346 786 360 L800 366 L800 500 Z" fill="${sand}"/>
    <path d="M470 438 C530 430 590 400 648 348 C610 390 560 430 500 446 Z" fill="${sandDeep}" fill-opacity="0.45"/>
    <path d="M0 470 C120 456 180 478 300 462 C430 444 500 470 640 456 C710 448 760 462 800 454 L800 500 L0 500 Z" fill="${sandDeep}" fill-opacity="${after ? 0.35 : 0.2}"/>
    <path d="M52 456 C78 444 96 450 126 440" fill="none" stroke="${grass}" stroke-width="3" stroke-linecap="round"/>
    <path d="M64 470 C90 458 108 464 140 454" fill="none" stroke="${grass}" stroke-width="2" stroke-linecap="round"/>

    <g>
      <rect x="632" y="252" width="20" height="78" fill="${tower}"/>
      <rect x="624" y="326" width="36" height="10" rx="1" fill="${tower}"/>
      <rect x="634" y="244" width="16" height="10" rx="1" fill="${lamp}"/>
      <polygon points="624,250 660,250 642,230" fill="${roof}"/>
      <rect x="637" y="268" width="10" height="7" fill="${after ? "#8fd0f2" : "#b7bcc4"}"/>
      <rect x="637" y="284" width="10" height="7" fill="${after ? "#8fd0f2" : "#b7bcc4"}"/>
      <rect x="637" y="300" width="10" height="7" fill="${after ? "#8fd0f2" : "#b7bcc4"}"/>
      <rect x="638" y="336" width="8" height="14" fill="${roof}"/>
    </g>
    <g fill="${glint}">
      <rect x="636" y="392" width="10" height="4" rx="2"/>
      <rect x="626" y="408" width="28" height="3" rx="1.5" fill-opacity="0.7"/>
      <rect x="180" y="400" width="70" height="4" rx="2"/>
      <rect x="210" y="424" width="110" height="3" rx="1.5"/>
      <rect x="360" y="390" width="46" height="3" rx="1.5"/>
    </g>
    <g fill="${boat}">
      <path d="M188 386 h36 l-6 8 h-24 z"/>
      <rect x="204" y="352" width="2" height="36"/>
    </g>
    <path d="M206 354 l22 30 h-22 z" fill="${sail}"/>
    <path d="M78 96 l10 6 l10 -6" fill="none" stroke="${bird}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M430 64 l8 5 l8 -5" fill="none" stroke="${bird}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M700 150 l9 5 l9 -5" fill="none" stroke="${bird}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  `);
}

function brandScene(after: boolean): string {
  const paper = after ? "#ffffff" : "#f6f1e6";
  const ink = after ? "#243755" : "#243755";
  const guide = after ? "rgba(36,55,85,0)" : "rgba(36,55,85,0.28)";
  const note = after ? "rgba(36,55,85,0.45)" : "rgba(36,55,85,0.55)";

  return svg(`
    <defs>
      <linearGradient id="mark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#093f92"/>
        <stop offset="100%" stop-color="#28b5fc"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="42%" r="50%">
        <stop offset="0%" stop-color="#9adcf8" stop-opacity="${after ? 0.55 : 0}"/>
        <stop offset="100%" stop-color="#9adcf8" stop-opacity="0"/>
      </radialGradient>
      <filter id="mark-shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#093f92" flood-opacity="${after ? 0.18 : 0}"/>
      </filter>
    </defs>
    <rect width="800" height="500" fill="${paper}"/>
    ${after ? "" : `<g stroke="${guide}" stroke-width="1" fill="none">
      ${Array.from({ length: 17 }, (_, index) => `<line x1="${160 + index * 30}" y1="70" x2="${160 + index * 30}" y2="390"/>`).join("")}
      ${Array.from({ length: 11 }, (_, index) => `<line x1="160" y1="${70 + index * 30}" x2="640" y2="${70 + index * 30}"/>`).join("")}
    </g>`}
    <circle cx="400" cy="230" r="210" fill="url(#glow)"/>
    <g stroke="${guide}" fill="none" stroke-dasharray="${after ? "0" : "5 6"}">
      <line x1="80" y1="230" x2="720" y2="230"/>
      <line x1="400" y1="36" x2="400" y2="430"/>
      <circle cx="400" cy="230" r="108"/>
      <circle cx="400" cy="230" r="36"/>
    </g>
    ${after ? "" : `<g stroke="${guide}" fill="none" stroke-width="1.25">
      <path d="M150 78 h18 M150 78 v18 M650 78 h-18 M650 78 v18 M150 392 h18 M150 392 v-18 M650 392 h-18 M650 392 v-18"/>
    </g>`}
    <g filter="url(#mark-shadow)">
      <rect x="292" y="122" width="216" height="216" rx="60" fill="${after ? "url(#mark)" : "none"}" stroke="${after ? "rgba(36,55,85,0.16)" : ink}" stroke-width="${after ? 1.5 : 1.75}"/>
      ${after ? `<path d="M401 123 H449 A59 59 0 0 1 507 181 V279 A59 59 0 0 1 449 337 H401 Z" fill="#ffffff"/>` : ""}
      ${
        after
          ? `<rect x="390" y="154" width="8" height="48" rx="4" fill="#ffffff"/>
             <rect x="402" y="258" width="8" height="50" rx="4" fill="#093f92"/>`
          : `<line x1="400" y1="150" x2="400" y2="202" stroke="${ink}" stroke-width="1.25"/>
             <line x1="400" y1="258" x2="400" y2="310" stroke="${ink}" stroke-width="1.25"/>`
      }
      <circle cx="400" cy="230" r="28" fill="${after ? "#ffffff" : "none"}" stroke="${after ? "#093f92" : ink}" stroke-width="${after ? 8 : 1.75}"/>
    </g>
    <text x="400" y="430" text-anchor="middle" fill="${ink}" font-size="22" font-weight="680" letter-spacing="7">COMPAIR</text>
    <text x="168" y="58" fill="${note}" font-size="12" font-family="${MONO}" letter-spacing="1.2">${after ? "FIG. 04   FINAL" : "FIG. 04   GRID 08"}</text>
    <text x="632" y="58" text-anchor="end" fill="${note}" font-size="12" font-family="${MONO}" letter-spacing="1.2">${after ? "REV 12" : "REV 04"}</text>
  `);
}

function mobileScene(after: boolean): string {
  const page = after ? "url(#app-sky)" : "#e6e8ec";
  const ink = after ? "#243755" : "#98a2b3";
  const mute = after ? "rgba(36,55,85,0.55)" : "#c5cad3";
  const card = after ? "#ffffff" : "none";
  const line = after ? "rgba(36,55,85,0.1)" : "#c5cad3";
  const radius = after ? 18 : 8;
  const bezel = after ? "#101828" : "#9aa3af";

  return svg(`
    <defs>
      <linearGradient id="app-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d7f0f8"/>
        <stop offset="55%" stop-color="#eef6f8"/>
        <stop offset="100%" stop-color="#f3f3f3"/>
      </linearGradient>
      <linearGradient id="app-card" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#093f92"/>
        <stop offset="100%" stop-color="#28b5fc"/>
      </linearGradient>
      <filter id="phone-shadow" x="-40%" y="-20%" width="180%" height="150%">
        <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#093f92" flood-opacity="${after ? 0.16 : 0}"/>
      </filter>
    </defs>
    <rect width="800" height="500" fill="${page}"/>
    ${after ? `<circle cx="140" cy="420" r="90" fill="#ffffff" fill-opacity="0.45"/><circle cx="680" cy="90" r="70" fill="#ffffff" fill-opacity="0.7"/>` : ""}
    <g filter="url(#phone-shadow)">
      <rect x="268" y="24" width="264" height="452" rx="40" fill="${bezel}"/>
      <rect x="278" y="34" width="244" height="432" rx="32" fill="${after ? "#f7f8fa" : "#fbfbfc"}"/>
    </g>
    <rect x="362" y="44" width="76" height="16" rx="8" fill="${bezel}"/>
    <text x="296" y="78" fill="${after ? ink : "#b0b7c3"}" font-size="12" font-weight="700">9:41</text>
    <circle cx="470" cy="74" r="3" fill="${after ? ink : "#b0b7c3"}"/>
    <circle cx="480" cy="74" r="3" fill="${after ? ink : "#b0b7c3"}"/>
    <rect x="490" y="70" width="16" height="8" rx="2" fill="none" stroke="${after ? ink : "#b0b7c3"}" stroke-width="1"/>

    <rect x="294" y="96" width="212" height="132" rx="${after ? 22 : 10}" fill="${after ? "url(#app-card)" : "none"}" stroke="${line}" stroke-width="${after ? 0 : 1.5}"/>
    ${
      after
        ? `<text x="312" y="128" fill="rgba(255,255,255,0.8)" font-size="12" font-weight="600">Available</text>
           <text x="312" y="164" fill="#ffffff" font-size="28" font-weight="680" letter-spacing="-0.8">$2,480</text>
           <text x="312" y="192" fill="#c8f3ff" font-size="13">Lumen Cash</text>
           <circle cx="474" cy="128" r="14" fill="rgba(255,255,255,0.2)"/>
           <path d="M468 128h12M474 122v12" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>`
        : `<line x1="294" y1="96" x2="506" y2="228" stroke="${line}" stroke-width="1.25"/>
           <line x1="506" y1="96" x2="294" y2="228" stroke="${line}" stroke-width="1.25"/>
           <rect x="318" y="146" width="92" height="10" rx="5" fill="${mute}"/>
           <rect x="318" y="166" width="64" height="8" rx="4" fill="${line}"/>`
    }

    <rect x="294" y="244" width="100" height="78" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
    <rect x="406" y="244" width="100" height="78" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
    ${
      after
        ? `<circle cx="318" cy="270" r="6" fill="#12b76a"/>
           <text x="332" y="274" fill="${ink}" font-size="13" font-weight="700">Send</text>
           <text x="310" y="300" fill="${mute}" font-size="12">$240 today</text>
           <circle cx="430" cy="270" r="6" fill="#0994f4"/>
           <text x="444" y="274" fill="${ink}" font-size="13" font-weight="700">Request</text>
           <text x="422" y="300" fill="${mute}" font-size="12">3 waiting</text>`
        : `<rect x="308" y="266" width="54" height="8" rx="4" fill="${mute}"/>
           <rect x="308" y="284" width="72" height="8" rx="4" fill="${line}"/>
           <rect x="420" y="266" width="54" height="8" rx="4" fill="${mute}"/>
           <rect x="420" y="284" width="72" height="8" rx="4" fill="${line}"/>`
    }

    <rect x="294" y="338" width="212" height="52" rx="${radius}" fill="${card}" stroke="${line}" stroke-width="1"/>
    ${
      after
        ? `<circle cx="320" cy="364" r="14" fill="#e7f3ff"/>
           <text x="320" y="368" text-anchor="middle" fill="#093f92" font-size="11" font-weight="700">N</text>
           <text x="346" y="360" fill="${ink}" font-size="13" font-weight="700">Northwind</text>
           <text x="346" y="378" fill="${mute}" font-size="12">Invoice paid</text>
           <text x="486" y="368" text-anchor="end" fill="${ink}" font-size="13" font-weight="700">+$860</text>`
        : `<circle cx="320" cy="364" r="14" fill="none" stroke="${line}" stroke-width="1.25"/>
           <rect x="346" y="354" width="80" height="8" rx="4" fill="${mute}"/>
           <rect x="346" y="370" width="56" height="8" rx="4" fill="${line}"/>
           <rect x="446" y="358" width="42" height="8" rx="4" fill="${mute}"/>`
    }

    <rect x="294" y="406" width="212" height="44" rx="${after ? 22 : 8}" fill="${after ? "#161616" : "none"}" stroke="${after ? "none" : line}" stroke-width="1.5"/>
    <text x="400" y="433" text-anchor="middle" fill="${after ? "#ffffff" : "#98a2b3"}" font-size="14" font-weight="700">Continue</text>
  `);
}

export const SCENES: readonly SceneSpec[] = [
  {
    id: "hero",
    title: "Landing Revamp",
    category: "Web UI",
    summary: "Atmospheric daylight hero replacing a cramped legacy SaaS header.",
    beforeLabel: "Legacy SaaS",
    afterLabel: "Daylight UI",
    beforeUrl: svgToDataUrl(heroScene(false)),
    afterUrl: svgToDataUrl(heroScene(true)),
  },
  {
    id: "dashboard",
    title: "Analytics UI",
    category: "Product",
    summary: "Calm white bento telemetry replacing a dense dark-table view.",
    beforeLabel: "Dense Table",
    afterLabel: "Calm Telemetry",
    beforeUrl: svgToDataUrl(dashboardScene(false)),
    afterUrl: svgToDataUrl(dashboardScene(true)),
  },
  {
    id: "photo",
    title: "Daylight Grade",
    category: "Color",
    summary: "Flat overcast RAW coastal scene graded into luminous daylight.",
    beforeLabel: "Flat RAW",
    afterLabel: "Vivid Sky",
    beforeUrl: svgToDataUrl(photoScene(false)),
    afterUrl: svgToDataUrl(photoScene(true)),
  },
  {
    id: "brand",
    title: "Identity System",
    category: "Brand",
    summary: "Geometric construction grid refined into a polished brand mark.",
    beforeLabel: "Grid Sketch",
    afterLabel: "Final Mark",
    beforeUrl: svgToDataUrl(brandScene(false)),
    afterUrl: svgToDataUrl(brandScene(true)),
  },
  {
    id: "mobile",
    title: "App Showcase",
    category: "Mobile",
    summary: "Low-fidelity mobile wireframe elevated into a shipped iOS card.",
    beforeLabel: "Wireframe",
    afterLabel: "Shipped UI",
    beforeUrl: svgToDataUrl(mobileScene(false)),
    afterUrl: svgToDataUrl(mobileScene(true)),
  },
];

export const SCENE_MAP: Record<SceneId, SceneSpec> = Object.fromEntries(
  SCENES.map((scene) => [scene.id, scene]),
) as Record<SceneId, SceneSpec>;
