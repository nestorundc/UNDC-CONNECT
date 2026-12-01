"use client";

import { ThemeProvider } from "next-themes";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEMO_PROFILE } from "@/data/mock";
import { Profile } from "@/types";
import { createClient } from "@/lib/supabase/client";

type AppContextValue = {
  profile: Profile | null;
  demoMode: boolean;
  enableDemo: () => void;
  disableDemo: () => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [demoMode, setDemoMode] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("undc-demo-mode");
    if (stored === "1" || process.env.NEXT_PUBLIC_DEMO_MODE === "true") setDemoMode(true);
  }, []);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;
    async function load() {
      if (demoMode) {
        if (mounted) setProfile(DEMO_PROFILE);
        return;
      }
      if (!supabase) {
        if (mounted) setProfile(null);
        return;
      }
      const { data: { user } } = await supabase.auth.getUser();
      if (!mounted) return;
      if (!user?.email) { setProfile(null); return; }
      setProfile({
        ...DEMO_PROFILE,
        id: user.id,
        email: user.email,
        nombre: user.user_metadata?.full_name || user.email.split("@")[0],
        avatar_url: user.user_metadata?.avatar_url || DEMO_PROFILE.avatar_url,
        username: user.email.split("@")[0].replace(/[^a-z0-9]/gi, ".").toLowerCase(),
      });
    }
    load();
    return () => { mounted = false; };
  }, [demoMode]);

  const value = useMemo<AppContextValue>(() => ({
    profile,
    demoMode,
    enableDemo: () => { localStorage.setItem("undc-demo-mode", "1"); setDemoMode(true); },
    disableDemo: () => { localStorage.removeItem("undc-demo-mode"); setDemoMode(false); setProfile(null); }
  }), [profile, demoMode]);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppContext.Provider value={value}>{children}</AppContext.Provider>
    </ThemeProvider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProviders");
  return ctx;
}
