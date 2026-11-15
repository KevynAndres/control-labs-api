# control-labs-api

Proyecto de clase actualizado a partir de [jfajardobsena/controllabs77](https://github.com/jfajardobsena/controllabs77), versión `6653b1d41b3facabb0b571a633031ef786446d5b` del 13 de noviembre de 2026. El código y los materiales de esa versión conservan su autoría original.

## Ejecución

1. Ejecutar `npm ci`.
2. Copiar `.env.example` a `.env` y completar los datos de una base PostgreSQL propia.
3. Ejecutar `bd.sql` en una base vacía.
4. Ejecutar `npm run db:generate` y `npm run build`.
5. Iniciar con `npm start` o usar `npm run dev` durante el desarrollo.

Comprobación HTTP: `GET http://localhost:5000/api/v1/health`.

No subir `.env` ni `node_modules`. El script `npm test` del proyecto original todavía no contiene pruebas.
