"use client";

import { useState } from "react";
import { Navbar } from "./navbar";
import { LeftSidebar } from "./left-sidebar";
import { RightSidebar } from "./right-sidebar";
import { MessengerDock } from "@/components/messenger/messenger-dock";
import { cn } from "@/lib/utils";

export function AppShell({ children, hideRight = false }: { children: React.ReactNode; hideRight?: boolean }) {
  const [mobileNav, setMobileNav] = useState(false);
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-brand-dark">
      <Navbar onOpenMobileNav={() => setMobileNav(true)} />
      <div className="mx-auto max-w-[1600px] px-2 sm:px-4 py-4 gap-4 grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,720px)_320px] justify-center">
        <aside className={cn("hidden lg:block", mobileNav && "!block fixed inset-0 z-50 bg-black/40 lg:static lg:bg-transparent")}>
          <div className={cn("h-full lg:h-auto", mobileNav && "w-[290px] bg-gray-100 dark:bg-brand-dark p-3 overflow-y-auto")}> 
            {mobileNav && <button className="btn-secondary mb-3 w-full lg:hidden" onClick={() => setMobileNav(false)}>Cerrar</button>}
            <LeftSidebar />
          </div>
        </aside>
        <main className="min-w-0">{children}</main>
        {!hideRight && <aside className="hidden xl:block"><RightSidebar /></aside>}
      </div>
      <MessengerDock />
    </div>
  );
}
