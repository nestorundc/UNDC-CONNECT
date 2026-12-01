"use client";

import { ThemeProvider } from "next-themes";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { DEMO_PROFILE } from "@/data/mock";
import { Profile, SedeId, SchoolId, TurnoId, UserRole } from "@/types";
import { createClient } from "@/lib/supabase/client";

const DEMO_MODE_KEY = "undc-demo-mode";
const DEMO_PROFILE_KEY = "undc-demo-profile";
const DEMO_COOKIE = "undc-demo-mode";

const SCHOOL_IDS: SchoolId[] = ["ingenieria-sistemas", "administracion", "contabilidad", "agronomia", "turismo-hoteleria"];
const SEDE_IDS: SedeId[] = ["san-luis", "san-vicente", "hualcara", "imperial"];
const TURNO_IDS: TurnoId[] = ["mañana", "tarde", "noche"];
const ROLES: UserRole[] = ["estudiante", "docente", "delegado", "admin"];

export type ProfileUpdate = Partial<
  Pick<
    Profile,
    | "nombre"
    | "username"
    | "bio"
    | "codigo_universitario"
    | "escuela_profesional"
    | "ciclo"
    | "turno"
    | "sede_principal"
    | "avatar_url"
    | "cover_url"
    | "rol"
  >
>;

type ProfileRow = {
  id?: string | null;
  email?: string | null;
  nombre?: string | null;
  username?: string | null;
  codigo_universitario?: string | null;
  escuela_profesional?: string | null;
  ciclo?: string | null;
  turno?: string | null;
  sede_principal?: string | null;
  bio?: string | null;
  avatar_url?: string | null;
  cover_url?: string | null;
  verificado?: boolean | null;
  rol?: string | null;
};

