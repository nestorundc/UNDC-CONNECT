"use client";

import { useEffect, useMemo, useState } from "react";
import { Filter } from "lucide-react";
import { POSTS } from "@/data/mock";
import { CAREER_OPTIONS, SEDE_OPTIONS } from "@/data/undc";
import { Post, SedeId, SchoolId } from "@/types";
import { PostCard } from "./post-card";
import { Skeleton } from "@/components/ui/skeleton";
import { CreatePostCard } from "./create-post-card";
import { useApp } from "@/components/providers";

export function Feed() {
  const { profile } = useApp();
  const [loading, setLoading] = useState(true);
  const [sede, setSede] = useState<SedeId | "todas">("todas");
  const [escuela, setEscuela] = useState<SchoolId | "todas">("todas");
  const [posts, setPosts] = useState<Post[]>(POSTS);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const sedeOk = sede === "todas" || p.sede === "todas" || p.sede === sede;
      const escuelaOk = escuela === "todas" || !p.escuela || p.escuela === "todas" || p.escuela === escuela;
      return sedeOk && escuelaOk;
    });
  }, [posts, sede, escuela]);

  return (
    <div className="space-y-4">
      <div className="card p-3 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm font-medium"><Filter size={16} className="text-brand-blue2" /> Filtro de feed</div>
        <div className="flex flex-col sm:flex-row gap-2">
          <select className="input !py-1.5" value={sede} onChange={(e) => setSede(e.target.value as SedeId | "todas")}>
            {SEDE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <select className="input !py-1.5" value={escuela} onChange={(e) => setEscuela(e.target.value as SchoolId | "todas")}>
            {CAREER_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <CreatePostCard onCreate={(p) => profile && setPosts((prev) => [{ id: `local-${Date.now()}`, author: profile, content: p.content, created_at: new Date().toISOString(), sede: p.sede as Post["sede"], escuela: "todas", tipo: p.tipo as Post["tipo"], reactions: { like: 0, love: 0, util: 0, crack: 0 }, comments_count: 0, shares: 0 }, ...prev])} />
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card p-4 space-y-3">
              <div className="flex gap-3"><Skeleton className="h-11 w-11 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-40" /><Skeleton className="h-3 w-56" /></div></div>
              <Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-52 w-full" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {filtered.map((post) => <PostCard key={post.id} post={post} />)}
          {filtered.length === 0 && <div className="card p-8 text-center muted">No hay publicaciones para este filtro. Prueba con “Todo el Campus UNDC”.</div>}
        </>
      )}

    </div>
  );
}
