# Iniciar el proyecto (Frontend)

Esta guía explica los pasos para arrancar el proyecto frontend en desarrollo en Windows.

Requisitos
- Node.js 18+ y npm instalados (ver `node -v` y `npm -v`).
- Variables de entorno: el frontend consulta `VITE_API_URL` para la API.

Pasos

1. Clonar el repositorio (si aplica)

   git clone <tu-repo>
   cd frontend

2. Instalar dependencias

```bash
npm install
```

3. Crear archivo de entorno

En la raíz del proyecto crea un archivo `.env` con al menos la variable `VITE_API_URL` apuntando a tu API. Ejemplo:

```
VITE_API_URL=http://localhost:3000/
```

4. Ejecutar en modo desarrollo

```bash
npm run dev
```

Esto arranca Vite (por defecto en http://localhost:5173). Si ya hay otro servicio usando el puerto Vite propondrá otro puerto.

5. Build para producción

```bash
npm run build
```

6. Previsualizar build

```bash
npm run preview
```

Notas y solución de problemas
- Si recibes errores al iniciar, revisa que `VITE_API_URL` esté bien formada y la API esté accesible.
- Si `npm run dev` falla por dependencias nativas, intenta borrar `node_modules` y `package-lock.json` y ejecutar `npm install` otra vez.
- Scripts disponibles (ver `package.json`): `dev`, `build`, `preview`, `lint`.

Contacto
- Si necesitas que adapte la guía para un entorno específico (Docker, WSL, Windows PowerShell), dímelo y lo actualizo.
