# Helpdesk

Mesa de ayuda interna: alta y seguimiento de tickets de soporte, con nivel de incidencia, categoría y operador asignado, en un tablero Kanban (Abierto → En progreso → Resuelto → Cerrado).

Angular 19 standalone + signals, Reactive Forms, RxJS, guard funcional, Angular CDK para el drag & drop. Backend mock con json-server (cambiar `API_URL` en `tickets.service.ts` para apuntar a uno real).

Niveles de incidencia: Baja → Media → Alta → Crítica.

## Correrlo

```
npm install
npm run dev
```

Levanta json-server (3000) y `ng serve` (4200) juntos.

Login: cualquier usuario/contraseña no vacíos.

## Estructura

Esta vez organizada como `data-access / pages / ui` en vez de `core / features / shared`:

- `data-access/models`, `data-access/services`, `data-access/guards` — Ticket, operadores, `TicketsService`, `AuthService`, `authGuard`.
- `pages/` — login, dashboard, tickets-board, ticket-form.
- `ui/shell` — sidebar y layout.
- `ui/coming-soon` — placeholder de Activos/Base de conocimiento.
- `db.json` — datos para json-server.

## Pendiente

- Backend real.
- Historial de cambios por ticket.
- SLA por nivel de incidencia con alertas de vencimiento.
