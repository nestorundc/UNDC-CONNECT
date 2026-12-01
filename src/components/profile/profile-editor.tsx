"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Save } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { useApp } from "@/components/providers";
import { CARRERAS, CICLO_OPTIONS, ROL_OPTIONS, SEDES, TURNO_OPTIONS } from "@/data/undc";
import { Profile, SchoolId, SedeId, TurnoId, UserRole } from "@/types";

type FormState = {
  nombre: string;
  username: string;
  codigo_universitario: string;
  rol: UserRole;
  ciclo: string;
  turno: TurnoId;
  escuela_profesional: SchoolId;
  sede_principal: SedeId;
  bio: string;
  avatar_url: string;
  cover_url: string;
};

function toForm(profile: Profile): FormState {
  return {
    nombre: profile.nombre,
    username: profile.username,
    codigo_universitario: profile.codigo_universitario,
    rol: profile.rol ?? "estudiante",
    ciclo: profile.ciclo || "I",
    turno: profile.turno ?? "mañana",
    escuela_profesional: profile.escuela_profesional,
    sede_principal: profile.sede_principal,
    bio: profile.bio,
    avatar_url: profile.avatar_url,
    cover_url: profile.cover_url ?? ""
  };
}

export function ProfileEditor() {
  const { profile, demoMode, updateProfile } = useApp();
  const [form, setForm] = useState<FormState>(() =>
    profile
      ? toForm(profile)
      : {
          nombre: "",
          username: "",
          codigo_universitario: "",
          rol: "estudiante",
          ciclo: "I",
          turno: "mañana",
          escuela_profesional: "ingenieria-sistemas",
          sede_principal: "san-luis",
          bio: "",
          avatar_url: "",
          cover_url: ""
        }
  );
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (profile) setForm(toForm(profile));
  }, [profile]);

  if (!profile) {
    return (
      <div className="card p-6">
        <p className="muted">Inicia sesión para editar tu perfil.</p>
        <Link href="/login" className="btn-primary mt-4 inline-flex">
          Ir a iniciar sesión
        </Link>
      </div>
    );
  }

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.nombre.trim() || !form.username.trim()) {
      setMsg({ type: "error", text: "El nombre y el usuario son obligatorios." });
      return;
    }
    setSaving(true);
    setMsg(null);
    const result = await updateProfile({
      nombre: form.nombre,
      username: form.username,
      codigo_universitario: form.codigo_universitario,
      rol: form.rol,
      ciclo: form.ciclo,
      turno: form.turno,
      escuela_profesional: form.escuela_profesional,
      sede_principal: form.sede_principal,
      bio: form.bio,
      avatar_url: form.avatar_url,
      cover_url: form.cover_url
    });
    setSaving(false);
    setMsg({ type: result.ok ? "ok" : "error", text: result.message ?? "Cambios guardados." });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Link href="/perfil" className="btn-secondary">
          <ArrowLeft size={16} /> Volver al perfil
        </Link>
        <span className="text-xs muted">{demoMode ? "Modo demo (se guarda en este navegador)" : "Cuenta vinculada a Supabase"}</span>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <section className="card overflow-hidden">
          <div
            className="h-40 bg-campus-gradient"
            style={form.cover_url ? { backgroundImage: `url(${form.cover_url})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
          />
          <div className="p-5 -mt-12 flex items-end gap-4">
            <Avatar src={form.avatar_url} name={form.nombre || "Usuario UNDC"} size={88} className="ring-4 ring-white dark:ring-brand-cardDark" />
            <div className="pb-1">
              <div className="font-bold text-xl flex items-center gap-2">
                {form.nombre || "Tu nombre"} <BadgeCheck className="text-brand-blue2" size={18} />
              </div>
              <div className="text-sm muted">@{form.username || "usuario"}</div>
            </div>
          </div>
        </section>

        <section className="card p-5 space-y-4">
          <div>
            <h2 className="font-semibold">Datos personales</h2>
            <p className="text-sm muted">Tu correo institucional está vinculado a tu cuenta y no se puede cambiar aquí.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Nombre completo</span>
              <input className="input" value={form.nombre} onChange={(e) => set("nombre", e.target.value)} placeholder="Nombres y apellidos" required />
            </label>
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Usuario</span>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                <input className="input pl-7" value={form.username} onChange={(e) => set("username", e.target.value.replace(/^@/, ""))} placeholder="usuario.undc" required />
              </div>
            </label>
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Correo institucional</span>
              <input className="input bg-gray-100 dark:bg-[#2f3031] cursor-not-allowed" value={profile.email} readOnly disabled />
            </label>
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Código universitario</span>
              <input
                className="input"
                value={form.codigo_universitario}
                onChange={(e) => set("codigo_universitario", e.target.value)}
                placeholder="Ej. 2021010452"
                inputMode="numeric"
              />
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-sm font-medium">Biografía</span>
            <textarea
              className="input min-h-[90px] resize-y"
              value={form.bio}
              onChange={(e) => set("bio", e.target.value)}
              placeholder="Cuéntale a la comunidad UNDC sobre ti..."
            />
          </label>
        </section>

        <section className="card p-5 space-y-4">
          <div>
            <h2 className="font-semibold">Información académica</h2>
            <p className="text-sm muted">Indica si eres estudiante o docente, y tu carrera, ciclo y turno.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Soy</span>
              <select className="input" value={form.rol} onChange={(e) => set("rol", e.target.value as UserRole)}>
                {ROL_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Carrera / Escuela profesional</span>
              <select
                className="input"
                value={form.escuela_profesional}
                onChange={(e) => set("escuela_profesional", e.target.value as SchoolId)}
              >
                {Object.values(CARRERAS).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Ciclo</span>
              <select className="input" value={form.ciclo} onChange={(e) => set("ciclo", e.target.value)}>
                {CICLO_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c === "Egresado" ? "Egresado" : `Ciclo ${c}`}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="text-sm font-medium">Turno</span>
              <select className="input" value={form.turno} onChange={(e) => set("turno", e.target.value as TurnoId)}>
                {TURNO_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 block sm:col-span-2">
              <span className="text-sm font-medium">Sede principal</span>
              <select
                className="input"
                value={form.sede_principal}
                onChange={(e) => set("sede_principal", e.target.value as SedeId)}
              >
                {Object.values(SEDES).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nombre} — {s.distrito}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="card p-5 space-y-4">
          <div>
            <h2 className="font-semibold">Foto de perfil y portada</h2>
            <p className="text-sm muted">Pega el enlace de una imagen (por ejemplo, tu foto de Google).</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1 block">
              <span className="text-sm font-medium">URL de foto de perfil</span>
              <input className="input" value={form.avatar_url} onChange={(e) => set("avatar_url", e.target.value)} placeholder="https://..." />
            </label>
            <label className="space-y-1 block">
              <span className="text-sm font-medium">URL de portada</span>
              <input className="input" value={form.cover_url} onChange={(e) => set("cover_url", e.target.value)} placeholder="https://..." />
            </label>
          </div>
        </section>

        {msg && (
          <div
            className={
              msg.type === "ok"
                ? "rounded-xl border border-green-200 bg-green-50 text-green-700 px-4 py-3 text-sm"
                : "rounded-xl border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm"
            }
          >
            {msg.text}
          </div>
        )}

        <div className="flex items-center justify-end gap-3">
          <Link href="/perfil" className="btn-secondary">
            Cancelar
          </Link>
          <button type="submit" className="btn-primary" disabled={saving}>
            <Save size={16} /> {saving ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </form>
    </div>
  );
}
