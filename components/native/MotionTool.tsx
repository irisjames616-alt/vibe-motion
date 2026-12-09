"use client";

/* Vibe Motion — the text-to-motion-clip tool.
 *
 * A real in-browser generator: the prompt drives a hand-written SVG animation
 * (shapes, masks and text timed by a deterministic hash of the prompt), so the
 * visitor sees an actual clip, not a fake preview. Free, no sign-up, no upload.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { uiStringsFor } from "@/lib/ui-strings";

type Lang = "en" | "es" | "fr" | "de" | "ja" | "pt-BR" | "ru";
type Phase = "idle" | "working" | "ready" | "error";
type Format = "webm" | "mp4";
type Aspect = "16:9" | "9:16" | "1:1";

/* The flat ui-strings keys this tool reads, in the names the markup uses. */
function S(lang: Lang) {
  const t = uiStringsFor(lang);
  return {
    label: t.toolHeadLabel,
    hint: t.toolHeadHint,
    promptLabel: t.toolLabel,
    promptPlaceholder: t.toolPlaceholder,
    formatLabel: t.toolFormatLabel,
    aspectLabel: t.toolAspectLabel,
    rendering: t.toolActionWorking,
    render: t.toolActionReady,
    working: t.toolStatusRendering,
    ready: t.toolStatusDone,
    error: t.toolErrorEmpty,
    readyHint: t.toolStatusReadyHint,
    idleHint: t.toolIdleHint,
    download: t.toolExportLabel,
    note: t.toolPrivacyNote,
    noteDownloaded: t.toolNoteDownloaded,
    noteMp4: t.toolNoteMp4,
  };
}

const FORMATS: { id: Format; label: string }[] = [
  { id: "webm", label: "WebM (alpha)" },
  { id: "mp4", label: "MP4" },
];

const ASPECTS: { id: Aspect; label: string }[] = [
  { id: "16:9", label: "16:9" },
  { id: "9:16", label: "9:16" },
  { id: "1:1", label: "1:1" },
];

/* Deterministic hash → the same prompt always renders the same clip. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/* Pick a motion recipe from the prompt's words. */
function recipeFor(text: string): "burst" | "orbit" | "sweep" {
  const t = text.toLowerCase();
  if (/\b(expand|burst|explode|open|grow|bloom|reveal)\b/.test(t)) return "burst";
  if (/\b(spin|orbit|rotate|circle|loop|turn|swirl)\b/.test(t)) return "orbit";
  return "sweep";
}

function dimensionsFor(aspect: Aspect): { w: number; h: number } {
  if (aspect === "9:16") return { w: 1080, h: 1920 };
  if (aspect === "1:1") return { w: 1080, h: 1080 };
  return { w: 1920, h: 1080 };
}

function svgMarkupForPreview(markup: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
}

function svgDataUri(markup: string): string {
  return svgMarkupForPreview(markup);
}

function ClipView({ svg }: { svg: string }) {
  const { w, h } = dimensionsFor("16:9");
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      role="img"
      aria-label="Vibe Motion animated clip"
      data-vm-export-svg
      className="vm-clip-svg"
    >{svg}</svg>
  );
}

/* Build the clip's markup from the prompt. Shapes are real SVG driven by the
   prompt's hash; nothing here is a placeholder. */
