import { CarpoolRide, Conversation, Group, MarketplaceItem, Message, Post, Profile, Story } from "@/types";
import { DEFAULT_GROUPS } from "./undc";

export const DEMO_PROFILE: Profile = {
  id: "demo-user",
  nombre: "Valeria Campus UNDC",
  username: "valeria.undc",
  email: "2021010452@undc.edu.pe",
  avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80",
  cover_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80",
  codigo_universitario: "2021010452",
  escuela_profesional: "ingenieria-sistemas",
  ciclo: "VIII",
  turno: "mañana",
  sede_principal: "san-luis",
  bio: "Estudiante de Ingeniería de Sistemas. Construyendo soluciones para conectar sedes UNDC.",
  verificado: true,
  rol: "estudiante"
};

export const PROFILES: Profile[] = [
  DEMO_PROFILE,
  {
    id: "u2",
    nombre: "Carlos Quispe",
    username: "carlos.adm",
    email: "2020020111@undc.edu.pe",
    avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
    codigo_universitario: "2020020111",
    escuela_profesional: "administracion",
    ciclo: "IX",
    turno: "tarde",
    sede_principal: "san-vicente",
    bio: "Administración UNDC. Emprendimiento y gestión en Cañete.",
    verificado: false,
    rol: "estudiante"
  },
  {
    id: "u3",
    nombre: "María Fernanda Rojas",
    username: "maria.agro",
    email: "2021030220@undc.edu.pe",
    avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=256&q=80",
    codigo_universitario: "2021030220",
    escuela_profesional: "agronomia",
    ciclo: "VII",
    turno: "mañana",
    sede_principal: "hualcara",
    bio: "Agronomía sostenible. Prácticas en Fundo Don Luis / Hualcará.",
    verificado: true,
    rol: "estudiante"
  },
  {
    id: "u4",
    nombre: "Jhosep Medina",
    username: "jhosep.conta",
    email: "2022010315@undc.edu.pe",
    avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80",
    codigo_universitario: "2022010315",
    escuela_profesional: "contabilidad",
    ciclo: "VI",
    turno: "noche",
    sede_principal: "san-vicente",
    bio: "Contabilidad y tributación. Buscando equipo para concursos.",
    verificado: false,
    rol: "estudiante"
  },
  {
    id: "u5",
    nombre: "Ana Lucía Paredes",
    username: "ana.turismo",
    email: "2020040507@undc.edu.pe",
    avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80",
    codigo_universitario: "2020040507",
    escuela_profesional: "turismo-hoteleria",
    ciclo: "X",
    turno: "tarde",
    sede_principal: "san-vicente",
    bio: "Turismo y Hotelería. Promoviendo experiencias del valle de Cañete.",
    verificado: true,
    rol: "delegado"
  }
];

