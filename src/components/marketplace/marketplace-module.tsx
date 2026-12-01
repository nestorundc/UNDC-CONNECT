"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { BadgeCheck, Filter, MapPin, Plus, ShoppingBag, Tag } from "lucide-react";
import { MARKETPLACE_ITEMS } from "@/data/mock";
import { MarketplaceItem, SedeId } from "@/types";
import { SEDES } from "@/data/undc";
import { formatRelativeTime } from "@/lib/utils";
import { useApp } from "@/components/providers";

const cats = [
  { id: "todos", label: "Todos" },
  { id: "libros", label: "Libros" },
  { id: "tecnologia", label: "Tecnología" },
  { id: "laboratorio", label: "Laboratorio" },
  { id: "alquiler", label: "Alquileres" },
  { id: "comida", label: "Emprendimientos" },
  { id: "otros", label: "Otros" }
] as const;

export function MarketplaceModule() {
  const { profile } = useApp();
  const [items, setItems] = useState<MarketplaceItem[]>(MARKETPLACE_ITEMS);
  const [cat, setCat] = useState<string>("todos");
  const [sede, setSede] = useState<string>("todas");
  const [draft, setDraft] = useState<{ title: string; price: string; category: MarketplaceItem["category"]; sede: SedeId; description: string }>({ title: "", price: "", category: "otros", sede: profile?.sede_principal || "san-luis", description: "" });

  const filtered = useMemo(() => items.filter(i => (cat === "todos" || i.category === cat) && (sede === "todas" || i.sede === sede)), [items, cat, sede]);

  function publish() {
    if (!profile || !draft.title || !draft.price) return;
    setItems(prev => [{
      id: `m-${Date.now()}`,
      seller: profile,
      title: draft.title,
      description: draft.description || "Publicado desde UNDC Connect.",
      price: Number(draft.price),
      currency: "PEN",
      category: draft.category,
      sede: draft.sede,
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
      created_at: new Date().toISOString(),
      status: "disponible"
    }, ...prev]);
    setDraft({ title: "", price: "", category: "otros", sede: profile.sede_principal, description: "" });
  }

  return (
    <div className="space-y-4 max-w-[1200px] mx-auto">
      <div className="card p-6 bg-campus-gradient text-white">
        <h1 className="text-2xl font-bold flex items-center gap-2"><ShoppingBag /> Mercado Cachimbo / UNDC</h1>
        <p className="text-white/85 mt-1">Compra, vende o intercambia entre sedes. Libros, batas, calculadoras, alquileres y emprendimientos estudiantiles.</p>
      </div>

      <div className="grid xl:grid-cols-[340px_1fr] gap-4">
        <div className="card p-4 space-y-3 h-fit">
          <h2 className="font-semibold flex items-center gap-2"><Plus size={18} className="text-brand-blue2" /> Publicar artículo</h2>
          <input className="input" placeholder="Título" value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})} />
          <div className="grid grid-cols-2 gap-2">
            <input className="input" type="number" placeholder="Precio S/" value={draft.price} onChange={e=>setDraft({...draft,price:e.target.value})} />
            <select className="input" value={draft.category} onChange={e=>setDraft({...draft,category:e.target.value as MarketplaceItem["category"]})}>{cats.filter(c=>c.id!=='todos').map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select>
          </div>
          <select className="input" value={draft.sede} onChange={e=>setDraft({...draft,sede:e.target.value as SedeId})}><option value="san-luis">San Luis</option><option value="san-vicente">San Vicente</option><option value="hualcara">Hualcará</option><option value="imperial">Imperial</option></select>
          <textarea className="input min-h-[90px]" placeholder="Descripción" value={draft.description} onChange={e=>setDraft({...draft,description:e.target.value})} />
          <button className="btn-primary w-full" onClick={publish}>Publicar en Marketplace</button>
        </div>

        <div className="space-y-4">
          <div className="card p-3 flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium"><Filter size={16} className="text-brand-blue2"/> Filtros</div>
            <div className="flex gap-2 flex-wrap">
              <select className="input !py-1.5 !w-auto" value={cat} onChange={e=>setCat(e.target.value)}>{cats.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select>
              <select className="input !py-1.5 !w-auto" value={sede} onChange={e=>setSede(e.target.value)}><option value="todas">Todas las sedes</option>{Object.values(SEDES).map(s=><option key={s.id} value={s.id}>{s.nombre}</option>)}</select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(item => (
              <div key={item.id} className="card overflow-hidden">
                <div className="relative aspect-[4/3]"><Image src={item.image} alt={item.title} fill className="object-cover" /></div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold leading-tight">{item.title}</h3>
                    <span className="font-bold text-brand-green whitespace-nowrap">S/ {item.price}</span>
                  </div>
                  <p className="text-sm muted mt-1 line-clamp-2">{item.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-full bg-gray-100 dark:bg-[#3a3b3c] inline-flex items-center gap-1"><Tag size={12}/>{item.category}</span>
                    <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-200 inline-flex items-center gap-1"><MapPin size={12}/>{SEDES[item.sede].distrito.split(',')[0]}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t dark:border-brand-hoverDark flex items-center gap-2 text-sm">
                    <Image src={item.seller.avatar_url} alt={item.seller.nombre} width={28} height={28} className="rounded-full object-cover h-7 w-7" />
                    <span className="truncate">{item.seller.nombre}</span>
                    {item.seller.verificado && <BadgeCheck size={14} className="text-brand-blue2" />}
                    <span className="ml-auto text-xs muted">{formatRelativeTime(item.created_at)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
