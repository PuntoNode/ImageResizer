"use client";

import { useEffect, useRef, useState } from "react";
import { PhotoScene } from "@/components/hero/PhotoScene";
import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { DownloadIcon, SectionHeading } from "@/components/ui";
import type { PlatformId } from "@/config/formats";
import { useI18n } from "@/i18n/I18nProvider";

const DURATION = 6000;

/** Demostración animada de cada paso (decorativa). */
function Demo({ step }: { step: number }) {
  const t = useI18n().t.howItWorks;
  if (step === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-5 p-6">
        <div className="relative flex h-44 w-full max-w-xs items-center justify-center rounded-2xl border-2 border-dashed border-white/20">
          <div className="crop-corners absolute inset-2 text-brand-light/60 [--l:18px]" />
          <div className="anim-drop-in relative h-28 w-24 overflow-hidden rounded-lg shadow-2xl ring-2 ring-white/30">
            <PhotoScene id="demo1" />
          </div>
        </div>
        <div className="anim-fade-up flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10" style={{ animationDelay: "0.8s" }}>
          <span className="h-8 w-8 overflow-hidden rounded-md">
            <PhotoScene id="demo1b" className="h-full w-full" />
          </span>
          <span className="text-left">
            <span className="block text-sm font-bold text-cloud">{t.demoFile}</span>
            <span className="font-mono text-xs text-haze">4000 × 3000 px</span>
          </span>
          <span className="ml-2 rounded-md bg-pine-shade px-2 py-0.5 text-xs font-bold text-mint">{t.demoReady}</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    const chips: PlatformId[] = ["instagram", "tiktok", "youtube", "whatsapp"];
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 p-6">
        <div className="flex flex-wrap justify-center gap-2">
          {chips.map((id, i) => (
            <span
              key={id}
              className="anim-pop flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cloud ring-1 ring-white/15"
              style={{ animationDelay: `${0.15 * i}s` }}
            >
              <PlatformIcon id={id} colored className="h-5 w-5" />
            </span>
          ))}
        </div>
        <div className="anim-fade-up relative" style={{ animationDelay: "0.6s" }}>
          <div className="relative h-44 w-32 overflow-hidden rounded-lg ring-1 ring-white/25">
            <div className="anim-pan absolute inset-y-0 left-0 w-[160%]">
              <PhotoScene id="demo2" />
            </div>
          </div>
          <div className="crop-corners absolute -inset-2 text-accent [--l:14px]" />
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-bold text-ink">9:16</span>
        </div>
      </div>
    );
  }

  const sizes = ["412 KB", "538 KB", "301 KB"];
  const files = t.demoFiles.map((name, i) => ({ name, size: sizes[i] }));
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-6">
      {files.map((f, i) => (
        <div
          key={f.name}
          className="anim-fade-up flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10"
          style={{ animationDelay: `${0.25 * i}s` }}
        >
          <span className="h-8 w-8 shrink-0 overflow-hidden rounded-md">
            <PhotoScene id={`demo3-${i}`} className="h-full w-full" />
          </span>
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-cloud">{f.name}</span>
          <span className="font-mono text-xs text-haze">{f.size}</span>
        </div>
      ))}
      <div className="anim-fade-up mt-2 rounded-xl bg-brand p-3 text-white" style={{ animationDelay: "0.8s" }}>
        <div className="flex items-center justify-between text-sm font-bold">
          <span className="flex items-center gap-2">
            <DownloadIcon className="h-4 w-4" /> {t.demoZip}
          </span>
          <span className="anim-pop font-mono text-xs" style={{ animationDelay: "2.2s" }}>
            {t.demoDone}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div className="anim-grow-x h-full bg-accent" style={{ animationDelay: "0.9s" }} />
        </div>
      </div>
    </div>
  );
}

/** "Cómo funciona": pasos que avanzan solos (con barra de progreso) y una demostración de cada uno. */
export function HowItWorks({ target }: { target: string }) {
  const t = useI18n().t.howItWorks;
  const STEPS = t.steps;
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    // Solo avanza mientras la sección está en pantalla (ahorra CPU y el usuario ve el paso 1 al llegar).
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setVisible(true);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused || !visible) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), DURATION);
    return () => clearTimeout(timer);
  }, [step, auto, paused, visible, STEPS.length]);

  return (
    <section ref={ref} aria-labelledby="como-funciona" className="cv-auto scroll-mt-24">
      <SectionHeading
        id="como-funciona"
        eyebrow={t.eyebrow}
        title={t.title(target)}
        intro={t.intro}
      />

      <div
        className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_80px_-40px_rgb(11_17_32/0.35)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] dark:border-line-dark dark:bg-night"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <ol className="flex flex-col gap-2 p-3 sm:p-4">
          {STEPS.map((s, i) => {
            const active = i === step;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  aria-current={active ? "step" : undefined}
                  onClick={() => {
                    setStep(i);
                    setAuto(false);
                  }}
                  className={`relative flex w-full gap-4 overflow-hidden rounded-2xl p-4 text-left transition-colors focus-visible:outline-3 focus-visible:outline-brand dark:focus-visible:outline-brand-light ${
                    active ? "bg-fog dark:bg-night-2" : "hover:bg-fog/60 dark:hover:bg-night-2/60"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold transition-colors ${
                      active ? "bg-brand text-white dark:bg-brand-light dark:text-ink" : "bg-fog text-graphite dark:bg-night-2 dark:text-silver"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-extrabold">{s.title}</span>
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                        active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 lg:grid-rows-[1fr] lg:opacity-70"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="mt-1 block leading-relaxed text-graphite dark:text-silver">{s.text}</span>
                      </span>
                    </span>
                  </span>
                  {active && auto && (
                    <span aria-hidden className="absolute inset-x-4 bottom-0 h-0.5 overflow-hidden rounded-full bg-line dark:bg-line-dark">
                      <span
                        key={step}
                        className="block h-full origin-left bg-brand dark:bg-brand-light"
                        style={{ animation: `grow-x ${DURATION}ms linear both`, animationPlayState: paused || !visible ? "paused" : "running" }}
                      />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <div aria-hidden className="relative min-h-80 bg-ink">
          <div className="bg-grid absolute inset-0 opacity-80" />
          <div className="absolute -right-24 -top-24 h-72 w-72 bg-[radial-gradient(closest-side,rgb(59_63_184/0.45),transparent)]" />
          <div key={step} className="relative h-full">
            <Demo step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}
