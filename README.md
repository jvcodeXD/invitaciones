# 💌 Invitaciones

Sistema de invitaciones personalizadas para varios eventos. Cada invitado recibe un enlace único con su nombre, y cada evento tiene su propio diseño.

**Eventos incluidos:**

| Evento | Plantilla | Fecha |
|---|---|---|
| Graduación de Noemí | `components/plantillas/Graduacion.tsx` | 12/12/2025 |
| Baby Shower de Emma Sylvana | `components/plantillas/BabyShower.tsx` | 15/03/2025 |

## Tecnologías

Next.js 14 (App Router), TypeScript, Material UI y Firebase Firestore. No necesita un servidor propio.

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # y completa las credenciales de Firebase
npm run dev
```

Para configurar Firebase desde cero, consulta [FIREBASE_SETUP.md](FIREBASE_SETUP.md).

## Rutas

| Ruta | Para qué sirve |
|---|---|
| `/` | Portada con la lista de eventos |
| `/admin?evento=<id>` | Panel para agregar, copiar y eliminar invitados de un evento |
| `/invitacion/<id-invitado>` | Invitación personal. El diseño se elige según el evento del invitado |
| `/invitacion/general?evento=<id>` | Invitación sin nombre, para compartir en grupos (sin `evento` = graduación) |

## Datos en Firestore

Todos los invitados están en la colección `invitados`:

| Campo | Descripción |
|---|---|
| `nombre`, `apellido` | Nombre del invitado (el apellido es opcional en algunos eventos) |
| `mensaje` | Mensaje personal opcional |
| `hora` | Hora de llegada personalizada (solo en eventos con `pedirHora`) |
| `evento` | Id del evento. Los invitados sin este campo son de la graduación |
| `createdAt` | Fecha de creación |

## Añadir un evento nuevo

1. **Configurar el evento:** agrega su configuración a `EVENTOS` en [lib/eventos.ts](lib/eventos.ts), con id, nombre, fecha, color y los campos que pide.
2. **Crear la plantilla:** crea su diseño en `components/plantillas/` y regístralo en [components/plantillas/index.tsx](components/plantillas/index.tsx).
3. **Añadir las imágenes:** colócalas en `public/images/<evento>/`.

El panel y la portada muestran el evento nuevo automáticamente.

## Despliegue

Está publicado en Vercel. Las variables de entorno `NEXT_PUBLIC_FIREBASE_*` deben estar configuradas en el proyecto de Vercel.

```bash
vercel --prod
```
