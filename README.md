# 🍽️ Cooking with Claude — Frontend (Laboratorio 8)

Frontend en **React + Vite** que muestra la carta de un restaurante consumiendo la API REST del backend Django [`lab6_APIRestDjango`](https://github.com/jimm-96/lab6_APIRestDjango).

Tiene tres pestañas, cada una conectada a un endpoint real de la API:

| Pestaña | Endpoint | Componente |
| :--- | :--- | :--- |
| Platos | `GET /api/platos/` | `src/components/PlatosList.jsx` |
| Chefs | `GET /api/chefs/` | `src/components/ChefsList.jsx` |
| Categorías | `GET /api/categorias/` | `src/components/CategoriasList.jsx` |

## 🌐 Despliegue

| Parte | URL |
| :--- | :--- |
| Frontend (Vercel) | https://lab8-front-end.vercel.app/ |
| Backend (Render) | https://lab6-apirestdjango.onrender.com/api/ |

> El backend usa el plan gratuito de Render: si estuvo inactivo, la primera carga puede tardar 30–50 segundos.

## 🧰 Tecnologías

* React 19 con `useState` y `useEffect`
* Vite (servidor de desarrollo y build)
* Jest + React Testing Library (pruebas)
* oxlint (lint)

## 🚀 Correr en local

Requisitos: Node.js 20.19 o superior y el backend corriendo en `http://localhost:8000` (ver su README).

```bash
git clone https://github.com/jimm-96/Lab8_FrontEnd.git
cd Lab8_FrontEnd
npm install
cp .env.example .env      # en PowerShell: copy .env.example .env
npm run dev               # http://localhost:5173
```

### Variable de entorno

| Variable | Uso | En local |
| :--- | :--- | :--- |
| `VITE_API_URL` | URL base de la API, con `/` al final. | `http://localhost:8000/api/` |

El archivo `.env` no se sube a GitHub (está en `.gitignore`). La URL nunca se escribe a mano en los componentes: `src/config.js` la lee y `src/api.js` arma las llamadas con ella.

> Vite incluye `VITE_API_URL` en el momento del build. Si se cambia en Vercel, hay que volver a desplegar para que tome el nuevo valor.

## 🧪 Pruebas

```bash
npm test
```

Cada listado tiene su prueba con `fetch` simulado (no necesita el backend encendido). Se verifica que:

* muestre "Cargando..." y luego los datos que devuelve la API,
* llame al endpoint correcto,
* marque los registros no disponibles o inactivos,
* avise cuando la lista viene vacía,
* muestre un mensaje de error si la API falla.

## 📁 Estructura

```
src/
  config.js        ← lee VITE_API_URL (aislado para poder simularlo en Jest)
  api.js           ← getPlatos(), getChefs(), getCategorias()
  App.jsx          ← encabezado y navegación por pestañas
  carta.css        ← estilo de carta impresa para los listados
  components/
    PlatosList.jsx       + PlatosList.test.jsx
    ChefsList.jsx        + ChefsList.test.jsx
    CategoriasList.jsx   + CategoriasList.test.jsx
```

## 📜 Scripts

| Comando | Qué hace |
| :--- | :--- |
| `npm run dev` | Servidor de desarrollo en `http://localhost:5173` |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente el build de producción |
| `npm test` | Corre las pruebas con Jest |
| `npm run lint` | Revisa el código con oxlint |

## 👥 Equipo

| Integrante | Aporte |
| :--- | :--- |
| Maicol | Base del proyecto, pestañas, estilo visual y listado de categorías |
| Joaquín | Listado de platos y despliegue |
| Christian | Listado de chefs y configuración de pruebas |
