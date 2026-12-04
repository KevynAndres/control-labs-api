# Matriz de permisos de ControlLabs API

**Rama:** `feat/permisos-inventario` · **Alcance:** 29 operaciones de la API bajo `/api/v1`.

En Thunder Client, agrega cada ruta a `http://localhost:3560/api/v1`. Reemplaza `:id` por el identificador real. **Sí** indica que el rol puede ejecutar la operación con datos válidos. **No** indica acceso denegado. Cuando el permiso depende del registro, la celda indica cuáles puede usar ese rol. La última columna muestra el código HTTP esperado en caso de éxito.

## Acceso y perfil

| Operación | Método y ruta | Sin sesión | ADMIN | GUARDA | INSTRUCTOR | Éxito |
|---|---|---|---|---|---|---|
| Verificar el servidor | `GET /health` | Sí | Sí | Sí | Sí | 200 |
| Iniciar sesión con correo y contraseña válidos | `POST /auth/login` | Sí | Sí | Sí | Sí | 200 |
| Consultar el perfil | `GET /auth/me` | No | Su perfil | Su perfil | Su perfil | 200 |

## Préstamos

| Operación | Método y ruta | Sin sesión | ADMIN | GUARDA | INSTRUCTOR | Éxito |
|---|---|---|---|---|---|---|
| Crear | `POST /loans` | No | No | Sí | No | 201 |
| Buscar | `GET /loans/search` | No | Todos | Los que creó | Los que le asignaron | 200 |
| Consultar detalle | `GET /loans/:id` | No | Todos | Los que creó | Los que le asignaron | 200 |
| Aceptar inventario | `PUT /loans/:id/accept` | No | No | No | Asignado y pendiente | 200 |
| Eliminar | `DELETE /loans/:id` | No | Solo pendientes | No | No | 204 |

## Usuarios

| Operación | Método y ruta | Sin sesión | ADMIN | GUARDA | INSTRUCTOR | Éxito |
|---|---|---|---|---|---|---|
| Crear | `POST /users` | No | Sí | No | No | 201 |
| Buscar | `GET /users/search` | No | Sí | No | No | 200 |
| Consultar detalle | `GET /users/:id` | No | Sí | No | No | 200 |
| Editar | `PATCH /users/:id` | No | Sí | No | No | 200 |
| Inactivar | `PUT /users/:id/inactivate` | No | Sí | No | No | 200 |
| Eliminar | `DELETE /users/:id` | No | Sí | No | No | 204 |

## Salas

| Operación | Método y ruta | Sin sesión | ADMIN | GUARDA | INSTRUCTOR | Éxito |
|---|---|---|---|---|---|---|
| Crear | `POST /labs` | No | Sí | No | No | 201 |
| Buscar | `GET /labs/search` | No | Sí | Sí | Sí | 200 |
| Consultar detalle | `GET /labs/:id` | No | Sí | Sí | Sí | 200 |
| Editar | `PATCH /labs/:id` | No | Sí | No | No | 200 |
| Eliminar | `DELETE /labs/:id` | No | Sí | No | No | 204 |

## Equipos

| Operación | Método y ruta | Sin sesión | ADMIN | GUARDA | INSTRUCTOR | Éxito |
|---|---|---|---|---|---|---|
| Crear | `POST /equipments` | No | Sí | No | No | 201 |
| Buscar | `GET /equipments/search` | No | Sí | Sí | Sí | 200 |
| Consultar detalle | `GET /equipments/:id` | No | Sí | Sí | Sí | 200 |
| Editar | `PATCH /equipments/:id` | No | Sí | No | No | 200 |
| Eliminar | `DELETE /equipments/:id` | No | Sí | No | No | 204 |

## Incidentes

| Operación | Método y ruta | Sin sesión | ADMIN | GUARDA | INSTRUCTOR | Éxito |
|---|---|---|---|---|---|---|
| Crear | `POST /incidents` | No | Sí | Sí | Sí | 201 |
| Buscar | `GET /incidents/search` | No | Todos | Los que reportó | Los que reportó | 200 |
| Consultar detalle | `GET /incidents/:id` | No | Todos | Los que reportó | Los que reportó | 200 |
| Actualizar estado | `PATCH /incidents/:id` | No | Sí | No | No | 200 |
| Eliminar | `DELETE /incidents/:id` | No | Sí | No | No | 204 |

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
| ¿Por qué dos roles pueden consultar incidentes y obtener listas distintas? | Las [rutas de incidentes](src/routes/incidents.routes.ts) aplican el filtro `visibleIncidents` del [servicio de catálogo](src/services/catalog.service.ts). |

[Guía de sustentación](SUSTENTACION.md) · [Colección de Thunder Client](thunder-client/ControlLabs-inventario.json)
