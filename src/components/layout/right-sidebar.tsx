import Link from "next/link";
import { CalendarClock, Car, CloudSun, MapPinned, Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { CARPOOL_RIDES, PROFILES } from "@/data/mock";
import { CARRERAS, SEDES } from "@/data/undc";
import { formatDateTime } from "@/lib/utils";

export function RightSidebar() {
  const suggestions = PROFILES.filter((p) => p.id !== "demo-user").slice(0, 3);
  const nextRide = CARPOOL_RIDES[0];
  return (
    <div className="space-y-4 sticky top-20">
      <div className="card p-4">
        <div className="flex items-center justify-between mb-3"><h3 className="font-semibold flex items-center gap-2"><CloudSun size={18} className="text-brand-gold" />Clima y transporte</h3></div>
        <div className="text-sm space-y-2">
          <div className="flex justify-between"><span className="muted">Cañete</span><span className="font-medium">22°C · Parcialmente nublado</span></div>
          <div className="flex justify-between"><span className="muted">San Vicente ↔ San Luis</span><span className="text-green-600 font-medium">Fluido</span></div>
          <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-3 mt-2">
            <div className="text-xs muted mb-1 flex items-center gap-1"><Car size={14} /> Próxima salida</div>
            <div className="font-medium text-sm">{SEDES[nextRide.origen as keyof typeof SEDES]?.nombre || nextRide.origen} → {SEDES[nextRide.destino as keyof typeof SEDES]?.nombre || nextRide.destino}</div>
            <div className="text-xs muted">{formatDateTime(nextRide.salida)} · {nextRide.asientos_disponibles} asientos</div>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="font-semibold flex items-center gap-2 mb-3"><CalendarClock size={18} className="text-brand-blue2" />Eventos próximos UNDC</h3>
        <div className="space-y-3 text-sm">
          <div><div className="font-medium">Feria de Innovación Inter-sedes</div><div className="muted text-xs">Vie 10:00 · Casa de la Cultura</div></div>
          <div><div className="font-medium">Taller de Empleabilidad y CV</div><div className="muted text-xs">Lun 15:00 · Sede San Luis</div></div>
          <div><div className="font-medium">Jornada Agrícola en Hualcará</div><div className="muted text-xs">Mié 08:00 · Fundo Don Luis</div></div>
        </div>
        <Link href="/eventos" className="text-brand-blue2 text-sm font-medium mt-3 inline-block">Ver todos</Link>
      </div>

      <div className="card p-4">
        <h3 className="font-semibold flex items-center gap-2 mb-3"><Sparkles size={18} className="text-brand-green" />Personas que quizá conozcas</h3>
        <div className="space-y-3">
          {suggestions.map((p) => (
            <div key={p.id} className="flex items-center gap-3">
              <Avatar src={p.avatar_url} name={p.nombre} size={40} />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium truncate">{p.nombre}</div>
                <div className="text-xs muted truncate">{CARRERAS[p.escuela_profesional].nombre} · {SEDES[p.sede_principal].distrito}</div>
              </div>
              <button className="text-xs px-2 py-1 rounded-lg bg-blue-50 text-brand-blue2 dark:bg-blue-900/20 font-medium">Conectar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
