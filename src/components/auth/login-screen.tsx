"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { GraduationCap, ShieldCheck, MapPinned, Sparkles } from "lucide-react";
import { signInWithGoogle } from "@/lib/auth/actions";
import { useApp } from "@/components/providers";

const errorMap: Record<string, string> = {
  invalid_domain: "Acceso denegado: solo se permiten correos institucionales @undc.edu.pe.",
  supabase_not_configured: "Supabase no está configurado. Usa el modo demo o completa .env.local.",
  auth_callback: "No se pudo completar la autenticación. Intenta nuevamente."
};

export function LoginScreen() {
  const router = useRouter();
  const params = useSearchParams();
  const { enableDemo, disableDemo } = useApp();
  const [pending, startTransition] = useTransition();
  const [loadingDemo, setLoadingDemo] = useState(false);
  const err = params.get("error");
  const errorMsg = err ? (errorMap[err] || err) : null;

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-gray-100 dark:bg-brand-dark">
      <div className="hidden lg:flex relative overflow-hidden bg-campus-gradient text-white p-10 flex-col justify-between">
        <Image src="/images/undc/undc-campus-01.jpg" alt="Campus de la Universidad Nacional de Cañete" fill priority sizes="50vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/80 via-brand-blue2/60 to-brand-green/70" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_white,_transparent_45%)]" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur"><span className="font-black text-lg">UC</span><span className="font-semibold">UNDC Connect</span></div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10 text-4xl xl:text-5xl font-black leading-tight max-w-xl">La red social que conecta todas las sedes de la UNDC.</motion.h1>
          <p className="mt-4 text-white/85 max-w-lg">San Luis, San Vicente, Hualcará e Imperial en un solo ecosistema digital para estudiar, colaborar, moverte y emprender.</p>
        </div>
        <div className="relative grid grid-cols-2 gap-3 max-w-xl">
          {[
            { icon: ShieldCheck, title: "Acceso institucional", desc: "Solo correos @undc.edu.pe" },
            { icon: MapPinned, title: "Inter-sedes", desc: "Carpooling y mapa en vivo" },
            { icon: GraduationCap, title: "Vida académica", desc: "Apuntes, grupos y eventos" },
            { icon: Sparkles, title: "Experiencia moderna", desc: "UI rápida tipo red social" }
          ].map((f) => { const Icon = f.icon; return (
            <div key={f.title} className="rounded-2xl bg-white/10 backdrop-blur p-4"><Icon className="mb-2" /><div className="font-semibold">{f.title}</div><div className="text-sm text-white/80">{f.desc}</div></div>
          );})}
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card w-full max-w-md p-8">
          <div className="lg:hidden inline-flex items-center gap-2 rounded-xl bg-campus-gradient text-white px-3 py-2 mb-5 font-semibold"><span className="font-black">UC</span> UNDC Connect</div>
          <h2 className="text-2xl font-bold">Ingresa a CañeteCampus</h2>
          <p className="muted mt-1 text-sm">Red exclusiva para estudiantes, docentes y administrativos de la Universidad Nacional de Cañete.</p>

          {errorMsg && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">{errorMsg}</div>}

          <div className="mt-6 space-y-3">
            <form action={() => startTransition(async () => { disableDemo(); await signInWithGoogle(); })}>
              <button type="submit" disabled={pending} className="w-full btn-primary !py-3 !text-base">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M21.35 11.1h-9.18v2.96h5.27c-.23 1.5-1.6 4.4-5.27 4.4c-3.17 0-5.76-2.62-5.76-5.86s2.59-5.86 5.76-5.86c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.7 4.14 14.7 3.2 12.17 3.2C7.3 3.2 3.35 7.16 3.35 12s3.95 8.8 8.82 8.8c5.09 0 8.46-3.58 8.46-8.62c0-.58-.06-.94-.14-1.35z"/></svg>
                {pending ? "Conectando con Google..." : "Continuar con Google @undc.edu.pe"}
              </button>
            </form>
            <div className="text-xs muted text-center">Google OAuth configurado con restricción <code>hd=undc.edu.pe</code>. El backend/trigger SQL rechaza dominios no institucionales.</div>
            <div className="relative py-1"><div className="absolute inset-0 flex items-center"><div className="w-full border-t" /></div><div className="relative flex justify-center"><span className="bg-white dark:bg-brand-cardDark px-2 text-xs muted">evaluación / demo</span></div></div>
            <button
              className="w-full btn-secondary !py-3"
              disabled={loadingDemo}
              onClick={() => { setLoadingDemo(true); enableDemo(); router.push("/"); router.refresh(); }}
            >
              {loadingDemo ? "Entrando..." : "Entrar en modo Demo / Invitado Institucional"}
            </button>
          </div>

          <p className="text-xs muted mt-6">Al ingresar, confirmas que perteneces a la comunidad UNDC o estás evaluando el MVP. Para producción, configura Google Cloud Console y Supabase Auth.</p>
        </motion.div>
      </div>
    </div>
  );
}
