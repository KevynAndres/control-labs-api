# Demostración de ControlLabs

Desde la carpeta del proyecto, con PostgreSQL iniciado y el archivo .env configurado, ejecuta en PowerShell:

```powershell
npm ci
npm run db:generate
npm run build
$env:DEMO_PASSWORD = Read-Host 'Contraseña temporal para las cuentas de demostración'
npm run demo:users
Remove-Item Env:DEMO_PASSWORD
npm start
```

La base local debe contener las tablas de bd.sql. El comando de demostración inicializa únicamente las tres cuentas de ejemplo que aún carecen de contraseña. Si ya les asignaste una, utiliza esa clave. Configura JWT_SECRET en .env con un valor aleatorio de al menos 32 bytes.

## Recorrido con Thunder Client

Importa la colección de la carpeta thunder-client. En tu entorno de Thunder Client crea las variables baseUrl (por ejemplo http://localhost:3560/api/v1), email, password y token. Entra con una cuenta, copia data.accessToken de la respuesta y guárdalo como token. Cambia el token al cambiar de rol.

1. Usa Health para comprobar el arranque. Entra como guarda con guarda.seguridad@sena.edu.co. Perfil muestra su rol.
2. Consulta las salas, copia un id como roomId y crea un préstamo para el instructor de ejemplo. Conserva el id de la respuesta como loanId.
3. Entra como instructor con instructor.ti@sena.edu.co. Consulta sus préstamos y acepta el asignado. Una segunda aceptación devuelve 409.
4. Entra como administrador con admin.sena@sena.edu.co. Consulta usuarios, equipos e incidentes. Regresa al token del guarda y repite la consulta de usuarios para mostrar el 403.
5. Para demostrar incidentes, toma un equipmentId de la consulta de equipos. Reporta un incidente como guarda y cambia su estado como administrador.

La [matriz de permisos](MATRIZ_RBAC.md) resume el alcance de cada rol. El token identifica al usuario. El middleware comprueba su sesión y su rol. Los filtros de Prisma limitan los resultados al usuario cuando corresponde.
