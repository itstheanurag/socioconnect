"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Image as ImageIcon, Upload } from "lucide-react";

interface ImagePreset {
  id: string;
  label: string;
  width: number;
  height: number;
  ratio: string;
}

const PRESETS: ImagePreset[] = [
  { id: "x-post", label: "X / Twitter Post", width: 1600, height: 900, ratio: "16:9" },
  { id: "linkedin-post", label: "LinkedIn Landscape", width: 1200, height: 627, ratio: "1.91:1" },
  { id: "ig-square", label: "Instagram Square", width: 1080, height: 1080, ratio: "1:1" },
  { id: "vertical", label: "YouTube Shorts / Reels", width: 1080, height: 1920, ratio: "9:16" },
  { id: "yt-thumb", label: "YouTube Thumbnail", width: 1280, height: 720, ratio: "16:9" },
  { id: "og-card", label: "OpenGraph / Blog Card", width: 1200, height: 630, ratio: "1.91:1" },
  { id: "x-header", label: "X Profile Header", width: 1500, height: 500, ratio: "3:1" },
];

type FitMode = "cover" | "contain";

export function ImageResizerTool() {
  const [preset, setPreset] = useState<ImagePreset>(PRESETS[0]);
  const [fitMode, setFitMode] = useState<FitMode>("cover");
  const [bgColor, setBgColor] = useState("#171615");
  const [fileName, setFileName] = useState<string>("social-export");
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImgEl(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = preset.width;
    canvas.height = preset.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, preset.width, preset.height);

    if (!imgEl) {
      // Draw subtle placeholder frame
      ctx.strokeStyle = "rgba(240, 236, 230, 0.16)";
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, preset.width - 48, preset.height - 48);
      ctx.fillStyle = "rgba(237, 233, 227, 0.5)";
      ctx.font = `600 ${Math.round(Math.min(preset.width, preset.height) * 0.055)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${preset.width} × ${preset.height} (${preset.ratio})`, preset.width / 2, preset.height / 2);
      return;
    }

    const imgRatio = imgEl.width / imgEl.height;
    const targetRatio = preset.width / preset.height;

    let drawW = preset.width;
    let drawH = preset.height;
    let offsetX = 0;
    let offsetY = 0;

    if (fitMode === "cover") {
      if (imgRatio > targetRatio) {
        drawH = preset.height;
        drawW = drawH * imgRatio;
        offsetX = (preset.width - drawW) / 2;
      } else {
        drawW = preset.width;
        drawH = drawW / imgRatio;
        offsetY = (preset.height - drawH) / 2;
      }
    } else {
      if (imgRatio > targetRatio) {
        drawW = preset.width;
        drawH = drawW / imgRatio;
        offsetY = (preset.height - drawH) / 2;
      } else {
        drawH = preset.height;
        drawW = drawH * imgRatio;
        offsetX = (preset.width - drawW) / 2;
      }
    }

    ctx.drawImage(imgEl, offsetX, offsetY, drawW, drawH);
  }, [imgEl, preset, fitMode, bgColor]);

  const handleDownload = (format: "image/png" | "image/jpeg") => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ext = format === "image/png" ? "png" : "jpg";
    const link = document.createElement("a");
    link.download = `${fileName}-${preset.id}-${preset.width}x${preset.height}.${ext}`;
    link.href = canvas.toDataURL(format, 0.92);
    link.click();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-5 rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
            1. Upload Image (100% Local)
          </label>
          <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#f0ece6]/[0.2] bg-[var(--surface-sunken)] px-4 py-7 text-center transition-colors hover:border-rose-400/50">
            <Upload className="h-5 w-5 text-rose-300" />
            <span className="mt-2 text-xs font-medium text-neutral-200">
              {imgEl ? `Loaded: ${fileName} (${imgEl.width}×${imgEl.height})` : "Click to select PNG, JPG, or WebP"}
            </span>
            <span className="mt-1 font-mono text-[10px] text-neutral-500">
              Processed locally in your browser — never uploaded
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>
        </div>

        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
            2. Choose Platform Preset
          </span>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPreset(p)}
                className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                  preset.id === p.id
                    ? "border-rose-400/50 bg-rose-500/15"
                    : "border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] hover:border-[#f0ece6]/[0.24]"
                }`}
              >
                <div className="text-xs font-semibold text-neutral-100">{p.label}</div>
                <div className="mt-0.5 font-mono text-[10px] text-neutral-400">
                  {p.width}×{p.height} · {p.ratio}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              3. Fit Mode
            </span>
            <div className="mt-2 flex gap-2">
              {(["cover", "contain"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFitMode(mode)}
                  className={`flex-1 rounded-lg border px-3 py-2 font-mono text-[11px] uppercase cursor-pointer ${
                    fitMode === mode
                      ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                      : "border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-400"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="canvas-bg"
              className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400"
            >
              Pad Background
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="canvas-bg"
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-[#f0ece6]/[0.14] bg-transparent"
              />
              <span className="font-mono text-xs text-neutral-300">{bgColor}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between border-b border-[#f0ece6]/[0.08] pb-4">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300">
              <ImageIcon className="h-3.5 w-3.5 text-rose-300" />
              Live Export Preview
            </span>
            <span className="font-mono text-[11px] text-neutral-400">
              {preset.width} × {preset.height}px
            </span>
          </div>

          <div className="mt-5 flex min-h-[300px] items-center justify-center rounded-xl border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-4">
            <canvas
              ref={canvasRef}
              className="max-h-[420px] max-w-full rounded-lg border border-[#f0ece6]/[0.12] object-contain"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!imgEl}
            onClick={() => handleDownload("image/png")}
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-semibold text-neutral-100 transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download PNG
          </button>
          <button
            type="button"
            disabled={!imgEl}
            onClick={() => handleDownload("image/jpeg")}
            className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.16] bg-[var(--surface-elevated)] px-5 py-2.5 text-xs font-semibold text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.3] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download JPG
          </button>
        </div>
      </div>
    </div>
  );
}
