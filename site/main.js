// 0xMark website: a working copy of 0xMark in the page, and small touches.
// The drawing code follows src/main.rs, so what you draw here is what the app draws.
"use strict";

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const TAU = Math.PI * 2;

/* ------------------------------------------------------- the sample image */

/** A 1280 x 800 screenshot of a made-up dashboard, with something worth pointing at. */
function sampleImage() {
  const W = 1280, H = 800;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  const sans = (w, px) => `${w} ${px}px Inter, Cantarell, system-ui, sans-serif`;
  const mono = (px) => `500 ${px}px "JetBrains Mono", ui-monospace, monospace`;
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const text = (s, x, y, font, color, align = "left") => {
    g.font = font; g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y);
  };
  let seed = 7;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  g.fillStyle = "#f5f6f8"; g.fillRect(0, 0, W, H);

  // Top bar.
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, 64);
  g.fillStyle = "#e6e8ec"; g.fillRect(0, 63, W, 1);
  g.fillStyle = "#6c4cf5"; g.beginPath(); g.arc(34, 32, 13, 0, TAU); g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = 3; g.beginPath(); g.arc(34, 32, 5.5, 0, TAU); g.stroke();
  text("Orbit", 58, 39, sans(700, 20), "#1d1f24");
  rr(300, 16, 420, 32, 8); g.fillStyle = "#f1f2f5"; g.fill();
  g.strokeStyle = "#9aa0aa"; g.lineWidth = 2; g.beginPath(); g.arc(320, 31, 6, 0, TAU); g.moveTo(325, 36); g.lineTo(329, 40); g.stroke();
  text("Search services, deploys, logs…", 338, 37, sans(400, 14), "#9aa0aa");
  g.fillStyle = "#ffcf7a"; g.beginPath(); g.arc(1240, 32, 16, 0, TAU); g.fill();
  text("SC", 1240, 37, sans(600, 13), "#6b4a00", "center");
  rr(1150, 20, 64, 24, 12); g.fillStyle = "#e8f7ee"; g.fill();
  g.fillStyle = "#1f9d55"; g.beginPath(); g.arc(1164, 32, 4, 0, TAU); g.fill();
  text("prod", 1192, 37, sans(600, 12), "#1f9d55", "center");

  // Sidebar.
  g.fillStyle = "#fff"; g.fillRect(0, 64, 220, H - 64);
  g.fillStyle = "#e6e8ec"; g.fillRect(219, 64, 1, H - 64);
  ["Overview", "Traffic", "Deploys", "Errors", "Alerts", "Settings"].forEach((label, i) => {
    const y = 88 + i * 44;
    if (i === 0) { rr(12, y, 196, 36, 8); g.fillStyle = "#efecff"; g.fill(); }
    rr(28, y + 11, 14, 14, 4); g.fillStyle = i === 0 ? "#6c4cf5" : "#c3c7cf"; g.fill();
    text(label, 56, y + 23, sans(i === 0 ? 600 : 500, 14), i === 0 ? "#4b2fd6" : "#4a4f59");
    if (label === "Errors") {
      rr(166, y + 9, 28, 18, 9); g.fillStyle = "#fde8e8"; g.fill();
      text("38", 180, y + 22, sans(600, 11), "#d1242f", "center");
    }
  });

  // Title.
  text("Overview", 248, 110, sans(700, 28), "#1d1f24");
  text("Last 24 hours · api-gateway · production", 248, 136, sans(400, 15), "#7a808b");

  // Stat cards.
  const stats = [
    ["Requests", "1.92M", "+8.1% vs yesterday", "#1f9d55"],
    ["Error rate", "2.7%", "+2.1 pts vs yesterday", "#d1242f"],
    ["p95 latency", "184 ms", "−12 ms vs yesterday", "#1f9d55"],
  ];
  stats.forEach(([label, value, delta, color], i) => {
    const x = 248 + i * 341;
    rr(x, 158, 322, 112, 12); g.fillStyle = "#fff"; g.fill();
    g.strokeStyle = "#e6e8ec"; g.lineWidth = 1; g.stroke();
    text(label, x + 22, 190, sans(500, 14), "#7a808b");
    text(value, x + 22, 232, sans(700, 32), "#1d1f24");
    text(delta, x + 22, 256, sans(500, 13), color);
  });

  // Chart.
  rr(248, 290, 1004, 272, 12); g.fillStyle = "#fff"; g.fill();
  g.strokeStyle = "#e6e8ec"; g.lineWidth = 1; g.stroke();
  text("Requests per minute", 272, 324, sans(600, 17), "#1d1f24");
  g.fillStyle = "#6c4cf5"; g.beginPath(); g.arc(1112, 319, 5, 0, TAU); g.fill();
  text("api-gateway", 1124, 324, sans(500, 13), "#4a4f59");
  const [px0, px1, py0, py1] = [304, 1228, 350, 530];
  g.font = sans(400, 12); g.textAlign = "right";
  for (let i = 0; i <= 3; i++) {
    const y = py1 - (i * (py1 - py0)) / 3;
    g.fillStyle = "#eef0f3"; g.fillRect(px0, Math.round(y), px1 - px0, 1);
    g.fillStyle = "#a0a5ae"; g.fillText(`${i * 2}k`, px0 - 10, y + 4);
  }
  g.textAlign = "center";
  for (let h = 0; h <= 24; h += 4) {
    g.fillStyle = "#a0a5ae";
    g.fillText(`${String(h).padStart(2, "0")}:00`, px0 + ((px1 - px0) * h) / 24, py1 + 22);
  }
  const value = (t) => {
    const daily = 0.36 + 0.16 * Math.sin(((t - 8) / 24) * TAU);
    const spike = 0.5 * Math.exp(-(((t - 14.33) / 0.1) ** 2));
    const after = t > 14.3 && t < 14.87 ? 0.14 : 0;
    return daily + spike + after + (rand() - 0.5) * 0.028;
  };
  const pts = [];
  for (let x = px0; x <= px1; x += 3) {
    const t = ((x - px0) / (px1 - px0)) * 24;
    pts.push([x, py1 - Math.min(value(t), 1) * (py1 - py0)]);
  }
  const fill = g.createLinearGradient(0, py0, 0, py1);
  fill.addColorStop(0, "rgba(108, 76, 245, 0.22)");
  fill.addColorStop(1, "rgba(108, 76, 245, 0)");
  g.beginPath(); g.moveTo(px0, py1);
  pts.forEach(([x, y]) => g.lineTo(x, y));
  g.lineTo(px1, py1); g.closePath(); g.fillStyle = fill; g.fill();
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.strokeStyle = "#6c4cf5"; g.lineWidth = 2.2; g.lineJoin = "round"; g.stroke();

  // Deploys table.
  rr(248, 580, 1004, 200, 12); g.fillStyle = "#fff"; g.fill();
  g.strokeStyle = "#e6e8ec"; g.lineWidth = 1; g.stroke();
  text("Recent deploys", 272, 614, sans(600, 17), "#1d1f24");
  const rows = [
    ["c03be71", "Roll back cache change", "rmoretti", "14:52", "Succeeded"],
    ["a41f9c2", "Switch session cache to Redis cluster", "sconti", "14:18", "Failed"],
    ["9d2e410", "Tune image thumbnail sizes", "lbianchi", "11:05", "Succeeded"],
  ];
  rows.forEach(([sha, msg, who, time, status], i) => {
    const y = 640 + i * 44;
    g.fillStyle = "#eef0f3"; g.fillRect(264, y - 18, 972, 1);
    text(sha, 272, y + 9, mono(13), "#6c4cf5");
    text(msg, 372, y + 9, sans(500, 14), "#1d1f24");
    text(who, 820, y + 9, sans(400, 14), "#7a808b");
    text(time, 950, y + 9, sans(400, 14), "#7a808b");
    const ok = status === "Succeeded";
    rr(1110, y - 7, 106, 24, 12); g.fillStyle = ok ? "#e8f7ee" : "#fde8e8"; g.fill();
    text(status, 1163, y + 9, sans(600, 12), ok ? "#1f9d55" : "#d1242f", "center");
  });
  return c;
}