type AppContextValue = {
  profile: Profile | null;
  demoMode: boolean;
  loadingProfile: boolean;
  enableDemo: () => void;
  disableDemo: () => void;
  updateProfile: (patch: ProfileUpdate) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

function profileFromUser(user: User): Profile {
  const email = user.email ?? "";
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const fullName = typeof meta.full_name === "string" ? meta.full_name : undefined;
  const avatar = typeof meta.avatar_url === "string" ? meta.avatar_url : undefined;
  return {
    id: user.id,
    nombre: fullName || email.split("@")[0] || "Usuario UNDC",
    username: (email.split("@")[0] || "usuario").replace(/[^a-z0-9]/gi, ".").toLowerCase(),
    email,
    avatar_url: avatar ?? "",
    cover_url: "",
    codigo_universitario: "",
    escuela_profesional: "ingenieria-sistemas",
    ciclo: "I",
    turno: "mañana",
    sede_principal: "san-luis",
    bio: "",
    verificado: false,
    rol: "estudiante"
  };
}

function normalizeProfile(base: Profile, row: ProfileRow): Profile {
  return {
    ...base,
    id: row.id ?? base.id,
    email: row.email ?? base.email,
    nombre: row.nombre || base.nombre,
    username: row.username || base.username,
    codigo_universitario: row.codigo_universitario ?? "",
    escuela_profesional: SCHOOL_IDS.includes(row.escuela_profesional as SchoolId)
      ? (row.escuela_profesional as SchoolId)
      : base.escuela_profesional,
    ciclo: row.ciclo ?? base.ciclo,
    turno: TURNO_IDS.includes(row.turno as TurnoId) ? (row.turno as TurnoId) : base.turno ?? "mañana",
    sede_principal: SEDE_IDS.includes(row.sede_principal as SedeId)
      ? (row.sede_principal as SedeId)
      : base.sede_principal,
    bio: row.bio ?? "",
    avatar_url: row.avatar_url ?? base.avatar_url,
    cover_url: row.cover_url ?? base.cover_url,
    verificado: row.verificado ?? false,
    rol: ROLES.includes(row.rol as UserRole) ? (row.rol as UserRole) : base.rol ?? "estudiante"
  };
}

function readDemoProfile(): Profile {
  if (typeof window === "undefined") return DEMO_PROFILE;
  try {
    const raw = localStorage.getItem(DEMO_PROFILE_KEY);
    if (raw) return { ...DEMO_PROFILE, ...(JSON.parse(raw) as Partial<Profile>) };
  } catch {
    // ignore malformed demo data
  }
  return DEMO_PROFILE;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [demoMode, setDemoMode] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  const enableDemo = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(DEMO_MODE_KEY, "1");
      document.cookie = `${DEMO_COOKIE}=1; path=/; max-age=604800; samesite=lax`;
    }
    setDemoMode(true);
  }, []);

  const disableDemo = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(DEMO_MODE_KEY);
      document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0; samesite=lax`;
    }
    setDemoMode(false);
    setProfile(null);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(DEMO_MODE_KEY) === "1") setDemoMode(true);
  }, []);

  useEffect(() => {
    let mounted = true;
    setLoadingProfile(true);
    const supabase = createClient();

    async function load() {
      if (demoMode) {
        if (mounted) {
          setProfile(readDemoProfile());
          setLoadingProfile(false);
        }
        return;
      }

      if (!supabase) {
        if (mounted) enableDemo();
        return;
      }

      const {
        data: { user }
      } = await supabase.auth.getUser();
      if (!mounted) return;

      if (!user?.email) {
        setProfile(null);
        setLoadingProfile(false);
        return;
      }

      const base = profileFromUser(user);
      const { data: row } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      if (!mounted) return;

      setProfile(row ? normalizeProfile(base, row as ProfileRow) : base);
      setLoadingProfile(false);
    }

    load();
    return () => {
      mounted = false;
    };
  }, [demoMode, enableDemo]);

  const updateProfile = useCallback(
    async (patch: ProfileUpdate): Promise<{ ok: boolean; message?: string }> => {
      if (!profile) return { ok: false, message: "No hay una sesión activa." };

      const next: Profile = {
        ...profile,
        ...patch,
        nombre: (patch.nombre ?? profile.nombre).trim() || profile.nombre,
        username: (patch.username ?? profile.username).replace(/^@/, "").trim() || profile.username
      };
      setProfile(next);

      if (demoMode) {
        try {
          localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return { ok: true, message: "Perfil actualizado en modo demo." };
      }

      const supabase = createClient();
      if (!supabase) {
        return { ok: false, message: "Supabase no está configurado. Los cambios solo se aplicaron en esta sesión." };
      }

      const { error } = await supabase.from("profiles").upsert(
        {
          id: next.id,
          email: next.email,
          nombre: next.nombre,
          username: next.username,
          codigo_universitario: next.codigo_universitario || null,
          escuela_profesional: next.escuela_profesional,
          ciclo: next.ciclo || null,
          turno: next.turno ?? "mañana",
          sede_principal: next.sede_principal,
          bio: next.bio || null,
          avatar_url: next.avatar_url || null,
          cover_url: next.cover_url || null,
          rol: next.rol ?? "estudiante"
        },
        { onConflict: "id" }
      );

      if (error) {
        return {
          ok: false,
          message: `No se pudo guardar en Supabase: ${error.message}. Asegúrate de ejecutar la migración de la columna "turno".`
        };
      }

      await supabase.auth.updateUser({ data: { full_name: next.nombre, avatar_url: next.avatar_url } });
      return { ok: true, message: "Perfil actualizado correctamente." };
    },
    [profile, demoMode]
  );

  const logout = useCallback(async () => {
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch {
        // ignore sign-out errors
      }
    }
    disableDemo();
    setProfile(null);
    if (typeof window !== "undefined") window.location.href = "/login";
  }, [disableDemo]);

  const value = useMemo<AppContextValue>(
    () => ({
      profile,
      demoMode,
      loadingProfile,
      enableDemo,
      disableDemo,
      updateProfile,
      logout
    }),
    [profile, demoMode, loadingProfile, enableDemo, disableDemo, updateProfile, logout]
  );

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
