import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { L, LL, Lang } from '@/data/content';

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  /** Pick the string for the current language. */
  t: (s: L) => string;
  /** Pick the string list for the current language. */
  tl: (s: LL) => readonly string[];
  /** Pick and substitute `{name}` placeholders. */
  fmt: (s: L, vars: Record<string, string | number>) => string;
};

const STORAGE_KEY = 'mintai-portfolio-lang';

const LangContext = createContext<LangContextValue | null>(null);

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ko';
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'ko' || q === 'en') return q;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'ko' || stored === 'en') return stored;
  } catch {
    /* storage unavailable — fall through */
  }
  return 'ko';
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(() => setLang(lang === 'ko' ? 'en' : 'ko'), [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      toggle,
      t: (s) => s[lang],
      tl: (s) => s[lang],
      fmt: (s, vars) => s[lang].replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`)),
    }),
    [lang, setLang, toggle],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
