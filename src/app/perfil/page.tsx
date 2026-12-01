"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/components/providers";
import { CARRERAS, ROLE_LABELS, SEDES, TURNO_OPTIONS } from "@/data/undc";
import { BadgeCheck, BookOpen, Clock, GraduationCap, IdCard, Mail, MapPin, Pencil } from "lucide-react";

export default function PerfilPage() {
  const { profile, loadingProfile } = useApp();

  if (loadingProfile) {
    return (
      <AppShell>
        <div className="card p-6 muted">Cargando perfil...</div>
      </AppShell>
    );
  }

  if (!profile) {
    return (
      <AppShell>
        <div className="card p-6 space-y-3">
          <p className="muted">Inicia sesión para ver tu perfil.</p>
          <Link href="/login" className="btn-primary inline-flex">
            Iniciar sesión
          </Link>
        </div>
      </AppShell>
    );
  }

  const carrera = CARRERAS[profile.escuela_profesional];
  const sede = SEDES[profile.sede_principal];
  const turnoLabel = TURNO_OPTIONS.find((t) => t.value === profile.turno)?.label ?? "Turno no definido";
  const rolLabel = profile.rol ? ROLE_LABELS[profile.rol] : "Estudiante";

  return (
    <AppShell>
      <div className="max-w-[900px] mx-auto space-y-4">
        <div className="card overflow-hidden">
          <div
            className="h-52 bg-campus-gradient"
            style={profile.cover_url ? { backgroundImage: `url(${profile.cover_url})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
          />
          <div className="p-5 -mt-12 flex flex-col sm:flex-row gap-4 sm:items-end">
            <Avatar src={profile.avatar_url} name={profile.nombre} size={96} className="ring-4 ring-white dark:ring-brand-cardDark" />
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h1 className="text-2xl font-bold flex items-center gap-2">
                    {profile.nombre} {profile.verificado && <BadgeCheck className="text-brand-blue2" />}
                  </h1>
                  <p className="muted">@{profile.username} · {profile.email}</p>
                </div>
                <Link href="/perfil/editar" className="btn-primary !py-2">
                  <Pencil size={16} /> Editar perfil
                </Link>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge className="bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200">{rolLabel}</Badge>
                {profile.codigo_universitario && <Badge>{profile.codigo_universitario}</Badge>}
                <Badge className="bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-200">Ciclo {profile.ciclo}</Badge>
                <Badge className="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-200">{turnoLabel}</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-5 space-y-3">
            <h2 className="font-semibold">Información académica</h2>
            <div className="text-sm flex gap-2">
              <GraduationCap size={16} className="text-brand-blue2 mt-0.5" />
              <div>
                <div className="font-medium">{carrera.nombre}</div>
                <div className="muted">{carrera.facultad}</div>
              </div>
            </div>
            <div className="text-sm flex gap-2">
              <MapPin size={16} className="text-brand-green mt-0.5" />
              <div>
                <div className="font-medium">{sede.nombre}</div>
                <div className="muted">{sede.distrito}</div>
              </div>
            </div>
            <div className="text-sm flex gap-2">
              <Clock size={16} className="text-indigo-500 mt-0.5" />
              <div>
                <div className="font-medium">{turnoLabel}</div>
                <div className="muted">Ciclo {profile.ciclo} · {rolLabel}</div>
              </div>
            </div>
            <div className="text-sm flex gap-2">
              <BookOpen size={16} className="text-brand-gold mt-0.5" />
              <div>
                <div className="font-medium">Bio</div>
                <div className="muted">{profile.bio || "Sin biografía todavía."}</div>
              </div>
            </div>
          </div>

          <div className="card p-5 space-y-3">
            <h2 className="font-semibold">Cuenta y acceso</h2>
            <div className="text-sm flex gap-2">
              <Mail size={16} className="text-brand-blue2 mt-0.5" />
              <div>
                <div className="font-medium">Correo vinculado</div>
                <div className="muted">{profile.email}</div>
              </div>
            </div>
            <div className="text-sm flex gap-2">
              <IdCard size={16} className="text-brand-green mt-0.5" />
              <div>
                <div className="font-medium">Código universitario</div>
                <div className="muted">{profile.codigo_universitario || "Aún no registrado"}</div>
              </div>
            </div>
            <p className="text-xs muted">
              Puedes editar tu código, carrera, ciclo, turno y rol desde <Link href="/perfil/editar" className="text-brand-blue2 font-medium">Editar perfil</Link>. El correo institucional permanece vinculado a tu cuenta de Google.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
