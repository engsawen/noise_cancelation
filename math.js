Claude finished the response

presentations/assignments focused on the practical applications of Fourier Series and Fourier Transform.)) this is what my teacher asked for and i need to prepare a presentation for it and i cannot find any content or websitee that i can practically show its implementation i had an i idea tomake it about (noise cancelation or MRI scan)but couldont find enough infos to show the functions and so onn and thats so urgent i really have to done it till tonight
7:08 PM
Viewed 2 files

Great, I have everything I need. Let me build you a comprehensive, polished presentation on Noise Cancellation using Fourier Series & Transform — this is the perfect topic because it has clear math, real-world relevance, and visual diagrams.
Ran 2 commands, created a file
Done

howw to run it and look it
7:15 PM
You are out of free messages until 12:00 AM
Upgrade

howw to run it and look it
Claude is AI and can make mistakes. Please double-check responses.
Fourier presentation · JS
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const { FaWaveSquare, FaHeadphones, FaBrain, FaMusic, FaMicrophone, FaCheckCircle, FaCog } = require("react-icons/fa");
const { MdGraphicEq, MdCancel, MdTimeline } = require("react-icons/md");
 
// ── Color palette: deep navy / teal / gold ──────────────────────
const C = {
  navy:    "0A1628",
  navyMid: "0D2137",
  teal:    "00C9A7",
  tealDim: "009E85",
  gold:    "F5C842",
  white:   "FFFFFF",
  light:   "E8F4F8",
  gray:    "8EAFC2",
  grayDim: "3A5470",
  orange:  "F97316",
  red:     "EF4444",
  green:   "22C55E",
};
 
// Icon helper
async function iconPng(IconComp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComp, { color: `#${color}`, size: String(size) })
  );
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
 
// Sine wave SVG path helper
function sinePathD(cx, cy, amp, freq, phase, pts, step) {
  let d = "";
  for (let i = 0; i < pts; i++) {
    const x = i * step;
    const y = cy - amp * Math.sin(freq * i + phase);
    d += (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1) + " ";
  }
  return d.trim();
}
 
// Generate wave SVG as base64 PNG
async function waveSvgPng(w, h, waves, bgColor = null) {
  let svgLines = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">`;
  if (bgColor) svgLines += `<rect width="${w}" height="${h}" fill="${bgColor}"/>`;
  for (const wv of waves) {
    const d = sinePathD(0, wv.cy, wv.amp, wv.freq, wv.phase || 0, wv.pts || 200, wv.step || (w / 199));
    svgLines += `<path d="${d}" fill="none" stroke="${wv.color}" stroke-width="${wv.width || 2}" ${wv.dash ? `stroke-dasharray="${wv.dash}"` : ""}/>`;
  }
  if (waves[0]?.label) {
    for (const wv of waves) {
      if (wv.label) svgLines += `<text x="${wv.lx||10}" y="${wv.ly||20}" fill="${wv.color}" font-size="18" font-family="Arial">${wv.label}</text>`;
    }
  }
  svgLines += "</svg>";
  return "image/png;base64," + (await sharp(Buffer.from(svgLines)).png().toBuffer()).toString("base64");
}
 
