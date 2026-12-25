"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Locale, Text } from "@/lib/site";

type Preferences = {
  locale: Locale;
  toggleLocale: () => void;
  t: (text: Text) => string;
};

const PreferencesContext = createContext<Preferences | null>(null);

export function SitePreferences({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return (
    <PreferencesContext.Provider
      value={{
        locale,
        toggleLocale: () =>
          setLocale((value) => (value === "ar" ? "en" : "ar")),
        t: (text) => text[locale],
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  const context = useContext(PreferencesContext);
  if (!context)
    throw new Error("useSitePreferences must be used inside SitePreferences");
  return context;
}
