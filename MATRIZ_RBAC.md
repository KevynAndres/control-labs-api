# Matriz de permisos de ControlLabs API

Cada fila indica quién puede ejecutar una operación. Todas las rutas de la tabla comienzan con `/api/v1`.

| Operación | Método y ruta | Sin sesión | ADMIN | GUARDA | INSTRUCTOR |
|---|---|---|---|---|---|
| Verificar el servidor | `GET /health` | Sí | Sí | Sí | Sí |
| Iniciar sesión | `POST /auth/login` | Con credenciales válidas | Con credenciales válidas | Con credenciales válidas | Con credenciales válidas |
| Ver el perfil | `GET /auth/me` | No | Su perfil | Su perfil | Su perfil |
| Crear un préstamo | `POST /loans` | No | No | Sí, queda asociado a su usuario | No |
| Buscar préstamos | `GET /loans/search` | No | Todos | Los que creó | Los que tiene asignados |
| Ver un préstamo | `GET /loans/:id` | No | Cualquiera | Uno que creó | Uno asignado |
| Aceptar el inventario | `PUT /loans/:id/accept` | No | No | No | Solo un préstamo asignado y pendiente |
| Eliminar préstamo pendiente | `DELETE /loans/:id` | No | Sí | No | No |
| Administrar usuarios | `POST /users`, `GET /users/search`, `GET, PATCH, DELETE /users/:id`, `PUT /users/:id/inactivate` | No | Sí | No | No |
| Consultar salas o equipos | `GET /labs/search`, `GET /labs/:id`, `GET /equipments/search`, `GET /equipments/:id` | No | Sí | Sí | Sí |
| Administrar salas o equipos | `POST /labs`, `POST /equipments`, `PATCH, DELETE /labs/:id`, `PATCH, DELETE /equipments/:id` | No | Sí | No | No |
| Reportar incidente | `POST /incidents` | No | Sí | Sí | Sí |
| Consultar incidentes | `GET /incidents/search`, `GET /incidents/:id` | No | Todos | Propios | Propios |
| Gestionar incidentes | `PATCH, DELETE /incidents/:id` | No | Sí | No | No |

## Cómo explicarlo en la sustentación

El guarda registra el préstamo y selecciona al instructor. La API obtiene la identidad del guarda de su token. El instructor consulta sus préstamos asignados y acepta el inventario. El estado cambia de `PENDIENTE_APROBACION` a `APROBADO_Y_FIRMADO`. El administrador puede consultar el resultado.

| Caso para demostrar | Respuesta esperada |
|---|---|
| Consultar préstamos sin token | `401` |
| Intentar crear un préstamo con un token de instructor | `403` |
| Crear un préstamo con un token de guarda y datos válidos | `201` |
| Aceptarlo con el token del instructor asignado | `200` |
| Repetir la aceptación | `409` |

Los permisos por ruta están en [loan.routes.ts](src/routes/loan.routes.ts). El [controlador](src/controllers/loan.controller.ts) aplica los filtros por usuario y el [servicio](src/services/loan.service.ts) comprueba la asignación y el estado al aceptar.
