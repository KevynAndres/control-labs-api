# Matriz de permisos de ControlLabs API

**✓ Permitido · ✗ Denegado.** Busca la acción y lee la columna de tu rol. La última columna explica el alcance.

**Thunder Client:** agrega la ruta a `http://localhost:3560/api/v1`. Sustituye `:id` por un ID real. Solo salud y login son públicos.

## Acceso y perfil

| Acción | ADMIN | GUARDA | INSTRUCTOR | Método y ruta | Alcance |
|---|:---:|:---:|:---:|---|---|
| Verificar el servidor | ✓ | ✓ | ✓ | `GET /health` | Público. |
| Iniciar sesión | ✓ | ✓ | ✓ | `POST /auth/login` | Público. Requiere credenciales válidas. |
| Consultar el perfil | ✓ | ✓ | ✓ | `GET /auth/me` | Cada usuario consulta su perfil. |

## Préstamos

| Acción | ADMIN | GUARDA | INSTRUCTOR | Método y ruta | Alcance |
|---|:---:|:---:|:---:|---|---|
| Crear | ✗ | ✓ | ✗ | `POST /loans` | Se registra a nombre del guarda. |
| Buscar | ✓ | ✓ | ✓ | `GET /loans/search` | Admin: todos. Guarda: los que creó. Instructor: los asignados. |
| Consultar detalle | ✓ | ✓ | ✓ | `GET /loans/:id` | Admin: todos. Guarda: los que creó. Instructor: los asignados. |
| Aceptar inventario | ✗ | ✗ | ✓ | `PUT /loans/:id/accept` | Solo el instructor asignado y si sigue pendiente. |
| Eliminar | ✓ | ✗ | ✗ | `DELETE /loans/:id` | Solo préstamos pendientes. |

## Usuarios

| Acción | ADMIN | GUARDA | INSTRUCTOR | Método y ruta | Alcance |
|---|:---:|:---:|:---:|---|---|
| Crear | ✓ | ✗ | ✗ | `POST /users` | — |
| Buscar | ✓ | ✗ | ✗ | `GET /users/search` | — |
| Consultar detalle | ✓ | ✗ | ✗ | `GET /users/:id` | — |
| Editar | ✓ | ✗ | ✗ | `PATCH /users/:id` | — |
| Inactivar | ✓ | ✗ | ✗ | `PUT /users/:id/inactivate` | — |
| Eliminar | ✓ | ✗ | ✗ | `DELETE /users/:id` | — |

## Salas

| Acción | ADMIN | GUARDA | INSTRUCTOR | Método y ruta | Alcance |
|---|:---:|:---:|:---:|---|---|
| Crear | ✓ | ✗ | ✗ | `POST /labs` | — |
| Buscar | ✓ | ✓ | ✓ | `GET /labs/search` | — |
| Consultar detalle | ✓ | ✓ | ✓ | `GET /labs/:id` | — |
| Editar | ✓ | ✗ | ✗ | `PATCH /labs/:id` | — |
| Eliminar | ✓ | ✗ | ✗ | `DELETE /labs/:id` | — |

## Equipos

| Acción | ADMIN | GUARDA | INSTRUCTOR | Método y ruta | Alcance |
|---|:---:|:---:|:---:|---|---|
| Crear | ✓ | ✗ | ✗ | `POST /equipments` | — |
| Buscar | ✓ | ✓ | ✓ | `GET /equipments/search` | — |
| Consultar detalle | ✓ | ✓ | ✓ | `GET /equipments/:id` | — |
| Editar | ✓ | ✗ | ✗ | `PATCH /equipments/:id` | — |
| Eliminar | ✓ | ✗ | ✗ | `DELETE /equipments/:id` | — |

## Incidentes

| Acción | ADMIN | GUARDA | INSTRUCTOR | Método y ruta | Alcance |
|---|:---:|:---:|:---:|---|---|
| Crear | ✓ | ✓ | ✓ | `POST /incidents` | — |
| Buscar | ✓ | ✓ | ✓ | `GET /incidents/search` | Admin: todos. Guarda e instructor: los que reportaron. |
| Consultar detalle | ✓ | ✓ | ✓ | `GET /incidents/:id` | Admin: todos. Guarda e instructor: los que reportaron. |
| Actualizar estado | ✓ | ✗ | ✗ | `PATCH /incidents/:id` | — |
| Eliminar | ✓ | ✗ | ✗ | `DELETE /incidents/:id` | — |

## Cómo demostrar los permisos en Thunder Client

Obtén un token por rol con `POST /auth/login` usando las cuentas de demostración. En **Auth → Bearer**, pega el token correspondiente. Antes de cambiar de prueba, comprueba el rol con `GET /auth/me`. Los resultados siguientes son los esperados para cada petición.

| Prueba | Qué cambiar en Thunder | Qué debe responder la API |
|---|---|---|
| Misma ruta, tres identidades | Envía `GET /users/search` sin token, con token de guarda y con token de administrador. | **401**, **403** y **200**, respectivamente. |
| Datos incompletos | Envía `POST /auth/login` con `{}` en **Body → JSON**. | **400** porque faltan correo y contraseña. |
| Crear un préstamo | Como guarda, envía `POST /loans` con `roomId`, `instructorId` y `numeroPc`. Guarda el ID devuelto. | **201** y estado `PENDIENTE_APROBACION`. La API toma el guarda del token. |
| Aceptar dos veces | Con el token del instructor asignado, envía dos veces `PUT /loans/:id/accept` para ese ID. | Primero **200** y estado `APROBADO_Y_FIRMADO`. Después **409** porque el préstamo ya fue aceptado. |
| Comprobar el alcance de un incidente | Como guarda, crea uno con `POST /incidents`. Consulta su ID como guarda, como instructor y como administrador. | **201** al crearlo. En el detalle devuelve **200**, **404** y **200**, respectivamente. El instructor solo puede consultar los que él reportó. |

Un listado permitido sin registros devuelve **200** con una lista vacía. Una eliminación correcta devuelve **204** con el cuerpo vacío. La inactivación de un usuario conserva su registro e invalida el acceso de esa cuenta.

## Dónde se aplica cada regla

| Si te preguntan… | Dónde mostrarlo en VS Code |
|---|---|
| ¿Quién verifica el token y el rol? | [Middleware de autenticación](src/middlewares/auth.middleware.ts). `authenticate` comprueba la sesión y `authorize` verifica los roles admitidos. |
| ¿Quién puede crear o aceptar un préstamo? | [Rutas de préstamos](src/routes/loan.routes.ts). El [controlador](src/controllers/loan.controller.ts) utiliza la identidad del token y el [servicio](src/services/loan.service.ts) comprueba la asignación y el estado. |
| ¿Dónde se protegen los usuarios, salas y equipos? | [Usuarios](src/routes/users.routes.ts), [salas](src/routes/labs.routes.ts) y [equipos](src/routes/equipments.routes.ts). En usuarios se exige administrador para todo el módulo. En salas y equipos el permiso depende de la operación. |
| ¿Por qué dos roles pueden consultar incidentes y obtener listas distintas? | Las [rutas de incidentes](src/routes/incidents.routes.ts) aplican el filtro `visibleIncidents` del [servicio de incidentes](src/services/incident.service.ts). |

[Guía de sustentación](SUSTENTACION.md) · [Colección de Thunder Client](thunder-client/ControlLabs-inventario.json)
