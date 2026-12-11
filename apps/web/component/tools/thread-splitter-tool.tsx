"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Trash2 } from "lucide-react";

type NumberingStyle = "fraction" | "dot" | "none";

const SAMPLE_TEXT = `Shipping a product is only half the work. The real leverage comes from adapting one core story for every room your audience hangs out in.

On X, people skim for sharp hooks and concrete numbers. Break dense paragraphs into single-breath ideas so every post earns the next scroll.

On LinkedIn, your first two lines decide whether anyone clicks "See more." Open with the lesson, not the announcement.

On Reddit, drop the marketing adjectives completely. Explain what you built, what broke, and what you learned — then stay in the thread to answer questions.`;

function splitIntoThread(
  rawText: string,
  maxChars: number,
  numbering: NumberingStyle,
): string[] {
  const cleaned = rawText.trim();
  if (!cleaned) return [];

  // Reserve room for numbering suffix like " 10/12"
  const suffixReserve = numbering === "none" ? 0 : 8;
  const effectiveMax = Math.max(40, maxChars - suffixReserve);

  const paragraphs = cleaned
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const chunks: string[] = [];

  for (const para of paragraphs) {
    if (para.length <= effectiveMax) {
      chunks.push(para);
      continue;
    }

    const sentences = para.match(/[^.!?]+[.!?]*\s*/g) || [para];
    let current = "";

    for (const rawSentence of sentences) {
      const sentence = rawSentence.trim();
      if (!sentence) continue;

      if ((current ? `${current} ${sentence}` : sentence).length <= effectiveMax) {
        current = current ? `${current} ${sentence}` : sentence;
      } else {
        if (current) {
          chunks.push(current);
          current = "";
        }

        if (sentence.length <= effectiveMax) {
          current = sentence;
        } else {
          // Word-level fallback for very long sentences
          const words = sentence.split(" ");
          for (const word of words) {
            if ((current ? `${current} ${word}` : word).length <= effectiveMax) {
              current = current ? `${current} ${word}` : word;
            } else {
              if (current) chunks.push(current);
              current = word.slice(0, effectiveMax);
            }
          }
        }
      }
    }

    if (current) chunks.push(current);
  }

  const total = chunks.length;
  return chunks.map((chunk, idx) => {
    if (numbering === "fraction") return `${chunk} (${idx + 1}/${total})`;
    if (numbering === "dot") return `${idx + 1}. ${chunk}`;
    return chunk;
  });
}

export function ThreadSplitterTool() {
  const [text, setText] = useState(SAMPLE_TEXT);
  const [maxChars, setMaxChars] = useState(280);
  const [numbering, setNumbering] = useState<NumberingStyle>("fraction");
  const [copiedIndex, setCopiedIndex] = useState<number | "all" | null>(null);

  const posts = useMemo(
    () => splitIntoThread(text, maxChars, numbering),
    [text, maxChars, numbering],
  );

  const handleCopy = async (content: string, key: number | "all") => {
    await navigator.clipboard.writeText(content);
    setCopiedIndex(key);
    setTimeout(() => setCopiedIndex(null), 1600);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ece6]/[0.08] pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
            Source Draft
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setText(SAMPLE_TEXT)}
              className="rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-300 hover:border-[#f0ece6]/[0.24] cursor-pointer"
            >
              Load sample
            </button>
            <button
              type="button"
              onClick={() => setText("")}
              className="inline-flex items-center gap-1 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400 hover:text-neutral-200 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              Clear
            </button>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          placeholder="Paste your article, launch notes, or rough draft here..."
          className="mt-4 w-full resize-y rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-4 text-sm leading-relaxed text-neutral-100 placeholder:text-neutral-600 focus:border-rose-400/50 focus:outline-none"
        />

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              Platform Limit
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                { label: "X (280)", value: 280 },
                { label: "Bluesky (300)", value: 300 },
                { label: "Threads (500)", value: 500 },
              ].map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => setMaxChars(preset.value)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    maxChars === preset.value
                      ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                      : "border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              Numbering Style
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(
                [
                  { label: "(1/N)", value: "fraction" },
                  { label: "1.", value: "dot" },
                  { label: "None", value: "none" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setNumbering(opt.value)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    numbering === opt.value
                      ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                      : "border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-[#f0ece6]/[0.08] pb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300">
              Thread Preview
            </span>
            <span className="ml-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </span>
          </div>
          {posts.length > 0 && (
            <button
              type="button"
              onClick={() => handleCopy(posts.join("\n\n---\n\n"), "all")}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-200 hover:border-[#f0ece6]/[0.28] cursor-pointer"
            >
              {copiedIndex === "all" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied all
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy thread
                </>
              )}
            </button>
          )}
        </div>

        <div className="mt-4 max-h-[540px] space-y-3 overflow-y-auto pr-1">
          {posts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-8 text-center text-sm text-neutral-500">
              Start typing on the left to split your draft into clean thread posts.
            </div>
          ) : (
            posts.map((post, idx) => (
              <div
                key={`${idx}-${post.slice(0, 16)}`}
                className="rounded-xl border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] p-4"
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
                  <span className="text-rose-300">Post {idx + 1}</span>
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        post.length > maxChars ? "text-red-400" : "text-neutral-500"
                      }
                    >
                      {post.length} / {maxChars}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(post, idx)}
                      className="inline-flex items-center gap-1 text-neutral-400 hover:text-neutral-100 cursor-pointer"
                    >
                      {copiedIndex === idx ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-neutral-200">
                  {post}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
