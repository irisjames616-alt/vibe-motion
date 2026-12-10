"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { uiStringsFor, type UiStrings } from "@/lib/ui-strings";
import type { NativePageProps } from "@/lib/content";

type State = "idle" | "working" | "ready";

const MIN_PROMPT = 12;

type OverlayKind = "button" | "lower_third" | "notification" | "title";

const KINDS: { value: OverlayKind; label: string }[] = [
  { value: "button", label: "Subscribe button" },
  { value: "lower_third", label: "Lower third" },
  { value: "notification", label: "Notification sticker" },
  { value: "title", label: "Animated title" },
];

const LENGTHS = [
  { value: 3, label: "3 seconds" },
  { value: 5, label: "5 seconds" },
  { value: 8, label: "8 seconds" },
];

type Composition = {
  text: string;
  kind: OverlayKind;
  seconds: number;
  hue: string;
  ink: string;
};

const COLOR_WORDS: Record<string, [string, string]> = {
  red: ["#d1495b", "#ffffff"],
  crimson: ["#d1495b", "#ffffff"],
  orange: ["#e07a3f", "#1b1b1f"],
  amber: ["#e6a700", "#1b1b1f"],
  yellow: ["#e6a700", "#1b1b1f"],
  green: ["#2f9e6f", "#ffffff"],
  teal: ["#2f9e8f", "#ffffff"],
  blue: ["#2f6fd0", "#ffffff"],
  navy: ["#1f3a68", "#ffffff"],
  purple: ["#6b4fc0", "#ffffff"],
  pink: ["#d1558f", "#ffffff"],
  black: ["#1b1b1f", "#ffffff"],
  white: ["#ffffff", "#1b1b1f"],
};

function pickColors(prompt: string): [string, string] {
  const words = prompt.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  for (const word of words) {
    if (COLOR_WORDS[word]) return COLOR_WORDS[word];
  }
  return ["#1b1b1f", "#ffffff"];
}

function shortText(prompt: string, kind: OverlayKind): string {
  const trimmed = prompt.trim().replace(/\s+/g, " ");
  const stop = trimmed.search(/[,.;:!?]| that | which | with | to | for /i);
  const base =
    stop > 8 ? trimmed.slice(0, stop) : trimmed.split(" ").slice(0, 4).join(" ");
  const text = base.trim() || "Your overlay";
  if (kind === "title") return text.toUpperCase();
  if (kind === "button") return text.slice(0, 22);
  return text.slice(0, 34);
}

function buildComposition(
  prompt: string,
  kind: OverlayKind,
  seconds: number
): Composition {
  const [hue, ink] = pickColors(prompt);
  return { text: shortText(prompt, kind), kind, seconds, hue, ink };
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function drawChecker(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const size = 16;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#e7e7ec";
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += size) {
      if ((x / size + y / size) % 2 === 0) ctx.fillRect(x, y, size, size);
    }
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  comp: Composition,
  progress: number
) {
  drawChecker(ctx, w, h);
  const p = Math.max(0, Math.min(1, progress));
  const ctxText = comp.text;

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";

  if (comp.kind === "button") {
    const scale = easeOutBack(Math.min(1, p / 0.35));
    const alpha = Math.min(1, p / 0.2);
    ctx.save();
    ctx.globalAlpha = alpha;
    const fontSize = Math.round(h * 0.11);
    ctx.font = `700 ${fontSize}px system-ui, sans-serif`;
    const padX = fontSize * 0.9;
    const padY = fontSize * 0.6;
    const tw = ctx.measureText(ctxText).width;
    const bw = tw + padX * 2;
    const bh = fontSize + padY * 2;
    const cx = w / 2;
    const cy = h / 2;
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = comp.hue;
    roundRect(ctx, -bw / 2, -bh / 2, bw, bh, bh / 2);
    ctx.fill();
    ctx.fillStyle = comp.ink;
    ctx.textAlign = "center";
    ctx.fillText(ctxText, 0, 1);
    ctx.restore();
  } else if (comp.kind === "lower_third") {
    const slide = easeOutCubic(Math.min(1, p / 0.4));
    const barH = Math.round(h * 0.16);
    const y = h - barH - Math.round(h * 0.12);
    const fullW = w * 0.7;
    const barW = fullW * slide;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p / 0.15);
    ctx.fillStyle = comp.hue;
    ctx.fillRect(0, y, barW, barH);
    ctx.fillStyle = comp.ink;
    ctx.font = `700 ${Math.round(barH * 0.5)}px system-ui, sans-serif`;
    const label = ctxText.slice(0, 30);
    if (barW > 40) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, y, barW, barH);
      ctx.clip();
      ctx.fillText(label, Math.round(h * 0.06), y + barH / 2);
      ctx.restore();
    }
    ctx.restore();
  } else if (comp.kind === "notification") {
    const drop = easeOutCubic(Math.min(1, p / 0.35));
    const cardW = w * 0.72;
    const cardH = h * 0.22;
    const x = (w - cardW) / 2;
    const targetY = h * 0.1;
    const y = -cardH + (targetY + cardH) * drop;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p / 0.2);
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, x, y, cardW, cardH, 14);
    ctx.fill();
    ctx.fillStyle = comp.hue;
    roundRect(ctx, x + 14, y + cardH / 2 - 12, 24, 24, 12);
    ctx.fill();
    ctx.fillStyle = "#1b1b1f";
    ctx.font = `600 ${Math.round(cardH * 0.28)}px system-ui, sans-serif`;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 52, y, cardW - 66, cardH);
    ctx.clip();
    ctx.fillText(ctxText.slice(0, 30), x + 52, y + cardH / 2);
    ctx.restore();
    ctx.restore();
  } else {
    const letters = ctxText.split("");
    const per = 0.6 / Math.max(1, letters.length);
    ctx.textAlign = "center";
    ctx.font = `800 ${Math.round(h * 0.16)}px system-ui, sans-serif`;
    const total = ctx.measureText(ctxText).width;
    let x = w / 2 - total / 2;
    letters.forEach((letter, i) => {
      const start = i * per;
      const local = Math.max(0, Math.min(1, (p - start) / 0.25));
      const e = easeOutCubic(local);
      ctx.save();
      ctx.globalAlpha = e;
      ctx.fillStyle = comp.hue;
      ctx.fillText(letter, x + ctx.measureText(letter).width / 2, h / 2 + (1 - e) * h * 0.1);
      ctx.restore();
      x += ctx.measureText(letter).width;
    });
  }
}

