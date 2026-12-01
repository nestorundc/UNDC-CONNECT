"use client";

import Image from "next/image";
import { BookOpen, FileText, FlaskConical, GraduationCap, Search, Users } from "lucide-react";
import { GROUPS } from "@/data/mock";
import { CARRERAS, SEDES } from "@/data/undc";
import { useState } from "react";

const resources = [
  { title: "Sílabo Ingeniería de Sistemas - Desarrollo Web", type: "PDF", school: "Ingeniería de Sistemas", sede: "San Luis" },
  { title: "Guía de laboratorio - Análisis de Suelos", type: "PDF", school: "Agronomía", sede: "Hualcará" },
  { title: "Modelo de costos para emprendimientos turísticos", type: "DOCX", school: "Turismo y Hotelería", sede: "San Vicente" },
  { title: "Práctica de tributación básica", type: "PDF", school: "Contabilidad", sede: "San Vicente" },
];

export function AcademicHub() {
  const [q, setQ] = useState("");
  const filteredGroups = GROUPS.filter(g => g.name.toLowerCase().includes(q.toLowerCase()) || g.description.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-4 max-w-[1200px] mx-auto">
      <div className="card p-6 bg-campus-gradient text-white">
        <h1 className="text-2xl font-bold flex items-center gap-2"><GraduationCap /> Hub Académico UNDC</h1>
        <p className="text-white/85 mt-1">Grupos de estudio, semilleros de investigación y repositorio colaborativo entre sedes.</p>
      </div>

      <div className="card p-4">
        <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/><input className="input pl-9" placeholder="Buscar grupos, apuntes, exámenes..." value={q} onChange={e=>setQ(e.target.value)} /></div>
      </div>

      <section>
        <h2 className="font-semibold text-lg mb-3 flex items-center gap-2"><Users size={18} className="text-brand-blue2"/> Grupos y semilleros</h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {filteredGroups.map(g => (
            <div key={g.id} className="card overflow-hidden">
              <div className="relative h-28"><Image src={g.cover} alt={g.name} fill className="object-cover" /></div>
              <div className="p-4">
                <div className="font-semibold leading-tight">{g.name}</div>
                <p className="text-sm muted mt-1 line-clamp-2">{g.description}</p>
                <div className="text-xs muted mt-3">{g.members} miembros · {g.sede ? (g.sede === 'todas' ? 'Todas las sedes' : SEDES[g.sede].distrito) : 'UNDC'}</div>
                <button className="btn-secondary w-full mt-3">Unirme</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-4" id="circulos">
        <div className="card p-5">
          <h2 className="font-semibold flex items-center gap-2 mb-3"><FlaskConical size={18} className="text-brand-green"/> Círculos de estudio por carrera</h2>
          <div className="space-y-2">
            {Object.values(CARRERAS).map(c => (
              <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-[#3a3b3c]">
                <div><div className="font-medium text-sm">{c.nombre}</div><div className="text-xs muted">{c.facultad} · Base {SEDES[c.sedeBase].distrito}</div></div>
                <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: `${c.color}1A`, color: c.color }}>Activo</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold flex items-center gap-2 mb-3"><BookOpen size={18} className="text-brand-gold"/> Repositorio colaborativo</h2>
          <div className="space-y-2">
            {resources.map(r => (
              <div key={r.title} className="flex gap-3 p-3 rounded-xl border dark:border-brand-hoverDark">
                <div className="h-10 w-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center"><FileText size={18} /></div>
                <div className="min-w-0"><div className="text-sm font-medium truncate">{r.title}</div><div className="text-xs muted">{r.school} · {r.sede} · {r.type}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
