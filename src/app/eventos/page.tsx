import { AppShell } from "@/components/layout/app-shell";
import { CalendarDays, MapPin, UtensilsCrossed } from "lucide-react";

const events = [
  { title: "Feria de Innovación Inter-sedes", date: "Vie 10:00", place: "Casa de la Cultura, San Vicente", desc: "Proyectos de Sistemas, Administración, Contabilidad, Agronomía y Turismo." },
  { title: "Taller de Empleabilidad y CV", date: "Lun 15:00", place: "Sede San Luis", desc: "Preparación profesional con enfoque en oportunidades en Cañete y Lima." },
  { title: "Jornada Agrícola en Hualcará", date: "Mié 08:00", place: "Fundo Don Luis / Hualcará", desc: "Prácticas de campo, sostenibilidad y producción agrícola." },
];

export default function EventosPage() {
  return (
    <AppShell>
      <div className="max-w-[900px] mx-auto space-y-4">
        <div className="card p-6 bg-campus-gradient text-white">
          <h1 className="text-2xl font-bold flex items-center gap-2"><CalendarDays /> Eventos UNDC</h1>
          <p className="text-white/85 mt-1">Vida universitaria, bienestar y actividades entre sedes.</p>
        </div>
        <div className="grid gap-4">
          {events.map((e) => (
            <div key={e.title} className="card p-5">
              <div className="font-semibold text-lg">{e.title}</div>
              <div className="text-sm muted mt-1">{e.date}</div>
              <div className="text-sm mt-2 flex items-center gap-2"><MapPin size={16} className="text-brand-green" /> {e.place}</div>
              <p className="text-sm mt-2">{e.desc}</p>
            </div>
          ))}
        </div>
        <div id="comedor" className="card p-5">
          <h2 className="font-semibold flex items-center gap-2"><UtensilsCrossed size={18} className="text-brand-gold" /> Comedor Universitario</h2>
          <p className="text-sm muted mt-2">Módulo MVP: consulta de horarios y disponibilidad por sede. Integrable con backend institucional en fase siguiente.</p>
          <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-gray-50 dark:bg-[#3a3b3c] p-3"><div className="font-medium">San Luis</div><div className="muted">12:00 - 14:00 · Cupos activos</div></div>
            <div className="rounded-xl bg-gray-50 dark:bg-[#3a3b3c] p-3"><div className="font-medium">San Vicente</div><div className="muted">12:30 - 14:30 · Cupos activos</div></div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
