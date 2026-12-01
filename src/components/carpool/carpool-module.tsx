"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Car, Clock, MapPin, Plus, Route, Users } from "lucide-react";
import { CARPOOL_RIDES } from "@/data/mock";
import { SEDES } from "@/data/undc";
import { CarpoolRide } from "@/types";
import { formatDateTime } from "@/lib/utils";
import { useApp } from "@/components/providers";
import { Avatar } from "@/components/ui/avatar";

const CarpoolMap = dynamic(() => import("./carpool-map"), { ssr: false, loading: () => <div className="h-[360px] card animate-pulse" /> });

export function CarpoolModule() {
  const { profile } = useApp();
  const [rides, setRides] = useState<CarpoolRide[]>(CARPOOL_RIDES);
  const [form, setForm] = useState({ origen: "san-vicente", destino: "san-luis", salida: "", asientos: 3, precio: 4, punto: "" });

  const stats = useMemo(() => ({
    abiertos: rides.filter(r => r.estado === "abierto").length,
    asientos: rides.reduce((a, r) => a + r.asientos_disponibles, 0)
  }), [rides]);

  function publish() {
    if (!form.salida || !form.punto || !profile) return;
    const origen = form.origen as keyof typeof SEDES;
    const destino = form.destino as keyof typeof SEDES;
    setRides((prev) => [{
      id: `r-${Date.now()}`,
      driver: profile,
      origen: form.origen as CarpoolRide["origen"],
      destino: form.destino as CarpoolRide["destino"],
      salida: new Date(form.salida).toISOString(),
      asientos_total: form.asientos,
      asientos_disponibles: form.asientos,
      punto_encuentro: form.punto,
      coords: SEDES[origen]?.coords || [-13.0754, -76.3834],
      destino_coords: SEDES[destino]?.coords || [-13.0525, -76.4308],
      precio: form.precio,
      estado: "abierto"
    }, ...prev]);
    setForm((f) => ({ ...f, punto: "", salida: "" }));
  }

  return (
    <div className="space-y-4 max-w-[1200px] mx-auto">
      <div className="card p-6 bg-campus-gradient text-white">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Route /> Ruta UNDC · Conexión Inter-Sedes</h1>
        <p className="text-white/85 mt-1">Coordina viajes compartidos entre San Vicente, San Luis, Imperial, Quilmaná y Hualcará.</p>
        <div className="mt-4 flex gap-3 flex-wrap text-sm">
          <span className="bg-white/15 rounded-full px-3 py-1">{stats.abiertos} rutas abiertas</span>
          <span className="bg-white/15 rounded-full px-3 py-1">{stats.asientos} asientos disponibles</span>
          <span className="bg-white/15 rounded-full px-3 py-1">Colectivos San Vicente ↔ San Luis: Fluido</span>
        </div>
      </div>

      <div className="grid xl:grid-cols-[1.1fr_.9fr] gap-4">
        <div className="card p-3 min-h-[420px]">
          <CarpoolMap rides={rides} />
        </div>
        <div className="card p-4">
          <h2 className="font-semibold flex items-center gap-2 mb-3"><Plus size={18} className="text-brand-blue2" /> Publicar ruta</h2>
          <div className="grid grid-cols-2 gap-2">
            <select className="input" value={form.origen} onChange={e=>setForm({...form, origen:e.target.value})}>{Object.values(SEDES).map(s=><option key={s.id} value={s.id}>{s.nombre}</option>)}</select>
            <select className="input" value={form.destino} onChange={e=>setForm({...form, destino:e.target.value})}>{Object.values(SEDES).map(s=><option key={s.id} value={s.id}>{s.nombre}</option>)}</select>
            <input className="input col-span-2" type="datetime-local" value={form.salida} onChange={e=>setForm({...form, salida:e.target.value})} />
            <input className="input" type="number" min={1} max={6} value={form.asientos} onChange={e=>setForm({...form, asientos:Number(e.target.value)})} placeholder="Asientos" />
            <input className="input" type="number" min={0} value={form.precio} onChange={e=>setForm({...form, precio:Number(e.target.value)})} placeholder="Precio S/" />
            <input className="input col-span-2" value={form.punto} onChange={e=>setForm({...form, punto:e.target.value})} placeholder="Punto de encuentro" />
          </div>
          <button className="btn-primary w-full mt-3" onClick={publish}><Car size={16}/> Publicar carpool</button>
          <p className="text-xs muted mt-2">MVP: publicación local optimista. Con Supabase, se inserta en `carpool_rides` y se suscribe por Realtime.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {rides.map((r) => (
          <div key={r.id} className="card p-4">
            <div className="flex items-center gap-3">
              <Avatar src={r.driver.avatar_url} name={r.driver.nombre} size={42} />
              <div className="min-w-0"><div className="font-semibold truncate">{r.driver.nombre}</div><div className="text-xs muted truncate">{r.driver.escuela_profesional}</div></div>
              <span className={`ml-auto text-xs px-2 py-1 rounded-full ${r.estado === 'abierto' ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-200' : 'bg-gray-100 text-gray-600 dark:bg-[#3a3b3c] dark:text-gray-300'}`}>{r.estado}</span>
            </div>
            <div className="mt-3 space-y-2 text-sm">
              <div className="font-medium">{SEDES[r.origen as keyof typeof SEDES]?.nombre || r.origen} → {SEDES[r.destino as keyof typeof SEDES]?.nombre || r.destino}</div>
              <div className="muted flex items-center gap-2"><Clock size={14}/> {formatDateTime(r.salida)}</div>
              <div className="muted flex items-center gap-2"><MapPin size={14}/> {r.punto_encuentro}</div>
              <div className="muted flex items-center gap-2"><Users size={14}/> {r.asientos_disponibles}/{r.asientos_total} asientos · S/ {r.precio}</div>
            </div>
            <button className="btn-secondary w-full mt-3" disabled={r.asientos_disponibles === 0}>{r.asientos_disponibles === 0 ? "Ruta llena" : "Solicitar asiento"}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
