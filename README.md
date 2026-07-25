# Helpdesk

Mesa de ayuda interna: alta y seguimiento de tickets de soporte, con nivel de incidencia, categoría y operador asignado, en un tablero Kanban (Abierto → En progreso → Resuelto → Cerrado). Incluye además un inventario de equipos y dispositivos (notebooks, monitores, teléfonos, etc.) asignables a los usuarios que reportan tickets.

Angular 19 standalone + signals, Reactive Forms, RxJS, guard funcional, Angular CDK para el drag & drop. No hay backend: los datos viven en `localStorage`, sembrados la primera vez desde `public/db.json` (ver `LocalCollection`, compartida por `tickets.service.ts` y `equipos.service.ts`). Así el deploy en Vercel funciona igual que en local, sin depender de ningún proceso aparte.

Niveles de incidencia: Baja → Media → Alta → Crítica.

Estados de equipo: Disponible → Asignado → En reparación → De baja. Un equipo "asignado" requiere una persona responsable (validación cruzada en el formulario).

Navegación como navbar horizontal (no sidebar lateral), con Dashboard, Tickets, Inventario, y placeholders de Operadores y Base de conocimiento.

## Capturas

| Login | Dashboard | Inventario |
|---|---|---|
| ![Login](screenshots/helpdesk-login.png) | ![Dashboard](screenshots/helpdesk-dashboard.png) | ![Inventario](screenshots/helpdesk-inventario.png) |

## Correrlo

```
npm install
npm run dev
```

Levanta `ng serve` en el puerto 4200. No hace falta ningún otro proceso: no hay backend que levantar aparte.

Login: cualquier usuario/contraseña no vacíos.

## Estructura

Esta vez organizada como `data-access / pages / ui` en vez de `core / features / shared`:

- `data-access/models`, `data-access/services`, `data-access/guards` — Ticket, Equipo, operadores, `TicketsService`, `EquiposService`, `LocalCollection` (persistencia en el navegador), `AuthService`, `authGuard`.
- `pages/` — login, dashboard, tickets-board, ticket-form, inventario, equipo-form.
- `ui/shell` — navbar horizontal y layout.
- `ui/coming-soon` — placeholder de Operadores/Base de conocimiento.
- `public/db.json` — datos de ejemplo con los que se siembra `localStorage` la primera vez (colecciones `tickets` y `equipos`).

## Pendiente

- Backend real (hoy la persistencia es 100% del lado del navegador).
- Historial de cambios por ticket y por equipo.
- SLA por nivel de incidencia con alertas de vencimiento.
- Vincular un equipo directamente a un ticket (hoy son secciones independientes).
- Operadores y Base de conocimiento (placeholders).
