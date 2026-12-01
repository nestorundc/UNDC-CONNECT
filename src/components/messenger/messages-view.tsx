"use client";

import { useMemo, useState } from "react";
import { Search, Send, Users } from "lucide-react";
import { CONVERSATIONS, MESSAGES } from "@/data/mock";
import { Avatar } from "@/components/ui/avatar";
import { useApp } from "@/components/providers";
import { cn, formatRelativeTime } from "@/lib/utils";

export function MessagesView() {
  const { profile } = useApp();
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].id);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState(MESSAGES);
  const conversations = useMemo(() => CONVERSATIONS.filter(c => c.title.toLowerCase().includes(query.toLowerCase())), [query]);
  const active = CONVERSATIONS.find(c => c.id === activeId) || CONVERSATIONS[0];
  const thread = messages.filter(m => m.conversation_id === active.id);

  function send() {
    if (!draft.trim() || !profile) return;
    setMessages(prev => [...prev, { id: `mv-${Date.now()}`, conversation_id: active.id, sender_id: profile.id, content: draft.trim(), created_at: new Date().toISOString() }]);
    setDraft("");
  }

  return (
    <div className="card overflow-hidden h-[calc(100vh-120px)] min-h-[560px] grid md:grid-cols-[320px_1fr]">
      <div className="border-r dark:border-brand-hoverDark flex flex-col min-h-0">
        <div className="p-4 border-b dark:border-brand-hoverDark">
          <h1 className="font-bold text-xl mb-3">UNDC Messenger</h1>
          <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/><input className="input pl-9" placeholder="Buscar chats" value={query} onChange={e=>setQuery(e.target.value)} /></div>
        </div>
        <div className="overflow-y-auto p-2">
          {conversations.map(c => (
            <button key={c.id} onClick={() => setActiveId(c.id)} className={cn("w-full p-3 rounded-xl flex items-center gap-3 text-left hover:bg-gray-100 dark:hover:bg-[#3a3b3c]", c.id===active.id && "bg-blue-50 dark:bg-blue-900/20")}>
              <Avatar src={c.avatar} name={c.title} size={44} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2"><span className="font-medium truncate">{c.title}</span>{c.isGroup && <Users size={14} className="muted"/>}</div>
                <div className="text-xs muted truncate">{c.lastMessage}</div>
              </div>
              {c.unread > 0 && <span className="h-5 min-w-5 px-1 rounded-full bg-brand-blue2 text-white text-xs flex items-center justify-center">{c.unread}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col min-h-0">
        <div className="p-4 border-b dark:border-brand-hoverDark flex items-center gap-3">
          <Avatar src={active.avatar} name={active.title} size={42} />
          <div><div className="font-semibold">{active.title}</div><div className="text-xs muted">{active.isGroup ? 'Chat grupal por promoción/escuela' : 'Chat individual · UNDC'}</div></div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-[#1f2021]">
          {thread.map(m => {
            const mine = m.sender_id === profile?.id;
            return (
              <div key={m.id} className={cn("max-w-[75%]", mine ? "ml-auto" : "")}>
                <div className={cn("px-4 py-2 rounded-2xl text-sm", mine ? "bg-brand-blue2 text-white" : "bg-white dark:bg-[#3a3b3c] border dark:border-brand-hoverDark")}>{m.content}</div>
                <div className="text-[11px] muted mt-1 px-1">{formatRelativeTime(m.created_at)}</div>
              </div>
            );
          })}
        </div>
        <div className="p-3 border-t dark:border-brand-hoverDark flex gap-2">
          <input value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>e.key==='Enter' && send()} className="input" placeholder="Escribe un mensaje para la comunidad UNDC..." />
          <button className="btn-primary" onClick={send}><Send size={16}/> Enviar</button>
        </div>
      </div>
    </div>
  );
}
