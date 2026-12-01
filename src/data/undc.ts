import { Group, SedeId, SchoolId } from "@/types";

export const SEDES: Record<SedeId, { id: SedeId; nombre: string; distrito: string; descripcion: string; coords: [number, number]; color: string; imagen: string }> = {
  "san-luis": {
    id: "san-luis",
    nombre: "Sede Académica San Luis",
    distrito: "San Luis, Cañete",
    descripcion: "Sede principal de formación en Ingeniería de Sistemas, Agronomía y actividades académicas.",
    coords: [-13.0525, -76.4308],
    color: "#1d4ed8",
    imagen: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80"
  },
  "san-vicente": {
    id: "san-vicente",
    nombre: "Casa de la Cultura / Sede Administrativa",
    distrito: "San Vicente de Cañete",
    descripcion: "Sede administrativa y académica para Administración, Contabilidad y Turismo y Hotelería.",
    coords: [-13.0754, -76.3834],
    color: "#15803d",
    imagen: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80"
  },
  hualcara: {
    id: "hualcara",
    nombre: "Fundo Don Luis / Hualcará",
    distrito: "Hualcará, Cañete",
    descripcion: "Laboratorios agrícolas, parcelas experimentales y prácticas de campo.",
    coords: [-13.0618, -76.3522],
    color: "#d97706",
    imagen: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80"
  },
  imperial: {
    id: "imperial",
    nombre: "Sede Imperial / Quilmaná",
    distrito: "Imperial - Quilmaná, Cañete",
    descripcion: "Extensión universitaria, bienestar, vinculación social y actividades intersedes.",
    coords: [-13.0603, -76.3527],
    color: "#7c3aed",
    imagen: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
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
