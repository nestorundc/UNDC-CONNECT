"use client";

import { useState } from "react";
import { MessageCircle, Minus, Send, X } from "lucide-react";
import { CONVERSATIONS, MESSAGES } from "@/data/mock";
import { Avatar } from "@/components/ui/avatar";
import { useApp } from "@/components/providers";
import { cn } from "@/lib/utils";

export function MessengerDock() {
  const { profile } = useApp();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].id);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState(MESSAGES);
  const active = CONVERSATIONS.find(c => c.id === activeId) || CONVERSATIONS[0];
  const thread = messages.filter(m => m.conversation_id === active.id);

  function send() {
    if (!draft.trim() || !profile) return;
    setMessages(prev => [...prev, { id: `md-${Date.now()}`, conversation_id: active.id, sender_id: profile.id, content: draft.trim(), created_at: new Date().toISOString() }]);
    setDraft("");
  }

  return (
    <div className="fixed bottom-0 right-4 z-40 hidden md:flex items-end gap-3">
      {open && (
        <div className="w-[330px] h-[430px] card overflow-hidden flex flex-col shadow-xl">
          <div className="px-3 py-2 border-b dark:border-brand-hoverDark flex items-center gap-2 bg-white dark:bg-brand-cardDark">
            <Avatar src={active.avatar} name={active.title} size={30} />
            <div className="font-semibold text-sm flex-1 truncate">{active.title}</div>
            <button className="p-1 hover:bg-gray-100 dark:hover:bg-[#3a3b3c] rounded" onClick={() => setOpen(false)}><Minus size={16}/></button>
          </div>
          <div className="flex border-b dark:border-brand-hoverDark overflow-x-auto">
            {CONVERSATIONS.map(c => (
              <button key={c.id} onClick={() => setActiveId(c.id)} className={cn("px-3 py-2 text-xs whitespace-nowrap", c.id===active.id?"text-brand-blue2 border-b-2 border-brand-blue2":"muted")}>{c.title.split(' ')[0]}</button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50 dark:bg-[#1f2021]">
            {thread.map(m => {
              const mine = m.sender_id === profile?.id;
              return <div key={m.id} className={cn("max-w-[85%] px-3 py-2 rounded-2xl text-sm", mine ? "ml-auto bg-brand-blue2 text-white" : "bg-white dark:bg-[#3a3b3c]")}>{m.content}</div>;
            })}
          </div>
          <div className="p-2 border-t dark:border-brand-hoverDark flex gap-2">
            <input value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>e.key==='Enter' && send()} className="input !py-1.5" placeholder="Aa" />
            <button className="btn-primary !px-3" onClick={send}><Send size={14}/></button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(v=>!v)} className="h-12 px-4 rounded-t-xl bg-white dark:bg-brand-cardDark border border-b-0 dark:border-brand-hoverDark shadow-lg flex items-center gap-2 font-medium">
        <MessageCircle size={18} className="text-brand-blue2" /> Messenger
        <span className="h-5 min-w-5 px-1 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">2</span>
      </button>
    </div>
  );
}
