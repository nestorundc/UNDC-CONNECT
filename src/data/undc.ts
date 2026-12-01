import { Group, SedeId, SchoolId, TurnoId, UserRole } from "@/types";

export const SEDES: Record<SedeId, { id: SedeId; nombre: string; distrito: string; descripcion: string; coords: [number, number]; color: string; imagen: string }> = {
  "san-luis": {
    id: "san-luis",
    nombre: "Sede Académica San Luis",
    distrito: "San Luis, Cañete",
    descripcion: "Sede principal de formación en Ingeniería de Sistemas, Agronomía y actividades académicas.",
    coords: [-13.0525, -76.4308],
    color: "#1d4ed8",
    imagen: "/images/undc/undc-campus-01.jpg"
  },
  "san-vicente": {
    id: "san-vicente",
    nombre: "Casa de la Cultura / Sede Administrativa",
    distrito: "San Vicente de Cañete",
    descripcion: "Sede administrativa y académica para Administración, Contabilidad y Turismo y Hotelería.",
    coords: [-13.0754, -76.3834],
    color: "#15803d",
    imagen: "/images/undc/undc-campus-03.jpg"
  },
  hualcara: {
    id: "hualcara",
    nombre: "Fundo Don Luis / Hualcará",
    distrito: "Hualcará, Cañete",
    descripcion: "Laboratorios agrícolas, parcelas experimentales y prácticas de campo.",
    coords: [-13.0618, -76.3522],
    color: "#d97706",
    imagen: "/images/undc/undc-campus-06.jpg"
  },
  imperial: {
    id: "imperial",
    nombre: "Sede Imperial / Quilmaná",
    distrito: "Imperial - Quilmaná, Cañete",
    descripcion: "Extensión universitaria, bienestar, vinculación social y actividades intersedes.",
    coords: [-13.0603, -76.3527],
    color: "#7c3aed",
    imagen: "/images/undc/undc-campus-09.jpg"
  }
};

export const CARRERAS: Record<SchoolId, { id: SchoolId; nombre: string; facultad: string; color: string; sedeBase: SedeId; descripcion: string }> = {
  "ingenieria-sistemas": {
    id: "ingenieria-sistemas",
    nombre: "Ingeniería de Sistemas",
    facultad: "Facultad de Ingeniería",
    color: "#1d4ed8",
    sedeBase: "san-luis",
    descripcion: "Software, redes, IA, transformación digital y soluciones para la región."
  },
  administracion: {
    id: "administracion",
    nombre: "Administración",
    facultad: "Facultad de Ciencias Empresariales",
    color: "#15803d",
    sedeBase: "san-vicente",
    descripcion: "Gestión, emprendimiento, estrategia y liderazgo organizacional."
  },
  contabilidad: {
    id: "contabilidad",
    nombre: "Contabilidad",
    facultad: "Facultad de Ciencias Empresariales",
    color: "#d97706",
    sedeBase: "san-vicente",
    descripcion: "Finanzas, auditoría, tributación y gestión contable."
  },
  agronomia: {
    id: "agronomia",
    nombre: "Agronomía",
    facultad: "Facultad de Ciencias Agrarias",
    color: "#16a34a",
    sedeBase: "san-luis",
    descripcion: "Producción agrícola sostenible, innovación y desarrollo del valle de Cañete."
  },
  "turismo-hoteleria": {
    id: "turismo-hoteleria",
    nombre: "Administración de Turismo y Hotelería",
    facultad: "Facultad de Ciencias Empresariales",
    color: "#ea580c",
    sedeBase: "san-vicente",
    descripcion: "Turismo, hospitalidad, gestión de servicios y desarrollo local."
  }
};

export const ROLE_LABELS: Record<UserRole, string> = {
  estudiante: "Estudiante",
  docente: "Docente",
  delegado: "Delegado",
  admin: "Administrador"
};

export const ROL_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "estudiante", label: "Estudiante" },
  { value: "docente", label: "Docente / Profesor" },
  { value: "delegado", label: "Delegado de aula" },
  { value: "admin", label: "Administrador" }
];

export const TURNO_OPTIONS: { value: TurnoId; label: string }[] = [
  { value: "mañana", label: "Turno mañana" },
  { value: "tarde", label: "Turno tarde" },
  { value: "noche", label: "Turno noche" }
];

export const CICLO_OPTIONS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "Egresado"] as const;

export const CAMPUS_GALLERY: { src: string; sede: SedeId; caption: string }[] = [
  { src: "/images/undc/undc-campus-01.jpg", sede: "san-luis", caption: "Campus Universitario San Luis" },
  { src: "/images/undc/undc-campus-02.jpg", sede: "san-luis", caption: "Open Door UNDC" },
  { src: "/images/undc/undc-campus-03.jpg", sede: "san-vicente", caption: "Casa de la Cultura" },
  { src: "/images/undc/undc-campus-04.jpg", sede: "san-vicente", caption: "Vida académica" },
  { src: "/images/undc/undc-campus-06.jpg", sede: "hualcara", caption: "Prácticas de campo" },
  { src: "/images/undc/undc-campus-08.jpg", sede: "hualcara", caption: "Laboratorios UNDC" },
  { src: "/images/undc/undc-campus-09.jpg", sede: "imperial", caption: "Actividades inter-sedes" },
  { src: "/images/undc/undc-campus-11.jpg", sede: "imperial", caption: "Feria institucional" },
  { src: "/images/undc/undc-campus-12.jpg", sede: "san-luis", caption: "Comunidad UNDC" }
];

export const SEDE_OPTIONS = [
  { value: "todas", label: "Todo el Campus UNDC" },
  { value: "san-luis", label: "Sede San Luis" },
  { value: "san-vicente", label: "Casa de la Cultura / San Vicente" },
  { value: "hualcara", label: "Fundo Hualcará" },
  { value: "imperial", label: "Imperial / Quilmaná" }
] as const;

export const CAREER_OPTIONS = [
  { value: "todas", label: "Todas las carreras" },
  ...Object.values(CARRERAS).map((c) => ({ value: c.id, label: c.nombre }))
] as const;

export const DEFAULT_GROUPS: Group[] = [
  { id: "g1", name: "Ingeniería de Sistemas UNDC", description: "Proyectos, código, hackathons y apoyo entre ciclos.", escuela: "ingenieria-sistemas", sede: "san-luis", tipo: "estudio", cover: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80", members: 428 },
  { id: "g2", name: "Semillero de Investigación Agraria", description: "Investigación aplicada al valle de Cañete y prácticas en Hualcará.", escuela: "agronomia", sede: "hualcara", tipo: "investigacion", cover: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80", members: 156 },
  { id: "g3", name: "Emprendedores UNDC", description: "Negocios estudiantiles, turismo, contabilidad y administración.", escuela: "interfacultades", sede: "todas", tipo: "cultural", cover: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80", members: 312 },
  { id: "g4", name: "Deportes Inter-sedes", description: "Fútbol, vóley y actividades de bienestar universitario.", escuela: "interfacultades", sede: "imperial", tipo: "deportivo", cover: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80", members: 241 }
];
