"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BadgeCheck, FileText, Globe, MessageCircle, MoreHorizontal, Share2, ThumbsUp, Heart, Lightbulb, Sparkles, type LucideIcon } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Post, ReactionType } from "@/types";
import { CARRERAS, SEDES } from "@/data/undc";
import { formatRelativeTime, cn } from "@/lib/utils";

const reactionMeta: { key: ReactionType; label: string; icon: LucideIcon; className: string }[] = [
  { key: "like", label: "Me gusta", icon: ThumbsUp, className: "text-brand-blue2" },
  { key: "love", label: "Me encanta", icon: Heart, className: "text-red-500" },
  { key: "util", label: "Me sirve", icon: Lightbulb, className: "text-brand-gold" },
  { key: "crack", label: "Crack", icon: Sparkles, className: "text-brand-green" }
];

export function PostCard({ post }: { post: Post }) {
  const [reactions, setReactions] = useState(post.reactions);
  const [mine, setMine] = useState<ReactionType | null>(post.my_reaction || null);
  const [showReactions, setShowReactions] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const [localComments, setLocalComments] = useState(post.comments || []);
  const [pollVotes, setPollVotes] = useState(post.poll?.options || []);
  const [votedOption, setVotedOption] = useState<string | null>(null);

  const totalReactions = useMemo(() => Object.values(reactions).reduce((a, b) => a + b, 0), [reactions]);
  const totalPoll = pollVotes.reduce((a, o) => a + o.votes, 0) || 1;
  const sedeLabel = post.sede === "todas" ? "Todo el Campus UNDC" : SEDES[post.sede].nombre;
  const escuelaLabel = post.escuela && post.escuela !== "todas" ? CARRERAS[post.escuela].nombre : null;

  function react(type: ReactionType) {
    setReactions((prev) => {
      const next = { ...prev };
      if (mine) next[mine] = Math.max(0, next[mine] - 1);
      if (mine === type) {
        setMine(null);
        return next;
      }
      next[type] += 1;
      setMine(type);
      return next;
    });
    setShowReactions(false);
  }

  return (
    <article className="card overflow-hidden">
      <div className="p-4 pb-3 flex items-start gap-3">
        <Avatar src={post.author.avatar_url} name={post.author.nombre} size={44} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="font-semibold">{post.author.nombre}</span>
            {post.author.verificado && <BadgeCheck size={16} className="text-brand-blue2" />}
            <span className="text-xs muted">· {formatRelativeTime(post.created_at)}</span>
          </div>
          <div className="text-xs muted flex items-center gap-2 flex-wrap mt-0.5">
            <span className="inline-flex items-center gap-1"><Globe size={12} /> {sedeLabel}</span>
            {escuelaLabel && <Badge className="!px-2 !py-0.5">{escuelaLabel}</Badge>}
            {post.tags?.map((t) => <span key={t} className="text-brand-blue2">#{t}</span>)}
          </div>
        </div>
        <button className="btn-secondary !p-2"><MoreHorizontal size={16} /></button>
      </div>

      <div className="px-4 pb-3 whitespace-pre-wrap text-[15px] leading-relaxed">{post.content}</div>

      {post.poll && (
        <div className="px-4 pb-3">
          <div className="rounded-2xl border dark:border-brand-hoverDark p-4 bg-gray-50 dark:bg-[#2f3031]">
            <div className="font-medium mb-3">{post.poll.question}</div>
            <div className="space-y-2">
              {pollVotes.map((opt) => {
                const pct = Math.round((opt.votes / totalPoll) * 100);
                return (
                  <button key={opt.id} disabled={!!votedOption} onClick={() => { setVotedOption(opt.id); setPollVotes((prev) => prev.map((o) => o.id === opt.id ? { ...o, votes: o.votes + 1 } : o)); }} className="w-full text-left relative overflow-hidden rounded-xl border dark:border-brand-hoverDark px-3 py-2">
                    <div className="absolute inset-y-0 left-0 bg-brand-blue2/15" style={{ width: `${pct}%` }} />
                    <div className="relative flex justify-between gap-3 text-sm"><span>{opt.label}</span><span className="muted">{votedOption ? `${pct}%` : ""}</span></div>
                  </button>
                );
              })}
            </div>
            <div className="text-xs muted mt-2">{totalPoll - (votedOption ? 0 : 0)} votos {votedOption && "· gracias por participar"}</div>
          </div>
        </div>
      )}

      {post.attachment && (
        <div className="px-4 pb-3">
          <a href={post.attachment.url} className="flex items-center gap-3 rounded-xl border dark:border-brand-hoverDark p-3 hover:bg-gray-50 dark:hover:bg-[#3a3b3c]">
            <div className="h-10 w-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center"><FileText size={18} /></div>
            <div className="min-w-0"><div className="font-medium text-sm truncate">{post.attachment.name}</div><div className="text-xs muted uppercase">{post.attachment.type}</div></div>
          </a>
        </div>
      )}

      {post.images && post.images.length > 0 && (
        <div className={cn("grid gap-1", post.images.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
          {post.images.map((img, i) => (
            <div key={img + i} className="relative aspect-[16/10] bg-gray-100 dark:bg-[#3a3b3c]">
              <Image src={img} alt="Publicación" fill className="object-cover" />
            </div>
          ))}
        </div>
      )}

      <div className="px-4 py-2 flex items-center justify-between text-sm muted border-b dark:border-brand-hoverDark">
        <div>{totalReactions} reacciones</div>
        <div className="flex gap-3"><span>{post.comments_count + localComments.length} comentarios</span><span>{post.shares} compartidos</span></div>
      </div>

      <div className="px-2 py-1 flex items-center gap-1 relative">
        <div className="relative flex-1" onMouseEnter={() => setShowReactions(true)} onMouseLeave={() => setShowReactions(false)}>
          <AnimatePresence>
            {showReactions && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute bottom-full left-0 mb-2 card p-2 flex gap-1 shadow-lg">
                {reactionMeta.map((r) => { const Icon = r.icon; return (
                  <button key={r.key} onClick={() => react(r.key)} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-[#3a3b3c]" title={r.label}>
                    <Icon size={20} className={r.className} />
                  </button>
                );})}
              </motion.div>
            )}
          </AnimatePresence>
          <button onClick={() => react("like")} className={cn("w-full py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#3a3b3c] text-sm font-medium flex items-center justify-center gap-2", mine ? "text-brand-blue2" : "text-gray-600 dark:text-gray-300")}>
            <ThumbsUp size={18} /> {mine ? reactionMeta.find(r => r.key === mine)?.label : "Me gusta"}
          </button>
        </div>
        <button onClick={() => setShowComments((v) => !v)} className="flex-1 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#3a3b3c] text-sm font-medium text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2"><MessageCircle size={18} /> Comentar</button>
        <button className="flex-1 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#3a3b3c] text-sm font-medium text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2"><Share2 size={18} /> Compartir</button>
      </div>

      {showComments && (
        <div className="px-4 pb-4 space-y-3 border-t dark:border-brand-hoverDark pt-3">
          {localComments.map((c) => (
            <div key={c.id} className="flex gap-2">
              <Avatar src={c.author.avatar_url} name={c.author.nombre} size={30} />
              <div className="bg-gray-100 dark:bg-[#3a3b3c] rounded-2xl px-3 py-2 text-sm">
                <div className="font-medium text-xs">{c.author.nombre}</div>
                <div>{c.content}</div>
              </div>
            </div>
          ))}
          <div className="flex gap-2 items-center">
            <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Escribe un comentario..." className="input !rounded-full" />
            <button className="btn-primary !px-3" onClick={() => { if (!comment.trim()) return; setLocalComments((prev) => [...prev, { id: `c-${Date.now()}`, post_id: post.id, author: post.author, content: comment.trim(), created_at: new Date().toISOString() }]); setComment(""); }}>Enviar</button>
          </div>
        </div>
      )}
    </article>
  );
}
