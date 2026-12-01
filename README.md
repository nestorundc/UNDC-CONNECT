# UNDC Connect (CañeteCampus)

MVP avanzado de red social universitaria exclusiva para la **Universidad Nacional de Cañete (UNDC)**.

## Stack
- Next.js 14+ (App Router), TypeScript estricto, Tailwind CSS, Framer Motion, Lucide Icons
- Supabase: Auth, PostgreSQL, Realtime, Storage, RLS
- Leaflet / React Leaflet para mapas

## Módulos incluidos
- Autenticación institucional con Google OAuth (`hd=undc.edu.pe`) y validación `@undc.edu.pe`
- Modo demo/invitado para evaluación
- Feed social con filtro por sede/carrera, historias, publicaciones, encuestas, reacciones y comentarios
- Ruta UNDC / Carpooling inter-sedes con mapa
- Marketplace estudiantil
- Hub académico y grupos
- Messenger en tiempo real (UI + integración Supabase Realtime)

## Configuración rápida
1. Instala dependencias:
   ```bash
   npm install
   ```
2. Crea un proyecto en Supabase y ejecuta `supabase/schema.sql` en el SQL Editor.
3. Copia `.env.example` a `.env.local` y completa las claves.
4. En Supabase Auth > Providers > Google, configura OAuth y usa el dominio permitido `undc.edu.pe`.
5. Inicia el proyecto:
   ```bash
   npm run dev
   ```

## Nota sobre datos UNDC
Los datos académicos y de sedes incluidos son una base inicial para el MVP, basada en la información provista del proyecto (5 carreras profesionales y sedes de Cañete). Antes de producción, validar nombres oficiales, facultades, autoridades y direcciones exactas con fuentes institucionales de la UNDC.
