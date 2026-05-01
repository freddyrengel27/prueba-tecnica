# Backend — Instrucciones de inicio

Este documento explica cómo preparar el entorno, instalar dependencias, ejecutar migraciones/seeders y arrancar el servidor para este proyecto Node + Express + Sequelize (Postgres).

**Requisitos**
- Node.js (recomendado >= 18)
- npm (incluido con Node)
- PostgreSQL en ejecución
- Git (opcional)

**Instalación**
1. Clonar el repositorio y entrar al directorio del backend:

```bash
cd ruta/al/proyecto/backend
```

2. Instalar dependencias:

```bash
npm install
```

(El proyecto usa `sequelize` y `sequelize-cli`. `sequelize-cli` está en `devDependencies` y se ejecuta vía `npx` desde los scripts.)

3. (Opcional) instalar `nodemon` para desarrollo:

```bash
npm install --save-dev nodemon
# O usarlo sin instalar: npx nodemon index.js
```


**Variables de entorno**
Crea un archivo `.env` en la raíz del proyecto con al menos las siguientes variables:

```
DB_NAME=nombre_base_de_datos
DB_USER=usuario_db
DB_PASSWORD=contraseña_db
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET_KEY=clave_secreta_para_jwt
PORT=3000
```

Ajusta los valores según tu entorno. `config/config.cjs` y `db/db.js` usan estas variables.

Si necesitas crear la base de datos desde psql (ejemplo):

```sql
-- Conéctate como superusuario postgres
CREATE USER myuser WITH PASSWORD 'mypass';
CREATE DATABASE mydb OWNER myuser;
```


**Migraciones y seeders**
El proyecto incluye migraciones y seeders gestionados por `sequelize-cli`.

- Ejecutar migraciones:

```bash
npm run db:migrate
```

- Ejecutar seeders (datos de ejemplo):

```bash
npm run db:seed:all
```

Nota: los scripts usan `npx sequelize-cli ...`, por lo que no es necesario instalar `sequelize-cli` globalmente.


**Arrancar el servidor**
- Modo producción / normal:

```bash
npm start
# ejecuta: node index.js
```

- Modo desarrollo (hot-reload con nodemon):

```bash
npx nodemon index.js
# o si añadiste script dev: npm run dev
```

El servidor por defecto escuchará en el puerto definido en `PORT` (por defecto `3000`).


**Problemas comunes**
- Error de conexión a la DB: verifica que PostgreSQL esté corriendo y que los valores en `.env` sean correctos.
- `sequelize-cli` no encontrado: los scripts usan `npx`, pero si prefieres puedes instalarlo globalmente:

```bash
npm install -g sequelize-cli
```

- Variables de entorno no cargadas: asegúrate de que `.env` esté en la raíz del proyecto y que `dotenv` esté cargando `./.env` (el proyecto ya lo hace en `index.js` y `db/db.js`).


**Comandos útiles resumen**

```bash
# instalar dependencias
npm install

# crear DB (ejemplo manual)
# psql -U postgres -c "CREATE DATABASE mydb OWNER myuser;"

# ejecutar migraciones
npm run db:migrate

# ejecutar seeders
npm run db:seed:all

# arrancar servidor
npm start

# desarrollo con nodemon
npx nodemon index.js
```

Si quieres que añada un `script` `dev` en `package.json` o ejemplos de `.env.sample`, dímelo y lo creo.
