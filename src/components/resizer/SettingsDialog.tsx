"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { buttonPrimary } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

/** Ventana modal sencilla (<dialog> nativo: Esc cierra y el foco queda dentro). */
export function SettingsDialog({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  const t = useI18n().t.settingsDialog;
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="settings-title"
      className="m-auto w-[min(100vw-1rem,40rem)] max-h-[calc(100dvh-1rem)] rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60 dark:bg-night dark:text-cloud"
    >
      {open && (
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div>
            <h2 id="settings-title" className="text-lg font-extrabold">{t.title}</h2>
            <p className="text-sm text-steel dark:text-haze">{t.subtitle}</p>
          </div>
          {children}
          <div className="flex justify-end">
            <button type="button" className={buttonPrimary} onClick={onClose}>
              {t.done}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