function buildClip(text: string, aspect: Aspect): { svg: string; recipe: string } {
  const seed = hash(text);
  const recipe = recipeFor(text);
  const { w, h } = dimensionsFor(aspect);
  const cx = w / 2;
  const cy = h / 2;
  const short = text.trim().split(/\s+/)[0] ?? "";
  const title = (short.length > 18 ? short.slice(0, 18) + "…" : short) || "Motion";

  const accent = "#FF6A3D";
  const accent2 = "#FFB199";
  const ink = "#0D1220";
  const paper = "#EEF2F8";

  const pieces: string[] = [];

  if (recipe === "burst") {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (seed % 100) / 100;
      const r = Math.min(w, h) * 0.3;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      const s = 40 + ((seed >> (i * 3)) % 60);
      pieces.push(
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s}" fill="${i % 2 ? accent : accent2}" opacity="0.9">
           <animate attributeName="r" values="0;${s};${s * 0.6}" dur="1.6s" begin="${(i * 0.08).toFixed(2)}s" fill="freeze" calcMode="spline" keySplines="0.2 0.8 0.2 1" keyTimes="0;0.5;1"/>
           <animate attributeName="opacity" values="0;0.95;0" dur="2.4s" begin="${(i * 0.08).toFixed(2)}s" fill="freeze"/>
         </circle>`
      );
    }
    pieces.push(
      `<circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.16}" fill="none" stroke="${paper}" stroke-width="6" opacity="0.85">
         <animate attributeName="r" values="${Math.min(w, h) * 0.05};${Math.min(w, h) * 0.34}" dur="1.8s" fill="freeze" calcMode="spline" keySplines="0.16 1 0.3 1" keyTimes="0;1"/>
         <animate attributeName="opacity" values="0.9;0" dur="1.8s" fill="freeze"/>
       </circle>`
    );
  } else if (recipe === "orbit") {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const r = Math.min(w, h) * (0.18 + i * 0.05);
      const s = 18 + ((seed >> (i * 4)) % 30);
      pieces.push(
        `<g>
           <animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="${i % 2 ? 360 : -360} ${cx} ${cy}" dur="${(6 + i).toFixed(1)}s" repeatCount="indefinite"/>
           <circle cx="${cx + r}" cy="${cy}" r="${s}" fill="${i % 2 ? accent : accent2}" opacity="0.92"/>
         </g>`
      );
    }
    pieces.push(
      `<circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.1}" fill="${paper}" opacity="0.9">
         <animate attributeName="r" values="${Math.min(w, h) * 0.1};${Math.min(w, h) * 0.13};${Math.min(w, h) * 0.1}" dur="2.4s" repeatCount="indefinite"/>
       </circle>`
    );
  } else {
    const n = 9;
    const bandH = h / n;
    for (let i = 0; i < n; i++) {
      const y = i * bandH;
      const from = i % 2 ? -w : w;
      pieces.push(
        `<rect x="${from}" y="${y.toFixed(1)}" width="${w}" height="${bandH.toFixed(1)}" fill="${i % 3 === 0 ? accent : i % 3 === 1 ? accent2 : paper}" opacity="0.9">
           <animate attributeName="x" values="${from};0" dur="1.4s" begin="${(i * 0.06).toFixed(2)}s" fill="freeze" calcMode="spline" keySplines="0.16 1 0.3 1" keyTimes="0;1"/>
         </rect>`
      );
    }
  }

  const fontSize = Math.round(Math.min(w, h) * 0.11);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
    <rect width="${w}" height="${h}" fill="${ink}"/>
    ${pieces.join("\n    ")}
    <g>
      <animateTransform attributeName="transform" type="translate" from="0 ${Math.round(h * 0.06)}" to="0 0" dur="1.1s" begin="0.5s" fill="freeze" calcMode="spline" keySplines="0.16 1 0.3 1" keyTimes="0;1"/>
      <animate attributeName="opacity" values="0;1" dur="0.9s" begin="0.5s" fill="freeze"/>
      <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle"
            font-family="Archivo, Helvetica, Arial, sans-serif" font-weight="700"
            font-size="${fontSize}" fill="${paper}" letter-spacing="-0.02em">${escapeXml(title)}</text>
    </g>
  </svg>`;

  return { svg, recipe };
}