export function OverlayMaker(props?: Partial<NativePageProps> & { strings?: UiStrings }) {
  const strings = props?.strings;
  const t = strings ?? uiStringsFor("en");
  const KIND_LABELS: Record<OverlayKind, string> = {
    lower_third: t.toolKindLowerThird,
    button: t.toolKindButton,
    notification: t.toolKindNotification,
    title: t.toolKindTitle,
  };

  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState(3);
  const [kind, setKind] = useState<OverlayKind>("button");
  const [state, setState] = useState<State>("idle");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState(t.toolStatusIdle);
  const [playing, setPlaying] = useState(false);
  const [warned, setWarned] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const pausedAtRef = useRef(0);
  const compRef = useRef<Composition | null>(null);
  const promptRef = useRef<HTMLTextAreaElement | null>(null);

  const ready = prompt.trim().length > 0;
  const tooShort = ready && prompt.trim().length < MIN_PROMPT;

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const paint = useCallback((comp: Composition, progressValue: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFrame(ctx, w, h, comp, progressValue);
  }, []);

  const runLoop = useCallback(
    (comp: Composition, from: number) => {
      stopLoop();
      const startedAt = performance.now() - from * comp.seconds * 1000;
      startRef.current = startedAt;
      const tick = () => {
        const elapsed = (performance.now() - startedAt) / 1000;
        const p = elapsed / comp.seconds;
        paint(comp, p);
        setProgress(Math.min(100, Math.round(p * 100)));
        if (p >= 1) {
          setPlaying(false);
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [paint, stopLoop]
  );

  useEffect(() => () => stopLoop(), [stopLoop]);

  const start = useCallback(() => {
    if (!ready) {
      promptRef.current?.focus();
      setMessage(t.toolStatusEmpty);
      return;
    }
    const comp = buildComposition(prompt, kind, duration);
    compRef.current = comp;
    setState("working");
    setProgress(0);
    setWarned(tooShort);
    setMessage(t.toolStatusWorking);
    window.setTimeout(() => {
      setState("ready");
      setPlaying(true);
      setMessage(t.toolStatusReady);
      runLoop(comp, 0);
    }, 650);
  }, [duration, kind, prompt, ready, runLoop, t, tooShort]);

  const togglePlay = useCallback(() => {
    const comp = compRef.current;
    if (!comp) return;
    if (playing) {
      stopLoop();
      const elapsed = (performance.now() - startRef.current) / 1000;
      pausedAtRef.current = Math.min(comp.seconds, elapsed);
      setPlaying(false);
      paint(comp, pausedAtRef.current / comp.seconds);
      setMessage(t.toolStatusPaused);
    } else {
      setPlaying(true);
      setMessage(t.toolStatusReady);
      runLoop(comp, pausedAtRef.current / comp.seconds);
    }
  }, [paint, playing, runLoop, stopLoop, t]);

  const replay = useCallback(() => {
    const comp = compRef.current;
    if (!comp) return;
    pausedAtRef.current = 0;
    setPlaying(true);
    setMessage(t.toolStatusReady);
    runLoop(comp, 0);
  }, [runLoop, t]);

  const download = useCallback(
    (format: "webm" | "png") => {
      const canvas = canvasRef.current;
      const comp = compRef.current;
      if (!canvas || !comp) return;
      const name = `vibe-motion-${comp.kind}-${comp.seconds}s`;
      if (format === "png") {
        const link = document.createElement("a");
        link.download = `${name}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        setMessage(t.toolDownloadPngReady);
        return;
      }
      if (typeof MediaRecorder === "undefined") {
        setMessage(t.toolDownloadWebmUnsupported);
        return;
      }
      const stream = canvas.captureStream(30);
      const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6_000_000 });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `${name}.webm`;
        link.href = url;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
        setMessage(t.toolDownloadWebmReady);
      };
      recorder.start();
      setState("working");
      setPlaying(true);
      setMessage(t.toolStatusRecording);
      runLoop(comp, 0);
      window.setTimeout(() => {
        stopLoop();
        setPlaying(false);
        recorder.stop();
        setState("ready");
      }, comp.seconds * 1000 + 120);
    },
    [runLoop, stopLoop, t]
  );

  return (
    <div
      className="tool"
      id="overlay-maker"
      data-tool-root="overlay-preview"
      data-tool-state={state}
    >
      <div className="tool__controls">
        <div className="tool__field">
          <label className="tool__label" htmlFor="overlay-prompt">
            {t.toolLabel}
          </label>
          <textarea
            id="overlay-prompt"
            ref={promptRef}
            className="tool__textarea"
            data-tool-input="prompt"
            value={prompt}
            rows={3}
            placeholder={t.toolPlaceholder}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <p className="tool__hint" data-tool-hint>
            {t.toolHint}
          </p>
        </div>

        <div className="tool__row">
          <div className="tool__field tool__field--half">
            <label className="tool__label" htmlFor="overlay-length">
              {t.toolDurationLabel}
            </label>
            <select
              id="overlay-length"
              className="tool__select"
              data-tool-input="duration"
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
            >
              {LENGTHS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="tool__field tool__field--half">
            <label className="tool__label" htmlFor="overlay-kind">
              {t.toolTypeLabel}
            </label>
            <select
              id="overlay-kind"
              className="tool__select"
              data-tool-input="overlay_type"
              value={kind}
              onChange={(event) => setKind(event.target.value as OverlayKind)}
            >
              {KINDS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          className="tool__primary"
          data-tool-primary
          aria-disabled={ready ? undefined : "true"}
          onClick={start}
        >
          {ready ? t.toolActionReady : t.toolActionNotReady}
        </button>

        <p
          className="tool__status"
          data-tool-status
          data-tool-status-state={state}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>

        {warned && tooShort ? (
          <p className="tool__warning" role="status">
            {t.toolWarningShort}
          </p>
        ) : null}

        {state === "working" ? (
          <div className="tool__progress">
            <div
              className="tool__bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label={t.toolProgressLabel}
            >
              <span className="tool__bar-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="tool__stage">{t.toolStatusWorking}</p>
          </div>
        ) : null}
      </div>

      <div className="tool__output" data-tool-output data-tool-result-state={state}>
        <canvas className="tool__canvas" ref={canvasRef} aria-hidden="true" />
        <div className="tool__transport">
          <button
            type="button"
            className="tool__ghost"
            onClick={togglePlay}
            aria-disabled={state !== "ready" ? "true" : undefined}
            aria-label={playing ? t.toolPause : t.toolPlay}
          >
            {playing ? t.toolPause : t.toolPlay}
          </button>
          <button
            type="button"
            className="tool__ghost"
            onClick={replay}
            aria-disabled={state !== "ready" ? "true" : undefined}
            aria-label={t.toolReplay}
          >
            {t.toolReplay}
          </button>
          <span className="tool__type">{KIND_LABELS[kind]}</span>
        </div>
        <div className="tool__downloads">
          <button
            type="button"
            className="tool__ghost"
            aria-disabled={state !== "ready" ? "true" : undefined}
            onClick={() => download("webm")}
          >
            {t.toolDownloadWebm}
          </button>
          <button
            type="button"
            className="tool__ghost"
            aria-disabled={state !== "ready" ? "true" : undefined}
            onClick={() => download("png")}
          >
            {t.toolDownloadPng}
          </button>
          <button type="button" className="tool__ghost" onClick={start}>
            {t.toolReset}
          </button>
        </div>
        <p className="tool__privacy">{t.toolPrivacyLine}</p>
      </div>
    </div>
  );
}

export default OverlayMaker;