/* ------------------------------------------------------------- 0xMark */

const PALETTE = [
  ["Red", "#e01b24"], ["Orange", "#ff7800"], ["Yellow", "#f6d32d"], ["Green", "#33d17a"],
  ["Blue", "#3584e4"], ["Black", "#000000"], ["White", "#ffffff"],
];
const SIZES = [0.6, 1.0, 1.8];
const TOOLS = ["rect", "ellipse", "polygon", "arrow", "pen", "text"];
const AW = 1100, AH = 713; // the drawing area, under a 47 px header bar

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
function snap45(from, to) {
  const dx = to[0] - from[0], dy = to[1] - from[1];
  const step = Math.PI / 4;
  const angle = Math.round(Math.atan2(dy, dx) / step) * step;
  const len = Math.hypot(dx, dy);
  return [from[0] + len * Math.cos(angle), from[1] + len * Math.sin(angle)];
}
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
}
function roundedRect(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.arc(x + w - r, y + r, r, -Math.PI / 2, 0);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI);
  g.closePath();
}

function drawShape(g, s) {
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = g.fillStyle = s.color;
  g.lineWidth = s.width;
  switch (s.type) {
    case "rect":
      g.strokeRect(Math.min(s.a[0], s.b[0]), Math.min(s.a[1], s.b[1]), Math.abs(s.b[0] - s.a[0]), Math.abs(s.b[1] - s.a[1]));
      break;
    case "ellipse": {
      const rx = Math.abs(s.b[0] - s.a[0]) / 2, ry = Math.abs(s.b[1] - s.a[1]) / 2;
      if (rx < 0.5 || ry < 0.5) return;
      g.beginPath();
      g.ellipse((s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2, rx, ry, 0, 0, TAU);
      g.stroke();
      break;
    }
    case "arrow": {
      const { a, b, width } = s;
      const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const head = width * 4, spread = 0.5;
      // Stop the shaft inside the head so the tip stays sharp.
      const shaft = head * Math.cos(spread) * 0.8;
      if (dist(a, b) > shaft) {
        g.beginPath();
        g.moveTo(a[0], a[1]);
        g.lineTo(b[0] - shaft * Math.cos(angle), b[1] - shaft * Math.sin(angle));
        g.stroke();
      }
      g.beginPath();
      g.moveTo(b[0], b[1]);
      g.lineTo(b[0] - head * Math.cos(angle - spread), b[1] - head * Math.sin(angle - spread));
      g.lineTo(b[0] - head * Math.cos(angle + spread), b[1] - head * Math.sin(angle + spread));
      g.closePath();
      g.fill();
      g.lineWidth = width * 0.5;
      g.stroke();
      break;
    }
    case "polygon": {
      const [first, ...rest] = s.points;
      if (!first) return;
      g.beginPath();
      g.moveTo(first[0], first[1]);
      for (const p of rest) g.lineTo(p[0], p[1]);
      if (s.closed) g.closePath();
      g.stroke();
      // While drawing, ring the first vertex when the next click would close the shape.
      if (!s.closed && s.points.length >= 4 && same(s.points.at(-1), first)) {
        g.lineWidth = s.width * 0.5;
        g.beginPath();
        g.arc(first[0], first[1], s.width * 1.75, 0, TAU);
        g.stroke();
      }
      break;
    }
    case "pen": {
      const [first, ...rest] = s.points;
      g.beginPath();
      if (!rest.length) {
        g.arc(first[0], first[1], s.width / 2, 0, TAU);
        g.fill();
        return;
      }
      g.moveTo(first[0], first[1]);
      for (const p of rest) g.lineTo(p[0], p[1]);
      g.stroke();
      break;
    }
    case "text":
      g.font = `bold ${s.size}px Cantarell, "Noto Sans", "DejaVu Sans", sans-serif`;
      g.textAlign = "left";
      g.textBaseline = "alphabetic";
      // Contrasting outline so the label stays readable on any background.
      g.strokeStyle = luminance(s.color) > 0.5 ? "#000" : "#fff";
      g.lineWidth = s.size * 0.12;
      g.strokeText(s.text, s.at[0], s.at[1]);
      g.fillText(s.text, s.at[0], s.at[1]);
      break;
  }
}

const mark = (() => {
  const win = $(".win");
  const scaler = $(".scaler");
  const area = $(".area");
  const canvas = $(".canvas");
  const g = canvas.getContext("2d");
  const pill = $(".pill");
  const popover = $(".popover");
  const input = $("input", popover);
  const toastEl = $(".toast");
  const cursor = $(".cursor");
  const sub = $(".hb-sub");
  const btn = (act) => $(`[data-act="${act}"]`, win);

  const swatches = PALETTE.map(([name, hex], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "swatch" + (i === 0 ? " on" : "");
    b.title = name;
    b.style.setProperty("--c", hex);
    b.dataset.color = String(i);
    $(".swatches", pill).append(b);
    return b;
  });

  let sample = sampleImage();
  const st = {
    base: sample, image: sample,
    shapes: [], redo: [], current: null,
    tool: "rect", color: PALETTE[0][1], size: SIZES[1],
    scale: 1, offset: [0, 0], textAt: [0, 0],
  };
  let k = 1; // canvas backing scale

  const imageSize = () => [st.image.width, st.image.height];
  const strokeWidth = () => Math.min(Math.max(Math.max(...imageSize()) / 250, 2), 12) * st.size;
  const fontSize = () => Math.min(Math.max(Math.max(...imageSize()) / 35, 14), 72) * Math.sqrt(st.size);
  const toImage = ([x, y]) => [(x - st.offset[0]) / st.scale, (y - st.offset[1]) / st.scale];
  const toArea = ([x, y]) => [st.offset[0] + x * st.scale, st.offset[1] + y * st.scale];
  const drawingPolygon = () => st.current?.type === "polygon";
  const snapTolerance = () => 12 / st.scale;

  function push(shape) { st.shapes.push(shape); st.redo = []; }
  function polygonCursor(p, shift) {
    const placed = st.current.points.slice(0, -1);
    if (placed.length >= 3 && dist(p, placed[0]) < snapTolerance()) return placed[0];
    return shift && placed.length ? snap45(placed.at(-1), p) : p;
  }
  function polygonUndo() {
    const pts = st.current.points;
    if (pts.length <= 2) st.current = null;
    else pts.splice(pts.length - 2, 1);
  }
  function finishPolygon() {
    if (!drawingPolygon()) return;
    const s = st.current;
    st.current = null;
    s.points.pop();
    if (s.points.length >= 3) push({ ...s, closed: true });
  }

  /* ---- drawing ---- */

  let queued = false;
  function redraw() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; paint(); });
  }
  function paint() {
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, AW, AH);
    const [iw, ih] = imageSize();
    // Leave room at the bottom for the floating toolbar.
    const [padX, padTop, padBottom] = [32, 24, 88];
    const availW = AW - 2 * padX, availH = AH - padTop - padBottom;
    const scale = Math.min(Math.max(Math.min(availW / iw, availH / ih), 0.05), 1);
    const dw = iw * scale, dh = ih * scale;
    const ox = Math.round((AW - dw) / 2), oy = Math.round(padTop + (availH - dh) / 2);
    st.scale = scale;
    st.offset = [ox, oy];

    // Soft drop shadow.
    g.fillStyle = "rgba(0, 0, 0, 0.028)";
    for (let i = 1; i <= 10; i++) {
      const s = i * 1.6;
      roundedRect(g, ox - s / 2, oy - s / 2 + 3, dw + s, dh + s, 6 + s / 2);
      g.fill();
    }
    g.save();
    roundedRect(g, ox, oy, dw, dh, 6);
    g.clip();
    g.translate(ox, oy);
    g.scale(scale, scale);
    render(g);
    g.restore();
  }
  function render(ctx) {
    ctx.drawImage(st.image, 0, 0);
    for (const s of st.shapes) drawShape(ctx, s);
    if (st.current) drawShape(ctx, st.current);
  }
  function changed() {
    btn("undo").disabled = !(st.shapes.length || drawingPolygon());
    btn("redo").disabled = !st.redo.length;
    redraw();
  }

  function fit() {
    const s = scaler.clientWidth / 1100;
    scaler.style.height = `${760 * s}px`;
    win.style.setProperty("--s", s);
    k = Math.min(2, Math.max(1, (devicePixelRatio || 1) * s));
    canvas.width = Math.round(AW * k);
    canvas.height = Math.round(AH * k);
    paint();
  }
  new ResizeObserver(fit).observe(scaler);

  /* ---- toolbar ---- */

  function setTool(tool) {
    finishPolygon(); // Switching tools keeps a polygon in progress, closed.
    st.tool = tool;
    $$("[data-tool]", pill).forEach((b) => b.classList.toggle("on", b.dataset.tool === tool));
    area.classList.toggle("text-tool", tool === "text");
    changed();
  }
  function setColor(i) {
    st.color = PALETTE[i][1];
    swatches.forEach((b, j) => b.classList.toggle("on", i === j));
  }
  function setSize(i) {
    st.size = SIZES[i];
    $$("[data-size]", pill).forEach((b) => b.classList.toggle("on", b.dataset.size === String(i)));
  }
  pill.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (e.isTrusted) { takeOver(); win.focus({ preventScroll: true }); }
    if (b.dataset.tool) setTool(b.dataset.tool);
    if (b.dataset.color) setColor(+b.dataset.color);
    if (b.dataset.size) setSize(+b.dataset.size);
  });
  pill.addEventListener("pointerdown", (e) => e.preventDefault()); // keep focus on the window

  /* ---- actions ---- */

  function undo() {
    if (drawingPolygon()) polygonUndo();
    else if (st.shapes.length) st.redo.push(st.shapes.pop());
    changed();
  }
  function redo() {
    if (st.redo.length) st.shapes.push(st.redo.pop());
    changed();
  }
  let toastTimer = 0;
  function toast(msg, ms = 2600) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("on"), ms);
  }
  function load(img, w, h) {
    st.base = st.image = img;
    st.shapes = []; st.redo = []; st.current = null;
    closePopover();
    sub.textContent = `${w} × ${h}`;
    changed();
  }
  /** What the app does on quit, then what opening it again looks like. */
  let closing = false;
  async function closeAndReopen(msg) {
    if (closing) return;
    closing = true;
    win.animate(
      [{ opacity: 1, transform: `scale(${win.style.getPropertyValue("--s")})` },
       { opacity: 0, transform: `scale(${win.style.getPropertyValue("--s") * 0.96})` }],
      { duration: reduceMotion ? 1 : 180, easing: "ease-in", fill: "forwards" },
    ).finished.then(async () => {
      st.shapes = []; st.redo = []; st.current = null;
      st.image = st.base;
      changed();
      await new Promise((r) => setTimeout(r, reduceMotion ? 0 : 650));
      await win.animate(
        [{ opacity: 0, transform: `scale(${win.style.getPropertyValue("--s") * 0.96})` },
         { opacity: 1, transform: `scale(${win.style.getPropertyValue("--s")})` }],
        { duration: reduceMotion ? 1 : 220, easing: "cubic-bezier(.2,.8,.2,1)" },
      ).finished;
      win.getAnimations().forEach((a) => a.cancel());
      closing = false;
      if (msg) toast(msg, 3600);
    });
  }
  function exportCanvas() {
    const [w, h] = imageSize();
    const out = document.createElement("canvas");
    out.width = w; out.height = h;
    render(out.getContext("2d"));
    return out;
  }
  async function copy() {
    finishPolygon();
    changed();
    const out = exportCanvas();
    const blob = await new Promise((r) => out.toBlob(r, "image/png"));
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      closeAndReopen("Copied to the clipboard. Paste it anywhere.");
    } catch {
      // No image clipboard in this browser: hand the file over instead.
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "0xmark.png" });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast("This browser can't copy images, so here's the PNG.", 3600);
    }
  }
  win.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (!act) return;
    if (e.isTrusted) takeOver();
    if (act === "undo") undo();
    if (act === "redo") redo();
    if (act === "copy") copy();
    if (act === "close") closeAndReopen("Closed without copying.");
  });

  /* ---- text popover ---- */

  function openPopover(at, areaPt, focus = true) {
    st.textAt = at;
    popover.style.left = `${areaPt[0]}px`;
    popover.style.top = `${areaPt[1]}px`;
    input.value = "";
    popover.hidden = false;
    if (focus) input.focus({ preventScroll: true });
  }
  function closePopover() {
    if (popover.hidden) return;
    const hadFocus = popover.contains(document.activeElement);
    popover.hidden = true;
    if (hadFocus) win.focus({ preventScroll: true });
  }
  function commitText() {
    const text = input.value.trim();
    if (text) push({ type: "text", at: st.textAt, text, color: st.color, size: fontSize() });
    closePopover();
    changed();
  }
  input.addEventListener("keydown", (e) => {
    e.stopPropagation();
    takeOver();
    if (e.key === "Enter") { e.preventDefault(); commitText(); }
    if (e.key === "Escape") { e.preventDefault(); closePopover(); }
  });
  input.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== input) closePopover(); }, 0));

  /* ---- the drag gesture ---- */

  function dragBegin(ap, shift) {
    const p = toImage(ap);
    const color = st.color, width = strokeWidth();
    switch (st.tool) {
      case "rect": case "ellipse": case "arrow":
        st.current = { type: st.tool, a: p, b: p, color, width };
        break;
      case "pen":
        st.current = { type: "pen", points: [p], color, width };
        break;
      case "polygon": {
        if (!drawingPolygon()) {
          st.current = { type: "polygon", points: [p, p], color, width, closed: false };
          break;
        }
        const q = polygonCursor(p, shift);
        const pts = st.current.points, n = pts.length;
        // Clicking the first vertex closes the shape, and so does clicking the last one
        // again, which makes a double-click work too.
        if ((n >= 4 && same(q, pts[0])) || dist(q, pts[n - 2]) < snapTolerance()) finishPolygon();
        else { pts[n - 1] = q; pts.push(q); }
        break;
      }
      case "text":
        openPopover(p, ap);
        return;
    }
    redraw();
  }
  function dragUpdate(ap, shift) {
    const p = toImage(ap);
    const s = st.current;
    if (!s) return;
    if (s.type === "rect" || s.type === "arrow") s.b = p;
    else if (s.type === "ellipse" && shift) {
      // Shift turns the bounding box into a square, so the ellipse is a circle.
      const side = Math.max(Math.abs(p[0] - s.a[0]), Math.abs(p[1] - s.a[1]));
      s.b = [s.a[0] + Math.sign(p[0] - s.a[0] || 1) * side, s.a[1] + Math.sign(p[1] - s.a[1] || 1) * side];
    } else if (s.type === "ellipse") s.b = p;
    else if (s.type === "pen") s.points.push(p);
    else if (s.type === "polygon") s.points[s.points.length - 1] = polygonCursor(p, shift);
    redraw();
  }
  function dragEnd() {
    // A polygon stays open across clicks until it is closed.
    if (st.current && !drawingPolygon()) { push(st.current); st.current = null; }
    changed();
  }

  const areaPoint = (e) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) * AW) / r.width, ((e.clientY - r.top) * AH) / r.height];
  };
  let dragging = false;
  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    takeOver();
    if (!popover.hidden) { closePopover(); return; }
    win.focus({ preventScroll: true });
    canvas.setPointerCapture(e.pointerId);
    dragging = true;
    dragBegin(areaPoint(e), e.shiftKey);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (dragging) dragUpdate(areaPoint(e), e.shiftKey);
    else if (drawingPolygon()) {
      // The polygon's next edge follows the pointer between clicks.
      st.current.points[st.current.points.length - 1] = polygonCursor(toImage(areaPoint(e)), e.shiftKey);
      redraw();
    }
  });
  const up = () => { if (dragging) { dragging = false; dragEnd(); } };
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  /* ---- keyboard ---- */

  win.addEventListener("keydown", (e) => {
    if (e.target === input) return;
    const ctrl = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();
    const drawing = drawingPolygon();
    let handled = true;
    if (key === "escape" && drawing) { st.current = null; changed(); }
    else if (key === "escape") closeAndReopen("Closed without copying.");
    else if (key === "enter" && drawing) { finishPolygon(); changed(); }
    else if (key === "backspace" && drawing) undo();
    else if (key === "enter" || (key === "c" && ctrl)) copy();
    else if ((key === "z" && ctrl && e.shiftKey) || (key === "y" && ctrl)) redo();
    else if (key === "z" && ctrl) undo();
    else if (!ctrl && !e.altKey && "rcgapt".includes(key) && key.length === 1) setTool(TOOLS["rcgapt".indexOf(key)]);
    else if (!ctrl && !e.altKey && ["1", "2", "3"].includes(key)) setSize(+key - 1);
    else handled = false; // Ctrl+V arrives as a paste event.
    if (handled) { e.preventDefault(); takeOver(); }
  });

  /* ---- your own images ---- */

  async function loadBlob(blob) {
    try {
      const bmp = await createImageBitmap(blob);
      takeOver();
      load(bmp, bmp.width, bmp.height);
      return true;
    } catch {
      return false;
    }
  }
  document.addEventListener("paste", async (e) => {
    if (e.target instanceof HTMLInputElement) return;
    const file = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith("image/"))?.getAsFile();
    if (!file) {
      if (win.contains(document.activeElement)) toast("Clipboard has no image");
      return;
    }
    e.preventDefault();
    if (await loadBlob(file)) {
      const r = win.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) $("#demo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      win.focus({ preventScroll: true });
    }
  });
  win.addEventListener("dragover", (e) => {
    if (![...e.dataTransfer.items].some((i) => i.type.startsWith("image/"))) return;
    e.preventDefault();
    win.classList.add("dragover");
  });
  win.addEventListener("dragleave", (e) => { if (!win.contains(e.relatedTarget)) win.classList.remove("dragover"); });
  win.addEventListener("drop", (e) => {
    win.classList.remove("dragover");
    const file = [...e.dataTransfer.files].find((f) => f.type.startsWith("image/"));
    if (!file) return;
    e.preventDefault();
    loadBlob(file);
  });

  /* ---- theme ---- */

  $$(".seg [data-theme]").forEach((b) => b.addEventListener("click", () => {
    const light = b.dataset.theme === "light";
    win.classList.toggle("light", light);
    win.classList.toggle("dark", !light);
    $$(".seg [data-theme]").forEach((o) => {
      o.classList.toggle("on", o === b);
      o.setAttribute("aria-pressed", String(o === b));
    });
  }));

  /* ---- the guided tour ---- */

  let run = 0;          // bumped to cancel the tour
  let touring = false;
  let onScreen = false;
  const pos = [AW / 2, AH * 0.8];

  class Cancelled extends Error {}
  const check = (t) => { if (t !== run) throw new Cancelled(); };
  async function wait(ms, t) {
    let left = ms;
    while (left > 0) {
      const step = Math.min(left, 50);
      await new Promise((r) => setTimeout(r, step));
      check(t);
      if (onScreen && !document.hidden) left -= step;
    }
  }
  /** Where `el`'s centre is, in drawing-area coordinates. */
  function centreOf(el) {
    const a = canvas.getBoundingClientRect(), r = el.getBoundingClientRect();
    return [((r.left + r.width / 2 - a.left) * AW) / a.width, ((r.top + r.height / 2 - a.top) * AH) / a.height];
  }
  function place(p) {
    pos[0] = p[0]; pos[1] = p[1];
    cursor.style.setProperty("--x", `${p[0]}px`);
    cursor.style.setProperty("--y", `${p[1] + 47}px`);
  }
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
  async function moveTo(to, t, ms = 650, onStep) {
    const from = [...pos];
    const start = performance.now();
    for (;;) {
      await new Promise((r) => requestAnimationFrame(r));
      check(t);
      const x = Math.min((performance.now() - start) / ms, 1), e = ease(x);
      const p = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];
      place(p);
      onStep?.(p, x);
      if (x >= 1) return;
    }
  }
  async function press(t, ms = 160) {
    cursor.classList.add("down");
    await wait(ms, t);
    cursor.classList.remove("down");
  }
  async function clickOn(el, t) {
    await moveTo(centreOf(el), t, 600);
    await press(t);
    el.click();
    await wait(250, t);
  }
  async function drag(type, a, b, t, ms = 700) {
    await moveTo(toArea(a), t, 650);
    await press(t, 90);
    cursor.classList.add("down");
    dragBegin(toArea(a), false);
    await moveTo(toArea(b), t, ms, (p) => dragUpdate(p, false));
    cursor.classList.remove("down");
    dragEnd();
    await wait(350, t);
  }

  const toolBtn = (name) => $(`[data-tool="${name}"]`, pill);
  async function tour(t) {
    place([AW * 0.62, AH + 40]);
    cursor.classList.add("on");
    await wait(500, t);
    await clickOn(toolBtn("ellipse"), t);
    await drag("ellipse", [808, 336], [902, 438], t);
    await clickOn(toolBtn("arrow"), t);
    await drag("arrow", [1010, 488], [912, 420], t, 550);
    await clickOn(toolBtn("text"), t);
    await moveTo(toArea([958, 532]), t);
    await press(t);
    openPopover([958, 532], toArea([958, 532]), false);
    await wait(300, t);
    for (const ch of "what happened?") { input.value += ch; await wait(70 + Math.random() * 60, t); }
    await wait(350, t);
    commitText();
    await wait(400, t);
    await clickOn(swatches[4], t);
    await clickOn(toolBtn("rect"), t);
    await drag("rect", [262, 662], [1238, 706], t, 800);
    await wait(700, t);
    const copyBtn = btn("copy");
    await moveTo(centreOf(copyBtn), t, 800);
    await press(t);
    copyBtn.classList.add("pressed");
    await wait(150, t);
    copyBtn.classList.remove("pressed");
    cursor.classList.remove("on");
    touring = false;
    closeAndReopen("Your turn: drag on the image.");
  }
  function stopTour() {
    run++;
    cursor.classList.remove("on", "down");
    btn("copy").classList.remove("pressed");
    if (touring) {
      touring = false;
      closePopover();
      if (st.current && !drawingPolygon()) { push(st.current); st.current = null; }
      changed();
    }
  }
  /** The visitor did something: the tour stops and leaves the canvas to them. */
  function takeOver() { if (touring) stopTour(); }
  async function startTour() {
    stopTour();
    st.shapes = []; st.redo = []; st.current = null;
    st.image = st.base = sample;
    sub.textContent = "1280 × 800";
    setTool("rect"); setColor(0); setSize(1);
    touring = true;
    const t = run;
    try { await tour(t); } catch (e) { if (!(e instanceof Cancelled)) throw e; }
  }
  /** The tour's end state, for people who prefer no motion. */
  function stillLife() {
    const width = strokeWidth();
    const red = PALETTE[0][1], blue = PALETTE[4][1];
    st.shapes = [
      { type: "ellipse", a: [808, 336], b: [902, 438], color: red, width },
      { type: "arrow", a: [1010, 488], b: [912, 420], color: red, width },
      { type: "text", at: [958, 532], text: "what happened?", color: red, size: fontSize() },
      { type: "rect", a: [262, 662], b: [1238, 706], color: blue, width },
    ];
    changed();
  }

  $("[data-act=replay]").addEventListener("click", () => {
    $("#demo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    if (reduceMotion) { stillLife(); return; }
    startTour();
  });

  let started = false;
  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen && !started) {
      started = true;
      if (reduceMotion) stillLife();
      else startTour();
    }
  }, { threshold: 0.45 }).observe(win);

  // Sample text uses web fonts: redraw the sample once they are in.
  document.fonts?.ready.then(() => {
    const fresh = sampleImage();
    if (st.base === sample) st.base = fresh;
    if (st.image === sample) st.image = fresh;
    sample = fresh;
    redraw();
  });

  fit();
  changed();
})();

