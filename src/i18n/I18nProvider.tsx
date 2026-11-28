"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "./config";
import { getDict, type Dict } from "./index";

const Ctx = createContext<{ locale: Locale; t: Dict }>({ locale: "es", t: getDict("es") });

/** Da el idioma a los componentes de cliente. Solo recibe el código: los textos se importan aquí. */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <Ctx.Provider value={{ locale, t: getDict(locale) }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  return useContext(Ctx);
}