// Fourier partial sums square wave SVG
async function fourierSumPng(w, h, terms) {
  const cy = h / 2, amp = h * 0.38, step = w / 399;
  let paths = "";
  // individual harmonics faint
  for (let k = 0; k < Math.min(terms, 5); k++) {
    const n = 2 * k + 1;
    let d = "";
    for (let i = 0; i < 400; i++) {
      const x = i * step;
      const y = cy - (amp / n) * Math.sin(n * 2 * Math.PI * i / 399 * 2);
      d += (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1) + " ";
    }
    paths += `<path d="${d}" fill="none" stroke="#00C9A7" stroke-width="1" opacity="0.3"/>`;
  }
  // sum
  let d2 = "";
  for (let i = 0; i < 400; i++) {
    const x = i * step;
    let y = cy;
    for (let k = 0; k < terms; k++) {
      const n = 2 * k + 1;
      y -= (4 * amp / Math.PI) / n * Math.sin(n * 2 * Math.PI * i / 399 * 2);
    }
    d2 += (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1) + " ";
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="${w}" height="${h}" fill="#0A1628"/>
    <line x1="0" y1="${cy}" x2="${w}" y2="${cy}" stroke="#3A5470" stroke-width="1"/>
    ${paths}
    <path d="${d2}" fill="none" stroke="#F5C842" stroke-width="2.5"/>
    <text x="10" y="22" fill="#8EAFC2" font-size="14" font-family="Arial">n = ${terms} term${terms>1?"s":""}</text>
  </svg>`;
  return "image/png;base64," + (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64");
}
 
// Frequency spectrum bar chart SVG
async function spectrumPng(w, h, freqs, amps, color, label) {
  const padL = 40, padB = 30, padT = 20, padR = 20;
  const bw = (w - padL - padR) / freqs.length;
  const maxA = Math.max(...amps);
  let bars = "";
  for (let i = 0; i < freqs.length; i++) {
    const bh = ((h - padT - padB) * amps[i]) / maxA;
    const x = padL + i * bw + bw * 0.1;
    const y = h - padB - bh;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw*0.8).toFixed(1)}" height="${bh.toFixed(1)}" fill="${color}" rx="2"/>`;
    bars += `<text x="${(x+bw*0.4).toFixed(1)}" y="${(h-padB+14).toFixed(1)}" fill="#8EAFC2" font-size="11" text-anchor="middle" font-family="Arial">${freqs[i]}</text>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="${w}" height="${h}" fill="#0A1628"/>
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h-padB}" stroke="#3A5470" stroke-width="1"/>
    <line x1="${padL}" y1="${h-padB}" x2="${w-padR}" y2="${h-padB}" stroke="#3A5470" stroke-width="1"/>
    ${bars}
    <text x="${w/2}" y="${h-2}" fill="#8EAFC2" font-size="12" text-anchor="middle" font-family="Arial">Frequency (Hz)</text>
    ${label ? `<text x="${padL+10}" y="14" fill="#8EAFC2" font-size="13" font-family="Arial">${label}</text>` : ""}
  </svg>`;
  return "image/png;base64," + (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64");
}
 
async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.title = "Fourier Series & Transform: Noise Cancellation";
 
  // Pre-render icons
  const icWave = await iconPng(FaWaveSquare, C.teal);
  const icHead = await iconPng(FaHeadphones, C.gold);
  const icBrain = await iconPng(FaBrain, C.orange);
  const icMic  = await iconPng(FaMicrophone, C.teal);
  const icCheck= await iconPng(FaCheckCircle, C.green);
  const icCog  = await iconPng(FaCog, C.gray);
  const icMusic= await iconPng(FaMusic, C.gold);
  const icEq   = await iconPng(MdGraphicEq, C.teal);
 
  // Pre-render waveforms
  const w600 = 600, h160 = 160;
 
  // Original noisy signal (sum of clean + noise)
  const noisyPng = await waveSvgPng(w600, h160, [
    { cy: h160/2, amp: 50, freq: 0.08, phase: 0, pts: 600, step: 1, color: "#8EAFC2", width: 1.5 },
    { cy: h160/2, amp: 18, freq: 0.31, phase: 1.2, pts: 600, step: 1, color: "#EF4444", width: 1 },
    { cy: h160/2, amp: 12, freq: 0.55, phase: 0.5, pts: 600, step: 1, color: "#F97316", width: 1 },
  ], "#0A1628");
 
  // Clean signal
  const cleanPng = await waveSvgPng(w600, h160, [
    { cy: h160/2, amp: 50, freq: 0.08, phase: 0, pts: 600, step: 1, color: "#22C55E", width: 2.5 },
  ], "#0A1628");
 
  // Anti-noise
  const antiPng = await waveSvgPng(w600, h160, [
    { cy: h160/2, amp: 30, freq: 0.31, phase: 1.2 + Math.PI, pts: 600, step: 1, color: "#EF4444", width: 2 },
    { cy: h160/2, amp: 20, freq: 0.55, phase: 0.5 + Math.PI, pts: 600, step: 1, color: "#F97316", width: 1.5 },
  ], "#0A1628");
 
  // Fourier sums (1, 3, 7 terms)
  const fs1 = await fourierSumPng(560, 200, 1);
  const fs3 = await fourierSumPng(560, 200, 3);
  const fs9 = await fourierSumPng(560, 200, 9);
 
  // Spectra
  const noisySpec = await spectrumPng(500, 200,
    ["60","120","240","480","960","1k2","2k4","4k8"],
    [95, 30, 85, 15, 70, 45, 60, 25], "#00C9A7", "Noisy Signal Spectrum");
  const filtSpec = await spectrumPng(500, 200,
    ["60","120","240","480","960","1k2","2k4","4k8"],
    [95, 3,  85, 2,  5,  2,  5,  2], "#22C55E", "After Noise Removal");
 
  // ── helpers ─────────────────────────────────────────────────────
  const titleStyle = { fontFace: "Trebuchet MS", color: C.white, bold: true };
  const bodyStyle  = { fontFace: "Calibri", color: C.light };
 
  function darkSlide() {
    const s = pres.addSlide();
    s.background = { color: C.navy };
    return s;
  }
  function midSlide() {
    const s = pres.addSlide();
    s.background = { color: C.navyMid };
    return s;
  }
  function addTopBar(slide, color = C.teal) {
    slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.07, fill: { color }, line: { color, width: 0 } });
  }
  function addTitle(slide, txt, y = 0.22, size = 30) {
    slide.addText(txt, { x: 0.45, y, w: 9.1, h: 0.6, ...titleStyle, fontSize: size, margin: 0 });
  }
  function addSubtitle(slide, txt, y = 0.85, color = C.teal) {
    slide.addText(txt, { x: 0.45, y, w: 9.1, h: 0.28, fontFace: "Calibri", fontSize: 13, color, margin: 0, italic: true });
  }
  function sectionLabel(slide, txt) {
    slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.2, w: 10, h: 0.425, fill: { color: C.grayDim }, line: { color: C.grayDim } });
    slide.addText(txt, { x: 0.3, y: 5.23, w: 9.4, h: 0.35, fontFace: "Calibri", fontSize: 11, color: C.gray, margin: 0 });
  }
  function card(slide, x, y, w, h, fillColor = C.grayDim) {
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w, h, fill: { color: fillColor },
      line: { color: fillColor }, rectRadius: 0,
      shadow: { type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.25 }
    });
  }
 
  // ── SLIDE 1: Title ───────────────────────────────────────────────
  {
    const s = darkSlide();
    // Large background wave art
    const bgWave = await waveSvgPng(1000, 562, [
      { cy: 281, amp: 120, freq: 0.025, phase: 0, pts: 1000, step: 1, color: "#00C9A7", width: 2 },
      { cy: 281, amp: 60,  freq: 0.06,  phase: 1, pts: 1000, step: 1, color: "#F5C842", width: 1.2 },
      { cy: 281, amp: 40,  freq: 0.12,  phase: 2, pts: 1000, step: 1, color: "#0D2137", width: 1 },
    ]);
    s.addImage({ data: bgWave, x: 0, y: 0, w: 10, h: 5.625, transparency: 82 });
 
    // Left accent bar
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.18, h: 5.625, fill: { color: C.teal }, line: { color: C.teal } });
 
    // Gold dot cluster
    for (let i = 0; i < 5; i++) {
      s.addShape(pres.shapes.OVAL, { x: 0.35 + i * 0.18, y: 1.2, w: 0.08, h: 0.08, fill: { color: C.gold }, line: { color: C.gold } });
    }
 
    s.addText("Fourier Series &\nFourier Transform", {
      x: 0.45, y: 1.4, w: 6.8, h: 1.8,
      ...titleStyle, fontSize: 40, lineSpacingMultiple: 1.15, margin: 0
    });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.45, y: 3.22, w: 4.2, h: 0.05, fill: { color: C.teal }, line: { color: C.teal } });
    s.addText("Practical Application: Active Noise Cancellation", {
      x: 0.45, y: 3.35, w: 7.5, h: 0.5,
      fontFace: "Calibri", fontSize: 17, color: C.teal, margin: 0
    });
    s.addText("How mathematics silences the world around you", {
      x: 0.45, y: 3.9, w: 7.5, h: 0.4,
      fontFace: "Calibri", fontSize: 13, color: C.gray, italic: true, margin: 0
    });
 
    s.addImage({ data: icHead, x: 7.8, y: 1.3, w: 1.7, h: 1.7 });
  }
 
  // ── SLIDE 2: Outline ─────────────────────────────────────────────
  {
    const s = midSlide();
    addTopBar(s, C.gold);
    addTitle(s, "Presentation Outline", 0.22, 26);
    addSubtitle(s, "What we'll cover today", 0.87, C.gold);
 
    const items = [
      { n: "01", label: "What is a Fourier Series?",           sub: "Decomposing periodic signals into sines & cosines" },
      { n: "02", label: "Fourier Transform",                   sub: "Extending to non-periodic signals — the frequency domain" },
      { n: "03", label: "How Sound & Noise Work",              sub: "Sound as a wave — signal vs. noise" },
      { n: "04", label: "Active Noise Cancellation (ANC)",     sub: "The full pipeline from mic to anti-noise" },
      { n: "05", label: "Key Formulas & Worked Example",       sub: "DFT, inverse DFT, and a numeric demo" },
      { n: "06", label: "Real-World Applications",             sub: "Headphones, aviation, MRI, automotive" },
    ];
 
    items.forEach((item, i) => {
      const col = i < 3 ? 0 : 1;
      const row = i % 3;
      const x = 0.35 + col * 4.9;
      const y = 1.25 + row * 1.38;
      card(s, x, y, 4.55, 1.22, C.grayDim);
      // number badge
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.6, h: 1.22, fill: { color: C.teal }, line: { color: C.teal } });
      s.addText(item.n, { x: x + 0.02, y: y + 0.35, w: 0.56, h: 0.5, ...titleStyle, fontSize: 20, align: "center", margin: 0 });
      s.addText(item.label, { x: x + 0.72, y: y + 0.12, w: 3.7, h: 0.45, fontFace: "Trebuchet MS", fontSize: 13, bold: true, color: C.white, margin: 0 });
      s.addText(item.sub,   { x: x + 0.72, y: y + 0.58, w: 3.7, h: 0.55, fontFace: "Calibri", fontSize: 11, color: C.gray, margin: 0 });
    });
  }
 
  // ── SLIDE 3: Fourier Series — What & Why ─────────────────────────
  {
    const s = darkSlide();
    addTopBar(s, C.teal);
    addTitle(s, "What is a Fourier Series?", 0.22, 27);
    addSubtitle(s, "Any periodic signal can be written as a sum of sines and cosines", 0.87);
 
    // Formula box
    card(s, 0.35, 1.2, 5.6, 1.05, "132840");
    s.addText("f(x) = a₀/2  +  Σ [aₙ cos(nωx) + bₙ sin(nωx)]", {
      x: 0.45, y: 1.28, w: 5.4, h: 0.88,
      fontFace: "Courier New", fontSize: 14.5, color: C.gold, bold: true, align: "center", valign: "middle", margin: 0
    });
 
    // Coefficient cards
    const coeffs = [
      { label: "a₀", desc: "DC offset (average value)", formula: "= (2/T) ∫ f(x) dx" },
      { label: "aₙ", desc: "Cosine coefficients",         formula: "= (2/T) ∫ f(x) cos(nωx) dx" },
      { label: "bₙ", desc: "Sine coefficients",           formula: "= (2/T) ∫ f(x) sin(nωx) dx" },
    ];
    coeffs.forEach((c, i) => {
      const x = 0.35 + i * 1.95;
      card(s, x, 2.4, 1.8, 1.0, C.grayDim);
      s.addShape(pres.shapes.RECTANGLE, { x, y: 2.4, w: 1.8, h: 0.32, fill: { color: C.tealDim }, line: { color: C.tealDim } });
      s.addText(c.label, { x, y: 2.42, w: 1.8, h: 0.28, ...titleStyle, fontSize: 16, align: "center", margin: 0 });
      s.addText(c.desc,  { x: x+0.07, y: 2.75, w: 1.66, h: 0.3,  fontFace: "Calibri", fontSize: 10, color: C.light, margin: 0 });
      s.addText(c.formula, { x: x+0.07, y: 3.07, w: 1.66, h: 0.28, fontFace: "Courier New", fontSize: 9.5, color: C.teal, margin: 0 });
    });
 
    // Key insight
    card(s, 0.35, 3.58, 5.6, 0.88, "0D2137");
    s.addText("💡  Key Idea: ", { x: 0.5, y: 3.65, w: 1.5, h: 0.35, fontFace: "Calibri", fontSize: 12, bold: true, color: C.gold, margin: 0 });
    s.addText("No matter how complex a sound wave looks, it is simply a sum of pure\nsine waves — each with its own frequency, amplitude, and phase.", {
      x: 0.5, y: 3.98, w: 5.3, h: 0.44, fontFace: "Calibri", fontSize: 11, color: C.light, margin: 0
    });
 
    // Right: wave image
    s.addImage({ data: icWave, x: 6.8, y: 1.1, w: 2.8, h: 2.8, transparency: 20 });
    sectionLabel(s, "Section 1 of 6 — Fourier Series Foundation");
  }
 
  // ── SLIDE 4: Building Up a Square Wave ───────────────────────────
  {
    const s = darkSlide();
    addTopBar(s, C.teal);
    addTitle(s, "Building a Signal from Harmonics", 0.22, 27);
    addSubtitle(s, "Adding more terms → better approximation (square wave example)", 0.87);
 
    // Three Fourier sum images
    [[fs1, "1 term (fundamental)"], [fs3, "3 terms"], [fs9, "9 terms — nearly perfect"]].forEach(([img, lbl], i) => {
      const x = 0.3 + i * 3.22;
      card(s, x, 1.15, 3.05, 2.3, C.navyMid);
      s.addImage({ data: img, x: x + 0.05, y: 1.2, w: 2.95, h: 2.1 });
      s.addText(lbl, { x, y: 3.35, w: 3.05, h: 0.3, fontFace: "Calibri", fontSize: 11, color: C.teal, align: "center", margin: 0 });
    });
 
    // Bottom formula row
    card(s, 0.3, 3.75, 9.4, 1.0, "0D2137");
    s.addText("Square Wave Fourier Series:", { x: 0.5, y: 3.82, w: 3.0, h: 0.3, fontFace: "Calibri", fontSize: 12, bold: true, color: C.gold, margin: 0 });
    s.addText("f(x) = (4/π) × [ sin(x)/1  +  sin(3x)/3  +  sin(5x)/5  +  sin(7x)/7  + … ]", {
      x: 0.5, y: 4.13, w: 9.0, h: 0.5, fontFace: "Courier New", fontSize: 13.5, color: C.white, margin: 0
    });
    sectionLabel(s, "Section 1 of 6 — Fourier Series Foundation");
  }
 
  // ── SLIDE 5: Fourier Transform ────────────────────────────────────
  {
    const s = darkSlide();
    addTopBar(s, C.orange);
    addTitle(s, "The Fourier Transform", 0.22, 27);
    addSubtitle(s, "From time domain → frequency domain: see ALL frequencies at once", 0.87, C.orange);
 
    // Transform formula
    card(s, 0.35, 1.18, 9.3, 0.85, "132840");
    s.addText("F(ω) = ∫₋∞^∞  f(t) · e^(−jωt)  dt", {
      x: 0.35, y: 1.22, w: 9.3, h: 0.78, fontFace: "Courier New", fontSize: 18, color: C.gold, bold: true, align: "center", valign: "middle", margin: 0
    });
 
    // DFT formula (discrete)
    card(s, 0.35, 2.12, 9.3, 0.7, C.grayDim);
    s.addText("Discrete: X[k] = Σₙ x[n] · e^(−j2πkn/N)", {
      x: 0.35, y: 2.16, w: 9.3, h: 0.62, fontFace: "Courier New", fontSize: 14.5, color: C.teal, align: "center", valign: "middle", margin: 0
    });
 
    // Comparison table
    const rows = [
      ["Property", "Time Domain", "Frequency Domain"],
      ["Shows", "Signal vs time", "Signal vs frequency"],
      ["X-axis", "Seconds (t)", "Hertz (Hz)"],
      ["Y-axis", "Amplitude", "Magnitude"],
      ["Good for", "Seeing waveform shape", "Finding noise frequencies"],
    ];
    const colW = [2.2, 2.9, 3.9];
    rows.forEach((row, ri) => {
      row.forEach((cell, ci) => {
        const x = 0.35 + colW.slice(0, ci).reduce((a,b) => a+b, 0);
        const y = 2.95 + ri * 0.45;
        const isHeader = ri === 0;
        s.addShape(pres.shapes.RECTANGLE, { x, y, w: colW[ci], h: 0.45,
          fill: { color: isHeader ? C.tealDim : (ri % 2 === 0 ? C.navyMid : C.grayDim) },
          line: { color: C.grayDim, width: 0.5 }
        });
        s.addText(cell, { x: x+0.05, y: y+0.07, w: colW[ci]-0.1, h: 0.3,
          fontFace: "Calibri", fontSize: isHeader ? 11.5 : 11, bold: isHeader, color: isHeader ? C.white : C.light, margin: 0
        });
      });
    });
 
    sectionLabel(s, "Section 2 of 6 — Fourier Transform");
  }
 
  // ── SLIDE 6: How Noise Works ──────────────────────────────────────
  {
    const s = midSlide();
    addTopBar(s, C.red);
    addTitle(s, "How Sound & Noise Work", 0.22, 27);
    addSubtitle(s, "Sound is a pressure wave — noise is unwanted frequency components", 0.87, "#EF4444");
 
    // Noisy signal visual
    card(s, 0.35, 1.15, 9.3, 1.55, C.navy);
    s.addText("Noisy Signal (time domain) = Desired Audio  +  Noise", {
      x: 0.5, y: 1.2, w: 9.0, h: 0.3, fontFace: "Calibri", fontSize: 11, color: C.gray, margin: 0
    });
    s.addImage({ data: noisyPng, x: 0.4, y: 1.5, w: 9.2, h: 1.14 });
 
    // Legend
    const legend = [
      { color: C.gray,   lbl: "Clean audio (low freq)" },
      { color: C.red,    lbl: "Noise component 1 (high freq)" },
      { color: C.orange, lbl: "Noise component 2" },
    ];
    legend.forEach((l, i) => {
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5 + i * 3.1, y: 2.72, w: 0.28, h: 0.14, fill: { color: l.color }, line: { color: l.color } });
      s.addText(l.lbl, { x: 0.85 + i * 3.1, y: 2.68, w: 2.6, h: 0.22, fontFace: "Calibri", fontSize: 10, color: C.light, margin: 0 });
    });
 
    // Key fact cards
    const facts = [
      { icon: icMic,  title: "Noise Sources",    body: "Engines, HVAC, crowd chatter — typically 20–500 Hz range, repetitive and predictable" },
      { icon: icEq,   title: "Frequency Range",  body: "Human hearing: 20 Hz – 20 kHz. ANC targets low-frequency noise (<1 kHz) most effectively" },
      { icon: icCog,  title: "Why Fourier?",     body: "FT decomposes the mixed signal so we can identify which frequencies are noise vs. audio" },
    ];
    facts.forEach((f, i) => {
      const x = 0.35 + i * 3.22;
      card(s, x, 3.05, 3.05, 1.42, C.grayDim);
      s.addImage({ data: f.icon, x: x + 0.12, y: 3.1, w: 0.42, h: 0.42 });
      s.addText(f.title, { x: x + 0.6, y: 3.1, w: 2.35, h: 0.38, fontFace: "Trebuchet MS", fontSize: 12, bold: true, color: C.white, margin: 0 });
      s.addText(f.body, { x: x + 0.12, y: 3.55, w: 2.85, h: 0.85, fontFace: "Calibri", fontSize: 10.5, color: C.light, margin: 0 });
    });
 
    sectionLabel(s, "Section 3 of 6 — Sound & Noise Fundamentals");
  }
 
  // ── SLIDE 7: ANC Pipeline ─────────────────────────────────────────
  {
    const s = darkSlide();
    addTopBar(s, C.teal);
    addTitle(s, "Active Noise Cancellation: The Full Pipeline", 0.22, 26);
    addSubtitle(s, "From microphone input to silence — step by step", 0.87);
 
    const steps = [
      { n:"1", label:"Record", sub:"Feedforward mic picks up ambient noise signal n(t)", color: C.teal },
      { n:"2", label:"Sample", sub:"ADC samples at ≥44.1 kHz → discrete sequence x[n]", color: C.tealDim },
      { n:"3", label:"DFT", sub:"Fast Fourier Transform reveals noise frequencies X[k]", color: C.gold },
      { n:"4", label:"Filter", sub:"Identify & isolate noise components in freq. domain", color: C.orange },
      { n:"5", label:"Invert", sub:"Inverse DFT creates anti-noise signal ŷ(t) = −n(t)", color: "#EF4444" },
      { n:"6", label:"Play", sub:"Speaker emits anti-noise → destructive interference → silence", color: C.green },
    ];
 
    steps.forEach((step, i) => {
      const col = i < 3 ? 0 : 1;
      const row = i % 3;
      const x = 0.35 + col * 4.85;
      const y = 1.2 + row * 1.4;
      card(s, x, y, 4.55, 1.25, C.grayDim);
      // color side bar
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.55, h: 1.25, fill: { color: step.color }, line: { color: step.color } });
      s.addText(step.n, { x: x+0.02, y: y+0.38, w: 0.51, h: 0.5, ...titleStyle, fontSize: 22, align: "center", margin: 0 });
      s.addText(step.label, { x: x+0.68, y: y+0.12, w: 3.75, h: 0.38, fontFace: "Trebuchet MS", fontSize: 14, bold: true, color: C.white, margin: 0 });
      s.addText(step.sub, { x: x+0.68, y: y+0.52, w: 3.75, h: 0.65, fontFace: "Calibri", fontSize: 11, color: C.light, margin: 0 });
    });
 
    // Arrow between columns
    s.addShape(pres.shapes.LINE, { x: 4.95, y: 2.45, w: 0, h: 1.8,
      line: { color: C.gold, width: 2, dashType: "sysDash" } });
    s.addText("↓ then →", { x: 4.75, y: 3.1, w: 0.5, h: 0.3, fontFace: "Calibri", fontSize: 9, color: C.gold, margin: 0 });
 
    sectionLabel(s, "Section 4 of 6 — ANC Pipeline");
  }
 
  // ── SLIDE 8: Frequency Domain Visualization ───────────────────────
  {
    const s = darkSlide();
    addTopBar(s, C.gold);
    addTitle(s, "Frequency Domain: Before & After Noise Removal", 0.22, 26);
    addSubtitle(s, "The Fourier Transform shows exactly which frequencies to remove", 0.87, C.gold);
 
    // Before
    card(s, 0.35, 1.15, 4.6, 2.75, C.navyMid);
    s.addImage({ data: noisySpec, x: 0.4, y: 1.22, w: 4.5, h: 1.9 });
    s.addText("BEFORE — Noisy signal", { x: 0.4, y: 3.12, w: 4.5, h: 0.35, fontFace: "Calibri", fontSize: 11, bold: true, color: C.red, align: "center", margin: 0 });
    s.addText("High energy at noise frequencies (480, 960, 1200, 2400 Hz)", {
      x: 0.4, y: 3.45, w: 4.5, h: 0.4, fontFace: "Calibri", fontSize: 10, color: C.gray, align: "center", margin: 0
    });
 
    // After
    card(s, 5.1, 1.15, 4.6, 2.75, C.navyMid);
    s.addImage({ data: filtSpec, x: 5.15, y: 1.22, w: 4.5, h: 1.9 });
    s.addText("AFTER — Noise removed", { x: 5.15, y: 3.12, w: 4.5, h: 0.35, fontFace: "Calibri", fontSize: 11, bold: true, color: C.green, align: "center", margin: 0 });
    s.addText("Only desired audio frequencies remain — noise bands zeroed out", {
      x: 5.15, y: 3.45, w: 4.5, h: 0.4, fontFace: "Calibri", fontSize: 10, color: C.gray, align: "center", margin: 0
    });
 
    // Arrow
    s.addShape(pres.shapes.LINE, { x: 4.62, y: 2.55, w: 0.48, h: 0, line: { color: C.gold, width: 3 } });
    s.addText("→", { x: 4.63, y: 2.4, w: 0.46, h: 0.4, fontFace: "Arial", fontSize: 18, color: C.gold, align: "center", margin: 0 });
 
    sectionLabel(s, "Section 4 of 6 — Frequency Domain Analysis");
  }
 
  // ── SLIDE 9: Anti-Noise Math ──────────────────────────────────────
  {
    const s = darkSlide();
    addTopBar(s, C.red);
    addTitle(s, "The Math: Anti-Noise Generation", 0.22, 27);
    addSubtitle(s, "Destructive interference — cancellation at the point of listening", 0.87, "#EF4444");
 
    // Anti-noise wave
    card(s, 0.35, 1.15, 9.3, 1.45, C.navyMid);
    s.addText("Anti-Noise = Phase-Inverted Noise  →  Output ≈ Clean Audio", {
      x: 0.5, y: 1.2, w: 9.0, h: 0.28, fontFace: "Calibri", fontSize: 11, color: C.gray, margin: 0
    });
    s.addImage({ data: antiPng, x: 0.4, y: 1.46, w: 9.2, h: 1.06 });
 
    // Math steps
    const formulas = [
      { step: "Step 1", desc: "Record noise:  n(t) = A₁sin(ω₁t) + A₂sin(ω₂t) + …" },
      { step: "Step 2", desc: "Apply DFT:  N[k] = DFT{n(t)}  →  find amplitudes Aₖ and phases φₖ" },
      { step: "Step 3", desc: "Create anti-noise:  n̂(t) = −n(t) = A₁sin(ω₁t + π) + A₂sin(ω₂t + π) + …" },
      { step: "Step 4", desc: "Destructive interference:  n(t) + n̂(t) = 0  ✓" },
    ];
    formulas.forEach((f, i) => {
      const y = 2.75 + i * 0.67;
      card(s, 0.35, y, 9.3, 0.6, i % 2 === 0 ? C.grayDim : "0D2137");
      s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y, w: 1.0, h: 0.6, fill: { color: C.red }, line: { color: C.red } });
      s.addText(f.step, { x: 0.35, y: y+0.15, w: 1.0, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C.white, align: "center", margin: 0 });
      s.addText(f.desc, { x: 1.45, y: y+0.1, w: 8.1, h: 0.42, fontFace: "Courier New", fontSize: 12, color: C.light, margin: 0 });
    });
 
    sectionLabel(s, "Section 5 of 6 — Key Formulas");
  }
 
  // ── SLIDE 10: Worked Numeric Example ──────────────────────────────
  {
    const s = darkSlide();
    addTopBar(s, C.teal);
    addTitle(s, "Worked Example: DFT in 4 Samples", 0.22, 27);
    addSubtitle(s, "Smallest real calculation to see how frequencies are extracted", 0.87);
 
    // Input
    card(s, 0.35, 1.15, 4.5, 3.7, C.navyMid);
    s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 1.15, w: 4.5, h: 0.38, fill: { color: C.tealDim }, line: { color: C.tealDim } });
    s.addText("Input Signal  x[n]", { x: 0.4, y: 1.18, w: 4.4, h: 0.3, ...titleStyle, fontSize: 13, margin: 0 });
    const inputLines = [
      "x[0] = 1.0   (sample at t=0)",
      "x[1] = 0.0   (sample at t=T/4)",
      "x[2] = −1.0  (sample at t=T/2)",
      "x[3] = 0.0   (sample at t=3T/4)",
      "",
      "N = 4 samples",
      "Formula:",
      "X[k] = Σₙ x[n]·e^(−j2πkn/N)",
      "     = Σₙ x[n]·(cos−j·sin)",
    ];
    s.addText(inputLines.join("\n"), { x: 0.5, y: 1.6, w: 4.2, h: 3.1, fontFace: "Courier New", fontSize: 11.5, color: C.light, margin: 0 });
 
    // Output
    card(s, 5.0, 1.15, 4.65, 3.7, C.navyMid);
    s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 1.15, w: 4.65, h: 0.38, fill: { color: C.gold }, line: { color: C.gold } });
    s.addText("DFT Output  X[k]", { x: 5.05, y: 1.18, w: 4.55, h: 0.3, ...titleStyle, fontSize: 13, color: C.navy, margin: 0 });
    const outputLines = [
      "X[0] = 0   (DC component = 0)",
      "X[1] = 2   (fundamental freq!)",
      "X[2] = 0   (2nd harmonic = 0)",
      "X[3] = 2   (alias of fund.)",
      "",
      "→ Signal is a pure sine wave",
      "→ Frequency = 1/T (only k=1)",
      "→ No noise components found",
      "→ Inverse DFT → original x[n] ✓",
    ];
    s.addText(outputLines.join("\n"), { x: 5.1, y: 1.6, w: 4.45, h: 3.1, fontFace: "Courier New", fontSize: 11.5, color: C.light, margin: 0 });
 
    sectionLabel(s, "Section 5 of 6 — Worked Example");
  }
 
  // ── SLIDE 11: Real-World Applications ─────────────────────────────
  {
    const s = midSlide();
    addTopBar(s, C.gold);
    addTitle(s, "Real-World Applications", 0.22, 27);
    addSubtitle(s, "Fourier Transform powers noise cancellation across many industries", 0.87, C.gold);
 
    const apps = [
      { icon: icHead,  title: "ANC Headphones",  body: "Sony WH-1000XM, Bose QC — mics sample outside noise, DFT identifies it, anti-noise played via ear speakers in real-time (<1 ms latency)" },
      { icon: icBrain, title: "MRI Machines",     body: "MRI acquires k-space data (Fourier domain). Inverse 2D FT reconstructs the brain image. Noise filtering in k-space prevents image artifacts" },
      { icon: icMusic, title: "Aviation Cockpits",body: "Pilot headsets cancel engine drone (typically 50–400 Hz). Fourier filtering keeps voice communications clear during flight" },
      { icon: icCheck, title: "Automotive Cabins",body: "Road & engine noise reduced via microphones in headrests. FT analysis tunes the anti-noise to each vehicle's specific frequency signature" },
    ];
 
    apps.forEach((app, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 0.35 + col * 4.85;
      const y = 1.2 + row * 2.1;
      card(s, x, y, 4.6, 1.95, C.grayDim);
      s.addImage({ data: app.icon, x: x+0.18, y: y+0.2, w: 0.65, h: 0.65 });
      s.addText(app.title, { x: x+0.95, y: y+0.18, w: 3.55, h: 0.4, fontFace: "Trebuchet MS", fontSize: 14, bold: true, color: C.white, margin: 0 });
      s.addText(app.body, { x: x+0.18, y: y+0.9, w: 4.25, h: 0.98, fontFace: "Calibri", fontSize: 11, color: C.light, margin: 0 });
    });
 
    sectionLabel(s, "Section 6 of 6 — Applications");
  }
 
  // ── SLIDE 12: Summary & Conclusion ────────────────────────────────
  {
    const s = darkSlide();
    // bg wave art
    const bgW = await waveSvgPng(1000, 562, [
      { cy: 450, amp: 80, freq: 0.02, phase: 0.5, pts: 1000, step: 1, color: "#00C9A7", width: 2 },
    ]);
    s.addImage({ data: bgW, x: 0, y: 0, w: 10, h: 5.625, transparency: 88 });
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.18, h: 5.625, fill: { color: C.teal }, line: { color: C.teal } });
 
    addTitle(s, "Summary", 0.25, 30);
 
    const bullets = [
      { prefix: "📐", text: "Fourier Series: any periodic signal = sum of sin/cos with coefficients aₙ, bₙ" },
      { prefix: "⚡", text: "Fourier Transform: converts signal from time → frequency domain, revealing hidden frequencies" },
      { prefix: "🎧", text: "Noise Cancellation: DFT identifies noise frequencies → anti-noise generated → destructive interference → silence" },
      { prefix: "🏥", text: "Applications span headphones, MRI, aviation, automotive — all powered by Fourier mathematics" },
    ];
 
    bullets.forEach((b, i) => {
      card(s, 0.45, 1.05 + i * 1.03, 9.1, 0.88, C.grayDim);
      s.addText(b.prefix, { x: 0.58, y: 1.15 + i * 1.03, w: 0.5, h: 0.7, fontFace: "Calibri", fontSize: 22, margin: 0 });
      s.addText(b.text, { x: 1.15, y: 1.18 + i * 1.03, w: 8.2, h: 0.65, fontFace: "Calibri", fontSize: 13, color: C.light, margin: 0 });
    });
 
    // bottom tagline
    s.addText('"Without Fourier, there would be no noise-cancelling headphones,\nno MRI, no digital audio, no modern telecommunications."', {
      x: 0.45, y: 5.1, w: 9.1, h: 0.45, fontFace: "Calibri", fontSize: 11.5, color: C.gray, italic: true, align: "center", margin: 0
    });
  }
 
const outPath = path.join(__dirname, "Fourier_Noise_Cancellation.pptx");
  await pres.writeFile({ fileName: outPath });
  console.log("DONE:", outPath);
}
 
main().catch(console.error);
 

    You’ve hit your limit for Claude messages. Limits will reset at 12:00 AM. For higher limits, explore our Pro plan.

