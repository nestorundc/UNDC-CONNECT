import { AppShell } from "@/components/layout/app-shell";
import { Bell, Car, Heart, MessageCircle, Users } from "lucide-react";

const items = [
  { icon: Heart, text: "A María Fernanda Rojas le pareció útil tu publicación en Hualcará.", time: "hace 10 min" },
  { icon: MessageCircle, text: "Carlos Quispe te envió un mensaje sobre carpool.", time: "hace 20 min" },
  { icon: Car, text: "Nueva ruta San Vicente → San Luis disponible a las 07:30.", time: "hace 1 h" },
  { icon: Users, text: "Te invitaron al grupo 'Semillero de Investigación Agraria'.", time: "ayer" },
];

export default function NotificacionesPage() {
  return (
    <AppShell>
      <div className="max-w-[720px] mx-auto card p-4">
        <h1 className="text-xl font-bold flex items-center gap-2 mb-4"><Bell className="text-brand-blue2" /> Notificaciones</h1>
        <div className="space-y-2">
          {items.map((n, i) => { const Icon = n.icon; return (
            <div key={i} className="flex gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-[#3a3b3c]">
              <div className="h-10 w-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-brand-blue2 flex items-center justify-center"><Icon size={18} /></div>
              <div><div className="text-sm">{n.text}</div><div className="text-xs muted">{n.time}</div></div>
            </div>
          );})}
        </div>
      </div>
    </AppShell>
  );
}