/* ---------------------------------------------------------------- bits */

$$("[data-copy]").forEach((box) => {
  const button = $(".copy", box);
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(box.dataset.copy);
    } catch {
      return;
    }
    button.classList.add("done");
    $("use", button).setAttribute("href", "#i-check");
    setTimeout(() => {
      button.classList.remove("done");
      $("use", button).setAttribute("href", "#i-copy");
    }, 1600);
  });
});

// The latest release, so the version never goes stale.
fetch("https://api.github.com/repos/abidibo/0xMark/releases/latest")
  .then((r) => (r.ok ? r.json() : null))
  .then((release) => {
    if (!release?.tag_name) return;
    const v = $(".kicker .version");
    v.textContent = `v${release.tag_name.replace(/^v/, "")}`;
    v.hidden = false;
  })
  .catch(() => {});

// Marker strokes draw themselves when they come into view.
const scribbles = $$(".scribble");
const drawIo = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("drawn"); drawIo.unobserve(e.target); }
}, { rootMargin: "0px 0px -15% 0px" });
scribbles.forEach((s, i) => { if (i === 0) $("path", s).style.animationDelay = "0.5s"; drawIo.observe(s); });

if (!reduceMotion) {
  const items = $$(".section-head, .step, .tool-card, .palette, .keys, .card, .parsec, .install-card");
  items.forEach((el) => {
    el.classList.add("reveal");
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains(el.classList[0]));
    el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 8) * 45}ms`;
  });
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}
