# API REST: Auth + Tareas (Node.js + Express + MongoDB)

Proyecto MVC funcional con **autenticación (JWT)** y **CRUD de tareas** protegido.
Incluye un **frontend básico** en `public/` para demostrar el flujo: registrar → login → crear/listar tareas.

## Requisitos
- Node.js 18+
- MongoDB local corriendo (por defecto en `mongodb://127.0.0.1:27017`)

## Instalación y ejecución
```bash
npm install
cp .env.example .env
# (opcional) edita MONGO_URI o JWT_SECRET en .env
npm run dev
# servidor: http://localhost:5000
# frontend: http://localhost:5000/
```

## Rutas principales
- **Auth**
  - POST `/api/auth/register` → { username, email, password }
  - POST `/api/auth/login` → { email, password } → devuelve `{ token, user }`
- **Tasks** (todas protegidas con `Authorization: Bearer <token>`)
  - GET `/api/tasks`
  - POST `/api/tasks` → { title, description?, status? ('pending'|'in-progress'|'done'), priority? ('low'|'medium'|'high'), dueDate? }
  - GET `/api/tasks/:id`
  - PUT `/api/tasks/:id`
  - DELETE `/api/tasks/:id`

## Probar con Postman
1. Importa la colección `postman_collection.json`.
2. Ejecuta `Auth / Register` y luego `Auth / Login`.
3. Copia el `token` de la respuesta de login en la variable de entorno `token` o pégalo en el header `Authorization` con el formato:
   ```
   Authorization: Bearer <tu_token_jwt>
   ```
4. Usa las requests de `Tasks` para listar, crear, actualizar o borrar.

## Estructura (MVC)
```
config/db.js
controllers/ (auth.controller.js, task.controller.js)
middlewares/auth.js
models/ (User.js, Task.js)
routes/ (auth.routes.js, task.routes.js)
public/index.html
server.js
.env.example
```

## Notas para la defensa
- Explica la conexión a MongoDB en `config/db.js` y cómo el proyecto falla con un error claro si `MONGO_URI` no está.
- JWT se firma con `JWT_SECRET` y expira en 2 horas.
- Todas las rutas de `/api/tasks` usan `authRequired`.
- El frontend minimalista prueba el flujo completo sin depender de Postman.
- Muestra `GET /api/health` para verificar que el server está arriba.
```
