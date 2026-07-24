# Helpdesk

Mesa de ayuda interna: alta y seguimiento de tickets de soporte, con nivel de incidencia, categoría y operador asignado, en un tablero Kanban (Abierto → En progreso → Resuelto → Cerrado). Incluye además un inventario de equipos y dispositivos (notebooks, monitores, teléfonos, etc.) asignables a los usuarios que reportan tickets.

Angular 19 standalone + signals, Reactive Forms, RxJS, guard funcional, Angular CDK para el drag & drop. Backend mock con json-server (cambiar `API_URL` en `tickets.service.ts` / `equipos.service.ts` para apuntar a uno real).

Niveles de incidencia: Baja → Media → Alta → Crítica.

Estados de equipo: Disponible → Asignado → En reparación → De baja. Un equipo "asignado" requiere una persona responsable (validación cruzada en el formulario).

Navegación como navbar horizontal (no sidebar lateral), con Dashboard, Tickets, Inventario, y placeholders de Operadores y Base de conocimiento.

## Correrlo

```
npm install
npm run dev
```

Levanta json-server (3000) y `ng serve` (4200) juntos.

Login: cualquier usuario/contraseña no vacíos.

## Estructura

Esta vez organizada como `data-access / pages / ui` en vez de `core / features / shared`:

- `data-access/models`, `data-access/services`, `data-access/guards` — Ticket, Equipo, operadores, `TicketsService`, `EquiposService`, `AuthService`, `authGuard`.
- `pages/` — login, dashboard, tickets-board, ticket-form, inventario, equipo-form.
- `ui/shell` — navbar horizontal y layout.
- `ui/coming-soon` — placeholder de Operadores/Base de conocimiento.
- `db.json` — datos para json-server (colecciones `tickets` y `equipos`).

## Pendiente

- Backend real.
- Historial de cambios por ticket y por equipo.
- SLA por nivel de incidencia con alertas de vencimiento.
- Vincular un equipo directamente a un ticket (hoy son secciones independientes).
- Operadores y Base de conocimiento (placeholders).
