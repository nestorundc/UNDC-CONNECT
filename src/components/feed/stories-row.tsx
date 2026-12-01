"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { STORIES } from "@/data/mock";
import { SEDES } from "@/data/undc";
import { useApp } from "@/components/providers";
import { cn } from "@/lib/utils";

export function StoriesRow() {
  const { profile } = useApp();
  const [activeSede, setActiveSede] = useState<string>("todas");
  const sedes = ["todas", "san-luis", "san-vicente", "hualcara", "imperial"] as const;
  const stories = useMemo(() => activeSede === "todas" ? STORIES : STORIES.filter((s) => s.sede === activeSede), [activeSede]);

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-semibold">Historias por sede</h2>
        <div className="flex gap-1 overflow-x-auto">
          {sedes.map((s) => (
            <button key={s} onClick={() => setActiveSede(s)} className={cn("px-2.5 py-1 rounded-full text-xs whitespace-nowrap", activeSede === s ? "bg-brand-blue2 text-white" : "bg-gray-100 dark:bg-[#3a3b3c]")}>
              {s === "todas" ? "Todas" : SEDES[s].distrito.split(",")[0]}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1">
        <div className="relative min-w-[112px] h-[190px] rounded-2xl overflow-hidden border dark:border-brand-hoverDark bg-gray-100 dark:bg-[#3a3b3c]">
          <Image src={profile?.avatar_url || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"} alt="Tu historia" fill className="object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium">
            <div className="h-8 w-8 rounded-full bg-brand-blue2 flex items-center justify-center mb-2"><Plus size={16} /></div>
            Crear historia
          </div>
        </div>
        {stories.map((story) => (
          <button key={story.id} className="relative min-w-[112px] h-[190px] rounded-2xl overflow-hidden group text-left">
            <Image src={story.image} alt={story.author.nombre} fill className="object-cover group-hover:scale-[1.03] transition duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10" />
            <div className="absolute top-2 left-2 ring-2 ring-brand-blue2 rounded-full">
              <Image src={story.author.avatar_url} alt={story.author.nombre} width={32} height={32} className="rounded-full object-cover h-8 w-8" />
            </div>
            <div className="absolute bottom-2 left-2 right-2 text-white">
              <div className="text-xs font-semibold leading-tight line-clamp-2">{story.author.nombre}</div>
              <div className="text-[11px] text-white/80">{SEDES[story.sede].distrito.split(",")[0]}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
