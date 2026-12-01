"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/components/providers";
import { CARRERAS, SEDES } from "@/data/undc";
import { BadgeCheck, BookOpen, MapPin, GraduationCap } from "lucide-react";

export default function PerfilPage() {
  const { profile } = useApp();
  if (!profile) return <AppShell><div className="card p-6">Inicia sesión para ver tu perfil.</div></AppShell>;
  const carrera = CARRERAS[profile.escuela_profesional];
  const sede = SEDES[profile.sede_principal];
  return (
    <AppShell>
      <div className="max-w-[900px] mx-auto space-y-4">
        <div className="card overflow-hidden">
          <div className="h-52 bg-campus-gradient" style={profile.cover_url ? { backgroundImage: `url(${profile.cover_url})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />
          <div className="p-5 -mt-12 flex flex-col sm:flex-row gap-4 sm:items-end">
            <Avatar src={profile.avatar_url} name={profile.nombre} size={96} className="ring-4 ring-white dark:ring-brand-cardDark" />
            <div className="flex-1">
              <h1 className="text-2xl font-bold flex items-center gap-2">{profile.nombre} {profile.verificado && <BadgeCheck className="text-brand-blue2" />}</h1>
              <p className="muted">@{profile.username} · {profile.email}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge>{profile.codigo_universitario}</Badge>
                <Badge className="bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-200">Ciclo {profile.ciclo}</Badge>
                {profile.rol && <Badge className="bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200">{profile.rol}</Badge>}
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-5 space-y-3">
            <h2 className="font-semibold">Información académica</h2>
            <div className="text-sm flex gap-2"><GraduationCap size={16} className="text-brand-blue2 mt-0.5" /><div><div className="font-medium">{carrera.nombre}</div><div className="muted">{carrera.facultad}</div></div></div>
            <div className="text-sm flex gap-2"><MapPin size={16} className="text-brand-green mt-0.5" /><div><div className="font-medium">{sede.nombre}</div><div className="muted">{sede.distrito}</div></div></div>
            <div className="text-sm flex gap-2"><BookOpen size={16} className="text-brand-gold mt-0.5" /><div><div className="font-medium">Bio</div><div className="muted">{profile.bio}</div></div></div>
          </div>
          <div className="card p-5">
            <h2 className="font-semibold mb-2">Integración Auth (Supabase)</h2>
            <p className="text-sm muted">Este perfil se hidrata desde Supabase Auth cuando hay sesión. En modo demo usa un perfil institucional de prueba. El flujo real de Google OAuth está cableado con `hd=undc.edu.pe` y validación `@undc.edu.pe` en callback + trigger SQL.</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
