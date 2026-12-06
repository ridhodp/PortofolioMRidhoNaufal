"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Settings = {
  fontScale: number;
  contrast: boolean;
  links: boolean;
  spacing: boolean;
  readableFont: boolean;
  noMotion: boolean;
};

const DEFAULTS: Settings = {
  fontScale: 100,
  contrast: false,
  links: false,
  spacing: false,
  readableFont: false,
  noMotion: false,
};

const FONT_STEPS = [100, 112.5, 125, 150];
const STORAGE_KEY = "a11y";

// Class names toggled on <html>; styles live in globals.css.
const CLASS_MAP: Record<Exclude<keyof Settings, "fontScale">, string> = {
  contrast: "a11y-contrast",
  links: "a11y-links",
  spacing: "a11y-spacing",
  readableFont: "a11y-font",
  noMotion: "a11y-motion",
};

const TOGGLES: { key: keyof typeof CLASS_MAP; label: string; hint: string }[] = [
  { key: "contrast", label: "Kontras tinggi", hint: "Warna hitam-putih yang tegas" },
  { key: "links", label: "Garis bawah tautan", hint: "Tandai semua tautan" },
  { key: "spacing", label: "Spasi teks lega", hint: "Jarak huruf & baris lebih lebar" },
  { key: "readableFont", label: "Huruf mudah dibaca", hint: "Ramah disleksia" },
  { key: "noMotion", label: "Hentikan animasi", hint: "Kurangi gerakan di layar" },
];

function applySettings(s: Settings) {
  const root = document.documentElement;
  root.style.fontSize = s.fontScale === 100 ? "" : `${s.fontScale}%`;
  (Object.keys(CLASS_MAP) as (keyof typeof CLASS_MAP)[]).forEach((key) => {
    root.classList.toggle(CLASS_MAP[key], s[key]);
  });
}

// Long utterances get cut off in some browsers, so speak sentence by sentence.
function splitIntoChunks(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .reduce<string[]>((chunks, sentence) => {
      const last = chunks[chunks.length - 1];
      if (last && last.length + sentence.length < 200) {
        chunks[chunks.length - 1] = `${last} ${sentence}`;
      } else if (sentence.trim()) {
        chunks.push(sentence.trim());
      }
      return chunks;
    }, []);
}

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [speaking, setSpeaking] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Settings are already applied before paint by the script in layout.tsx.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setSettings({ ...DEFAULTS, ...JSON.parse(saved) });
    } catch {}
    setTtsSupported("speechSynthesis" in window);
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const update = (next: Settings) => {
    setSettings(next);
    applySettings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, close]);

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const speak = (text: string) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const chunks = splitIntoChunks(text);
    if (!chunks.length) return;
    const voice =
      synth.getVoices().find((v) => v.lang.toLowerCase().startsWith("id")) ?? null;
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = "id-ID";
      u.voice = voice;
      u.rate = 0.95;
      if (i === chunks.length - 1) u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      synth.speak(u);
    });
    setSpeaking(true);
  };

  const readSelectionOrPage = () => {
    const selected = window.getSelection()?.toString().trim();
    if (selected) {
      speak(selected);
      return;
    }
    const main = document.querySelector("main");
    if (!main) return;
    // Skip the navbar and this menu so only the page content is read.
    const clone = main.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("nav, [data-a11y-skip], script, style").forEach((el) => el.remove());
    speak(clone.innerText || clone.textContent || "");
  };

  const fontIndex = FONT_STEPS.indexOf(settings.fontScale);
  const changeFont = (dir: 1 | -1) => {
    const i = Math.min(FONT_STEPS.length - 1, Math.max(0, (fontIndex === -1 ? 0 : fontIndex) + dir));
    update({ ...settings, fontScale: FONT_STEPS[i] });
  };

  const isModified =
    JSON.stringify(settings) !== JSON.stringify(DEFAULTS);

  return (
    <div data-a11y-skip>
      <button
        ref={buttonRef}
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="Menu aksesibilitas"
        title="Menu aksesibilitas"
        className={cn(
          "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-40 rounded-full border p-3 transition-colors",
          open || isModified
            ? "border-accent bg-accent text-accent-contrast"
            : "bg-background-secondary text-text-secondary hover:border-accent hover:text-accent"
        )}
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="4" r="2" />
          <path d="M4 8l8 2 8-2" />
          <path d="M12 10v5" />
          <path d="M9 22l3-7 3 7" />
        </svg>
      </button>

      {open && (
        <div
          ref={panelRef}
          id="a11y-panel"
          role="dialog"
          aria-labelledby="a11y-title"
          className="fixed bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+3.75rem)] left-5 z-50 max-h-[calc(100svh-7rem)] w-[min(20rem,calc(100vw-2.5rem))] overflow-y-auto rounded-lg border bg-background-secondary p-4 shadow-card"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 id="a11y-title" className="text-base font-semibold text-text-primary">
              Aksesibilitas
            </h2>
            <button
              onClick={close}
              aria-label="Tutup menu aksesibilitas"
              className="rounded p-1 text-text-secondary hover:text-text-primary"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <fieldset className="mt-4">
            <legend className="eyebrow">Ukuran teks</legend>
            <div className="mt-2 flex items-center gap-2">
              <button
                onClick={() => changeFont(-1)}
                disabled={fontIndex <= 0}
                aria-label="Perkecil teks"
                className="btn-secondary flex-1 px-2 disabled:opacity-40"
              >
                A−
              </button>
              <span className="w-14 text-center text-sm text-text-primary" aria-live="polite">
                {settings.fontScale}%
              </span>
              <button
                onClick={() => changeFont(1)}
                disabled={fontIndex === FONT_STEPS.length - 1}
                aria-label="Perbesar teks"
                className="btn-secondary flex-1 px-2 disabled:opacity-40"
              >
                A+
              </button>
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className="eyebrow">Tampilan</legend>
            <div className="mt-2 grid gap-2">
              {TOGGLES.map(({ key, label, hint }) => (
                <button
                  key={key}
                  onClick={() => update({ ...settings, [key]: !settings[key] })}
                  aria-pressed={settings[key]}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-left transition-colors",
                    settings[key]
                      ? "border-accent bg-accent/10"
                      : "hover:border-text-muted"
                  )}
                >
                  <span>
                    <span className="block text-sm font-medium text-text-primary">{label}</span>
                    <span className="block text-xs text-text-muted">{hint}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 rounded px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold",
                      settings[key] ? "bg-accent text-accent-contrast" : "border text-text-muted"
                    )}
                  >
                    {settings[key] ? "ON" : "OFF"}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          {ttsSupported && (
            <fieldset className="mt-4">
              <legend className="eyebrow">Pembaca suara</legend>
              <p className="mt-1 text-xs text-text-muted">
                Bacakan seluruh halaman, atau blok teks terlebih dahulu untuk membacakan bagian tertentu.
              </p>
              <div className="mt-2 flex gap-2">
                {speaking ? (
                  <button onClick={stopSpeaking} className="btn-primary flex-1">
                    Hentikan suara
                  </button>
                ) : (
                  <button onClick={readSelectionOrPage} className="btn-secondary flex-1">
                    Bacakan teks
                  </button>
                )}
              </div>
            </fieldset>
          )}

          <button
            onClick={() => {
              update(DEFAULTS);
              if (speaking) stopSpeaking();
            }}
            disabled={!isModified}
            className="btn-secondary mt-4 w-full disabled:opacity-40"
          >
            Atur ulang semua
          </button>
        </div>
      )}
    </div>
  );
}
