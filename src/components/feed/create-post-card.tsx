"use client";

import { useState } from "react";
import { BarChart3, FileText, ImagePlus, MapPin, Send } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { useApp } from "@/components/providers";
import { SEDES } from "@/data/undc";

export function CreatePostCard({ onCreate }: { onCreate?: (payload: { content: string; sede: string; tipo: string }) => void }) {
  const { profile } = useApp();
  const [content, setContent] = useState("");
  const [sede, setSede] = useState(profile?.sede_principal || "todas");
  const [tipo, setTipo] = useState("post");

  return (
    <div className="card p-4">
      <div className="flex gap-3">
        <Avatar src={profile?.avatar_url} name={profile?.nombre || "Invitado"} size={42} />
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full resize-none rounded-2xl bg-gray-100 dark:bg-[#3a3b3c] px-4 py-3 text-sm outline-none min-h-[72px]"
            placeholder={`¿Qué pasa en la UNDC, ${profile?.nombre?.split(" ")[0] || "estudiante"}?`}
          />
          <div className="flex flex-wrap gap-2 mt-3 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setTipo("post")} className={`btn-secondary !px-3 !py-1.5 text-xs ${tipo === "post" ? "ring-2 ring-brand-blue2/40" : ""}`}><ImagePlus size={14}/>Foto/Post</button>
              <button onClick={() => setTipo("encuesta")} className={`btn-secondary !px-3 !py-1.5 text-xs ${tipo === "encuesta" ? "ring-2 ring-brand-blue2/40" : ""}`}><BarChart3 size={14}/>Encuesta</button>
              <button onClick={() => setTipo("apunte")} className={`btn-secondary !px-3 !py-1.5 text-xs ${tipo === "apunte" ? "ring-2 ring-brand-blue2/40" : ""}`}><FileText size={14}/>Apunte</button>
              <label className="btn-secondary !px-3 !py-1.5 text-xs cursor-pointer">
                <MapPin size={14}/> Sede
                <select value={sede} onChange={(e) => setSede(e.target.value)} className="bg-transparent outline-none ml-1 max-w-[150px]">
                  <option value="todas">Todo el Campus</option>
                  {Object.values(SEDES).map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                </select>
              </label>
            </div>
            <button
              className="btn-primary !py-1.5"
              onClick={() => {
                if (!content.trim()) return;
                onCreate?.({ content: content.trim(), sede, tipo });
                setContent("");
                setTipo("post");
              }}
              disabled={!content.trim()}
            ><Send size={14}/> Publicar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
