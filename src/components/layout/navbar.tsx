"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, BookOpen, CalendarDays, Home, MapPinned, MessageCircle, Moon, Search, ShoppingBag, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { useMemo, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { useApp } from "@/components/providers";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/carpool", label: "Sedes & Movilidad", icon: MapPinned },
  { href: "/academico", label: "Biblioteca/Apuntes", icon: BookOpen },
  { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  { href: "/eventos", label: "Eventos", icon: CalendarDays }
];

export function Navbar({ onOpenMobileNav }: { onOpenMobileNav?: () => void }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { profile } = useApp();
  const [q, setQ] = useState("");
  const active = useMemo(() => pathname === "/" ? "/" : `/${pathname.split("/")[1]}`, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 dark:border-brand-hoverDark bg-white/95 dark:bg-brand-cardDark/95 backdrop-blur">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-4 h-16 flex items-center gap-3">
        <div className="flex items-center gap-2 min-w-[220px]">
          <button className="lg:hidden btn-secondary !px-2" onClick={onOpenMobileNav} aria-label="Abrir menú"><Menu size={18} /></button>
          <Link href="/" className="flex items-center gap-2 font-black tracking-tight text-brand-blue dark:text-white">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-campus-gradient text-white shadow">UC</span>
            <span className="hidden sm:block leading-none">
              <span className="block text-[15px]">UNDC Connect</span>
              <span className="block text-[11px] font-medium text-brand-green">CañeteCampus</span>
            </span>
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar personas, apuntes, grupos, #hashtags..." className="input pl-9 bg-gray-100 dark:bg-[#3a3b3c] border-transparent" />
        </div>

        <nav className="hidden lg:flex items-center justify-center gap-1 flex-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.href;
            return (
              <Link key={tab.href} href={tab.href} className={cn("relative px-5 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2", isActive ? "text-brand-blue2 bg-blue-50 dark:bg-blue-900/20" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-[#3a3b3c] dark:text-gray-300")} title={tab.label}>
                <Icon size={20} />
                <span className="hidden xl:inline">{tab.label}</span>
                {isActive && <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded bg-brand-blue2" />}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button className="btn-secondary !px-2.5" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Cambiar tema">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/notificaciones" className="btn-secondary !px-2.5 relative" aria-label="Notificaciones"><Bell size={18} /><span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-red-500 text-[10px] text-white flex items-center justify-center">3</span></Link>
          <Link href="/messages" className="btn-secondary !px-2.5 relative" aria-label="Mensajes"><MessageCircle size={18} /><span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-red-500 text-[10px] text-white flex items-center justify-center">2</span></Link>
          <Link href="/perfil" className="flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-gray-100 dark:hover:bg-[#3a3b3c]">
            <Avatar src={profile?.avatar_url} name={profile?.nombre || "Invitado UNDC"} size={34} />
            <span className="hidden xl:block text-sm font-medium max-w-[120px] truncate">{profile?.nombre?.split(" ")[0] || "Invitado"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
