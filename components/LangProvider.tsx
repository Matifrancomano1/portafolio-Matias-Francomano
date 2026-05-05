"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { t, Lang } from "@/data/translations";

interface LangCtx {
  lang: Lang;
  toggleLang: () => void;
  tr: (typeof t)["en"];
}

const LangContext = createContext<LangCtx>({
  lang: "en",
  toggleLang: () => {},
  tr: t.en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const toggleLang = () => setLang((l) => (l === "en" ? "es" : "en"));
  return (
    <LangContext.Provider value={{ lang, toggleLang, tr: t[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
