export type SedeId = "san-luis" | "san-vicente" | "hualcara" | "imperial";

export type SchoolId =
  | "ingenieria-sistemas"
  | "administracion"
  | "contabilidad"
  | "agronomia"
  | "turismo-hoteleria";

export type TurnoId = "mañana" | "tarde" | "noche";

export type UserRole = "estudiante" | "docente" | "delegado" | "admin";

export interface Profile {
  id: string;
  nombre: string;
  username: string;
  email: string;
  avatar_url: string;
  cover_url?: string;
  codigo_universitario: string;
  escuela_profesional: SchoolId;
  ciclo: string;
  turno?: TurnoId;
  sede_principal: SedeId;
  bio: string;
  verificado: boolean;
  rol?: UserRole;
}

export type ReactionType = "like" | "love" | "util" | "crack";

export interface Comment {
  id: string;
  post_id: string;
  author: Profile;
  content: string;
  created_at: string;
  parent_id?: string | null;
  replies?: Comment[];
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface Post {
  id: string;
  author: Profile;
  content: string;
  created_at: string;
  sede: SedeId | "todas";
  escuela?: SchoolId | "todas";
  tipo: "post" | "encuesta" | "apunte" | "evento";
  images?: string[];
  attachment?: { name: string; url: string; type: "pdf" | "doc" | "link" };
  poll?: { question: string; options: PollOption[]; closes_at?: string };
  reactions: Record<ReactionType, number>;
  my_reaction?: ReactionType | null;
  comments_count: number;
  comments?: Comment[];
  shares: number;
  tags?: string[];
}

export interface Story {
  id: string;
  author: Profile;
  sede: SedeId;
  image: string;
  created_at: string;
  seen?: boolean;
}

export interface CarpoolRide {
  id: string;
  driver: Profile;
  origen: SedeId | "mala" | "imperial" | "quilmana" | "san-vicente" | "san-luis";
  destino: SedeId | "mala" | "imperial" | "quilmana" | "san-vicente" | "san-luis";
  salida: string;
  asientos_total: number;
  asientos_disponibles: number;
  punto_encuentro: string;
  coords: [number, number];
  destino_coords: [number, number];
  precio: number;
  notas?: string;
  estado: "abierto" | "lleno" | "en-ruta";
}

export interface MarketplaceItem {
  id: string;
  seller: Profile;
  title: string;
  description: string;
  price: number;
  currency: "PEN";
  category: "libros" | "tecnologia" | "laboratorio" | "alquiler" | "comida" | "otros";
  sede: SedeId;
  image: string;
  created_at: string;
  status: "disponible" | "reservado" | "vendido";
}

export interface Group {
  id: string;
  name: string;
  description: string;
  escuela?: SchoolId | "interfacultades";
  sede?: SedeId | "todas";
  tipo: "estudio" | "investigacion" | "deportivo" | "cultural" | "oficial";
  cover: string;
  members: number;
}

export interface Conversation {
  id: string;
  title: string;
  avatar: string;
  isGroup: boolean;
  lastMessage: string;
  updatedAt: string;
  unread: number;
  participants: string[];
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  created_at: string;
}
