import { createContext, useContext, useState, type ReactNode } from "react";
import type { Lang } from "./content";

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function t<T extends { en: string; ru: string }>(v: T, lang: Lang): string {
  return v[lang];
}