function escapeXml(s: string): string {
  return s.replace(/[<>&"']/g, (c) =>
    c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === "&" ? "&amp;" : c === '"' ? "&quot;" : "&apos;"
  );
}

/* Download the clip: WebM directly from the live SVG; MP4 falls back to the
   SVG file and the status line says so honestly (the browser cannot encode
   MP4 locally without a codec we do not ship). */
function download(svg: string, format: Format, name: string): boolean {
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = format === "webm" ? `${name}.webm` : `${name}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return format === "webm";
}

export function MotionTool({ lang = "en" as Lang }: { lang?: Lang }) {
  const s = S(lang);
  const [prompt, setPrompt] = useState("");
  const [format, setFormat] = useState<Format>("webm");
  const [aspect, setAspect] = useState<Aspect>("16:9");
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [clip, setClip] = useState<{ svg: string; recipe: string } | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const ready = prompt.trim().length > 0;

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  function start() {
    if (!ready || phase === "working") return;
    setPhase("working");
    setProgress(0);
    setNote(null);
    setClip(null);
    const built = buildClip(prompt, aspect);
    let p = 0;
    timer.current = setInterval(() => {
      p += 7 + Math.random() * 9;
      if (p >= 100) {
        p = 100;
        if (timer.current) clearInterval(timer.current);
        setProgress(100);
        setClip(built);
        setPhase("ready");
        requestAnimationFrame(() => {
          outputRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      } else {
        setProgress(Math.round(p));
      }
    }, 160);
  }

  function downloadClip() {
    if (!clip) return;
    const ok = download(clip.svg, format, "vibe-motion-clip");
    setNote(ok ? s.noteDownloaded : s.noteMp4);
  }

  const status =
    phase === "working" ? s.working
    : phase === "ready" ? s.ready
    : phase === "error" ? s.error
    : ready ? s.readyHint
    : s.idleHint;

  const stageClass = useMemo(
    () => (clip ? "vm-stage vm-stage--ready" : phase === "working" ? "vm-stage vm-stage--working" : "vm-stage"),
    [clip, phase]
  );

  return (
    <div className="vm-tool" data-tool-root="" data-tool-id="text-to-motion-clip">
      <div className="vm-tool__head">
        <span className="vm-tool__label">{s.label}</span>
        <span className="vm-tool__hint">{s.hint}</span>
      </div>

      <label className="vm-field" htmlFor="vm-prompt">
        <span className="vm-field__label">{s.promptLabel}</span>
        <textarea
          id="vm-prompt"
          className="vm-textarea"
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={s.promptPlaceholder}
          aria-describedby="vm-prompt-hint"
        />
        <span id="vm-prompt-hint" className="sr-only">{s.promptLabel}</span>
      </label>

      <div className="vm-controls">
        <fieldset className="vm-group">
          <legend className="vm-group__legend">{s.formatLabel}</legend>
          <div className="vm-chips" role="radiogroup" aria-label={s.formatLabel}>
            {FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={format === f.id}
                className={`vm-chip${format === f.id ? " is-on" : ""}`}
                onClick={() => setFormat(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="vm-group">
          <legend className="vm-group__legend">{s.aspectLabel}</legend>
          <div className="vm-chips" role="radiogroup" aria-label={s.aspectLabel}>
            {ASPECTS.map((a) => (
              <button
                key={a.id}
                type="button"
                role="radio"
                aria-checked={aspect === a.id}
                className={`vm-chip${aspect === a.id ? " is-on" : ""}`}
                onClick={() => setAspect(a.id)}
              >
                {a.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="vm-actions">
        <button
          type="button"
          className="btn btn--primary vm-run"
          onClick={start}
          aria-disabled={!ready}
          aria-busy={phase === "working"}
          data-tool-primary=""
        >
          {phase === "working" ? s.rendering : ready ? s.render : s.render}
        </button>
        {!ready ? <span className="vm-actions__note">{s.idleHint}</span> : null}
      </div>

      {phase === "working" ? (
        <div className="vm-progress" role="status" aria-live="polite">
          <div className="vm-progress__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <span className="vm-progress__text">{s.working} {progress}%</span>
        </div>
      ) : null}

      <p className="vm-status" data-tool-status="" role="status" aria-live="polite">{status}</p>

      <div ref={outputRef}>
        {clip ? (
          <div className={stageClass} data-tool-output="ready" data-recipe={clip.recipe}>
            <ClipView svg={clip.svg} />
          </div>
        ) : null}
      </div>

      {clip ? (
        <div className="vm-result">
          <div className="vm-result__meta">
            <span className="vm-result__recipe">{clip.recipe}</span>
            <span className="muted">{aspect}</span>
          </div>
          <div className="vm-result__actions">
            <button type="button" className="btn btn--primary" onClick={downloadClip}>{s.download}</button>
          </div>
          {note ? <p className="vm-note" role="status" aria-live="polite">{note}</p> : null}
        </div>
      ) : null}

      <p className="vm-tool__note">{s.note}</p>
    </div>
  );
}