export const STORIES: Story[] = [
  { id: "s1", author: PROFILES[1], sede: "san-vicente", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80", created_at: new Date(Date.now() - 1000 * 60 * 40).toISOString() },
  { id: "s2", author: PROFILES[2], sede: "hualcara", image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80", created_at: new Date(Date.now() - 1000 * 60 * 90).toISOString() },
  { id: "s3", author: PROFILES[0], sede: "san-luis", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80", created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { id: "s4", author: PROFILES[4], sede: "imperial", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80", created_at: new Date(Date.now() - 1000 * 60 * 200).toISOString() }
];

export const POSTS: Post[] = [
  {
    id: "p1",
    author: PROFILES[0],
    content: "¿Alguien de Administración en San Vicente quiere armar equipo para el reto de innovación UNDC? Desde Sistemas en San Luis podemos encargarnos del prototipo y dashboard. #InterSedes #UNDCConnect",
    created_at: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    sede: "todas",
    escuela: "todas",
    tipo: "post",
    images: ["https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"],
    reactions: { like: 34, love: 12, util: 18, crack: 5 },
    my_reaction: null,
    comments_count: 6,
    shares: 3,
    tags: ["InterSedes", "Hackathon"]
  },
  {
    id: "p2",
    author: PROFILES[2],
    content: "Hoy en Hualcará tuvimos práctica de análisis de suelo. Comparto fotos del campo y el reporte base para el curso. 🌱",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    sede: "hualcara",
    escuela: "agronomia",
    tipo: "apunte",
    images: ["https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80"],
    attachment: { name: "Guia-Analisis-Suelo-Hualcara.pdf", url: "#", type: "pdf" },
    reactions: { like: 21, love: 8, util: 40, crack: 1 },
    my_reaction: "util",
    comments_count: 4,
    shares: 9,
    tags: ["Agronomía", "Hualcará"]
  },
  {
    id: "p3",
    author: PROFILES[1],
    content: "Encuesta rápida para la integración de escuelas:",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    sede: "san-vicente",
    escuela: "todas",
    tipo: "encuesta",
    poll: {
      question: "¿Dónde hacemos la integración de Sistemas y Contabilidad?",
      options: [
        { id: "o1", label: "Casa de la Cultura - San Vicente", votes: 42 },
        { id: "o2", label: "Sede San Luis", votes: 35 },
        { id: "o3", label: "Virtual + meetup presencial", votes: 27 }
      ]
    },
    reactions: { like: 18, love: 2, util: 11, crack: 0 },
    my_reaction: null,
    comments_count: 12,
    shares: 2,
    tags: ["Encuesta"]
  },
  {
    id: "p4",
    author: PROFILES[4],
    content: "Estudiantes de Turismo y Hotelería estamos organizando una ruta gastronómica por Cañete para visitantes. Buscamos apoyo de Contabilidad para costos y de Sistemas para landing. ¡UNDC colaborativo!",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    sede: "san-vicente",
    escuela: "turismo-hoteleria",
    tipo: "post",
    images: ["https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"],
    reactions: { like: 44, love: 19, util: 16, crack: 2 },
    my_reaction: "love",
    comments_count: 8,
    shares: 6,
    tags: ["Turismo", "Cañete"]
  }
];

export const CARPOOL_RIDES: CarpoolRide[] = [
  {
    id: "r1",
    driver: PROFILES[1],
    origen: "san-vicente",
    destino: "san-luis",
    salida: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(),
    asientos_total: 4,
    asientos_disponibles: 2,
    punto_encuentro: "Parque Principal de San Vicente",
    coords: [-13.0754, -76.3834],
    destino_coords: [-13.0525, -76.4308],
    precio: 4,
    notas: "Salgo puntual, llevo materiales de clase.",
    estado: "abierto"
  },
  {
    id: "r2",
    driver: PROFILES[3],
    origen: "imperial",
    destino: "san-luis",
    salida: new Date(Date.now() + 1000 * 60 * 60 * 4).toISOString(),
    asientos_total: 3,
    asientos_disponibles: 1,
    punto_encuentro: "Plaza de Armas de Imperial",
    coords: [-13.0603, -76.3527],
    destino_coords: [-13.0525, -76.4308],
    precio: 5,
    estado: "abierto"
  },
  {
    id: "r3",
    driver: PROFILES[4],
    origen: "san-luis",
    destino: "san-vicente",
    salida: new Date(Date.now() + 1000 * 60 * 60 * 7).toISOString(),
    asientos_total: 4,
    asientos_disponibles: 0,
    punto_encuentro: "Puerta principal Sede San Luis",
    coords: [-13.0525, -76.4308],
    destino_coords: [-13.0754, -76.3834],
    precio: 4,
    estado: "lleno"
  }
];

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: "m1",
    seller: PROFILES[3],
    title: "Calculadora científica Casio fx-570",
    description: "En buen estado, ideal para Contabilidad y Sistemas. Entrega en San Vicente.",
    price: 65,
    currency: "PEN",
    category: "tecnologia",
    sede: "san-vicente",
    image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=1200&q=80",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    status: "disponible"
  },
  {
    id: "m2",
    seller: PROFILES[2],
    title: "Bata de laboratorio talla M",
    description: "Usada una vez, limpia. Perfecta para prácticas en Hualcará.",
    price: 35,
    currency: "PEN",
    category: "laboratorio",
    sede: "hualcara",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    status: "disponible"
  },
  {
    id: "m3",
    seller: PROFILES[4],
    title: "Alquiler cuarto cerca a San Vicente",
    description: "Cuarto amoblado para estudiantes UNDC, incluye wifi. 10 min de la Casa de la Cultura.",
    price: 450,
    currency: "PEN",
    category: "alquiler",
    sede: "san-vicente",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    status: "disponible"
  }
];

export const GROUPS: Group[] = DEFAULT_GROUPS;

export const CONVERSATIONS: Conversation[] = [
  { id: "c1", title: "Carlos Quispe", avatar: PROFILES[1].avatar_url, isGroup: false, lastMessage: "¿Coordinamos el carpool para mañana?", updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(), unread: 2, participants: ["demo-user", "u2"] },
  { id: "c2", title: "Equipo Hackathon UNDC", avatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=256&q=80", isGroup: true, lastMessage: "Valeria: subí el mockup al grupo.", updatedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(), unread: 0, participants: ["demo-user", "u2", "u4"] },
  { id: "c3", title: "María Fernanda Rojas", avatar: PROFILES[2].avatar_url, isGroup: false, lastMessage: "Te paso el PDF de Hualcará.", updatedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(), unread: 0, participants: ["demo-user", "u3"] }
];

export const MESSAGES: Message[] = [
  { id: "msg1", conversation_id: "c1", sender_id: "u2", content: "Hola Valeria, ¿vas mañana a San Luis?", created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { id: "msg2", conversation_id: "c1", sender_id: "demo-user", content: "Sí, tengo clase a las 8am. ¿Sales desde San Vicente?", created_at: new Date(Date.now() - 1000 * 60 * 20).toISOString() },
  { id: "msg3", conversation_id: "c1", sender_id: "u2", content: "¿Coordinamos el carpool para mañana?", created_at: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
  { id: "msg4", conversation_id: "c2", sender_id: "u4", content: "¿Quién arma la presentación?", created_at: new Date(Date.now() - 1000 * 60 * 50).toISOString() },
  { id: "msg5", conversation_id: "c2", sender_id: "demo-user", content: "Valeria: subí el mockup al grupo.", created_at: new Date(Date.now() - 1000 * 60 * 35).toISOString() }
];
