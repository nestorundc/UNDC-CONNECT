"use client";

import Link from "next/link";
import { BadgeCheck, BookMarked, Briefcase, Calendar, GraduationCap, MapPin, Users, UtensilsCrossed } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CARRERAS, ROLE_LABELS, SEDES } from "@/data/undc";
import { useApp } from "@/components/providers";

const shortcuts = [
  { href: "/academico", label: "Grupos por Escuela", icon: Users },
  { href: "/academico#circulos", label: "Círculos de Estudio", icon: BookMarked },
  { href: "/marketplace?cat=empleos", label: "Bolsa de Trabajo Cañete", icon: Briefcase },
  { href: "/eventos", label: "Eventos y Bienestar", icon: Calendar },
  { href: "/eventos#comedor", label: "Comedor Universitario", icon: UtensilsCrossed }
] as const;

export function LeftSidebar() {
  const { profile } = useApp();
  const carrera = profile ? CARRERAS[profile.escuela_profesional] : null;
  const sede = profile ? SEDES[profile.sede_principal] : null;
  return (
    <div className="space-y-4 sticky top-20">
      <div className="card p-4">
        <div className="flex items-center gap-3">
          <Avatar src={profile?.avatar_url} name={profile?.nombre || "Invitado UNDC"} size={52} />
          <div className="min-w-0">
            <div className="font-semibold flex items-center gap-1 truncate">{profile?.nombre || "Invitado UNDC"} {profile?.verificado && <BadgeCheck size={16} className="text-brand-blue2" />}</div>
            <div className="text-xs muted truncate">@{profile?.username || "invitado"}</div>
          </div>
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center gap-2"><GraduationCap size={16} className="text-brand-blue2" /><span className="truncate">{carrera?.nombre || "Selecciona tu carrera"}</span></div>
          <div className="flex items-center gap-2"><MapPin size={16} className="text-brand-green" /><span className="truncate">{sede?.nombre || "Sede UNDC"}</span></div>
          <div className="flex gap-2 flex-wrap pt-1">
            <Badge>{profile?.codigo_universitario || "Código UNDC"}</Badge>
            <Badge className="bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200">Ciclo {profile?.ciclo || "-"}</Badge>
            {profile?.turno && <Badge className="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-200">Turno {profile.turno}</Badge>}
            {profile?.rol && <Badge className="bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-200">{ROLE_LABELS[profile.rol]}</Badge>}
          </div>
        </div>
        <p className="text-sm muted mt-3 line-clamp-3">{profile?.bio || "Conecta con estudiantes de San Luis, San Vicente, Hualcará e Imperial."}</p>
      </div>

      <div className="card p-3">
        <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wide muted">Accesos directos</div>
        <div className="mt-1 space-y-1">
          {shortcuts.map((s) => { const Icon = s.icon; return (
            <Link key={s.label} href={s.href} className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-[#3a3b3c] text-sm">
              <span className="h-9 w-9 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-brand-blue2 flex items-center justify-center"><Icon size={18} /></span>
              <span>{s.label}</span>
            </Link>
          );})}
        </div>
      </div>
    </div>
  );
}
