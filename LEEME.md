# Evaluación P2 · Unidad 2 · API «Ruta Andina» (PostgreSQL + MongoDB)

Agencia de tours. **PostgreSQL** guarda lo transaccional (usuarios y reservas) y **MongoDB** guarda el catálogo de tours y
las reseñas. El diagrama está en `docs/ERD_poliglota.png`. Todo lo que no es de la evaluación **ya está hecho**:
servidor, conexiones, login con JWT, `Tour`, reservas y seed. Usted programa **solo los `TODO`**.

## 1. Preparar (5 min)

```bash
cp .env.example .env              # los valores ya coinciden con docker-compose.yml
docker compose up -d --wait       # PostgreSQL en 5440 y MongoDB en 27020 (no chocan con los de clase)
npm install                       # instala y ejecuta prisma generate
npm run db:deploy                 # aplica la migración que ya viene en prisma/migrations
npm run db:seed                   # 4 tours (MongoDB) · 3 usuarios y 4 reservas (PostgreSQL)
npm run dev                       # http://localhost:3030
git init && git add . && git commit -m "P0 · kit inicial"
```

Importe en Postman `postman/EvaluacionU2_RutaAndina.postman_collection.json` y córrala (**Run collection**). Con el kit,
la carpeta **P0** pasa y P1–P4 fallan con 501 «Pendiente». A medida que avance, cada carpeta se pone en verde.

Usuarios del seed: `ana@rutaandina.ec` / `Ana12345*` · `luis@rutaandina.ec` / `Luis12345*` · `admin@rutaandina.ec` / `Admin123*`.

## 2. Qué programar (55 min) · un commit por parte

Busque `TODO P1`, `TODO P2`… en el proyecto (en VS Code: Ctrl/Cmd + Shift + F → `TODO P`). **Al terminar cada parte,
haga su commit con el mensaje indicado.** Cada parte se califica en **su** commit: lo que aparezca recién en un commit
posterior no suma para esa parte.

| Parte | Archivos | Qué hace | Commit |
|---|---|---|---|
| **P1** (3 pts) | `src/models/review.js` | Esquema `Review`: obligatorios, único, `ObjectId` + `ref`, `min`/`max`, validación propia, `maxlength`, `enum`, índice compuesto | `P1 · modelo Review` |
| **P2** (4 pts) | `src/repositories/reviewRepository.js` (P2.1) · `src/services/reviewService.js` (P2.2) · `src/utils/handleError.js` (P2.4) | `POST /api/reviews`: crear en MongoDB validando PostgreSQL (404 · 403 · 409), `userId` del token, nombre copiado, 400 de Mongoose y 409 por índice único | `P2 · crear reseña validando PostgreSQL` |
| **P3** (3 pts) | `reviewRepository.js` (P3.1–P3.2) · `reviewService.js` (P3.3) | `GET /api/tours/:id/reviews?page&limit&sort`: filtro, orden, `skip`/`limit`, `countDocuments`, `Promise.all` | `P3 · reseñas paginadas` |
| **P4** (2 pts) | `src/repositories/tourRepository.js` (P4.1) · `src/services/bookingService.js` (P4.2) | `GET /api/users/me/bookings`: reservas (PostgreSQL) + su tour (MongoDB) con `$in` + `Map`, **sin N+1** | `P4 · mis reservas sin N+1` |

**Cómo comprobar cada parte:** P1 con `npm run check:p1` (no necesita base ni Postman); P2–P4 con la colección
(carpetas P2, P3 y P4). P3 necesita reseñas creadas, así que se pone en verde cuando P2 funciona; P4 es independiente.

Las rutas y los controladores **ya están montados**: no necesita tocarlos. Use como guía el código ya hecho:
`src/models/tour.js` (validaciones, arreglo, virtual, `pre("validate")`) y `createBooking` en
`src/services/bookingService.js` (crear en PostgreSQL validando MongoDB, el camino inverso al de P2).

## 3. Entregar (dentro del tiempo de la práctica)

```bash
git tag u2-eval
git remote add origin <su repositorio PRIVADO, con el docente invitado>
git push -u origin main --tags
```

En la tarea de Moodle pegue el enlace del repositorio. **Si GitHub falla**, suba un `.zip` del proyecto **sin**
`node_modules` (incluya la carpeta oculta `.git`, que tiene sus commits).

Luego abra el **cuestionario** (30 min): preguntas técnicas sobre el código de esta práctica.

## 4. Reglas

- Individual. Puede consultar su proyecto de clase y la guía; no puede comunicarse con otras personas.
- Un commit por parte, con el mensaje de la tabla. Un único commit con todo al final no permite verificar el avance.
- No cambie `prisma/schema.prisma`, las rutas, el seed ni la colección.
- Al terminar: `docker compose down -v` borra las bases de la evaluación.
