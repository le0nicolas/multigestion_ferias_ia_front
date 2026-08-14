# Multigestión IA — Frontend

Frontend React + TypeScript + Material UI para Multigestión IA.

## Crear la base

```bash
npm create vite@latest multigestion-frontend -- --template react-ts
cd multigestion-frontend
npm install
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled react-router
```

Copiar el contenido de este ZIP sobre la raíz del proyecto generado.

## Entorno

Crear `.env` a partir de `.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

En backend:

```env
FRONTEND_URL=http://localhost:5173
```

Ejecutar:

```bash
npm run dev
```

## Flujo principal

Registro/Login → Dashboard → Ferias → Detalle → Puestos/Inscripciones/Incidentes → Analizar con IA → Aceptar/Modificar/Rechazar → Registrar resultado.

El access token se mantiene en `sessionStorage`; ante un 401 se limpia la sesión.

Ver `UX_HEURISTICAS.md` para la evidencia de UX de la entrega.
