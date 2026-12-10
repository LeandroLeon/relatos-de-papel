# Relatos de Papel

SPA en React (Vite + React Router) de la librería online Relatos de Papel. Actividad 1 de Desarrollo Web Full Stack.

## Arranque en local

```bash
npm install
npm run dev
```

## Rutas

| Ruta | Vista | Protegida | Dueño |
|---|---|---|---|
| `/` | Landing | No | P1 |
| `/login` | Inicio de sesión | No | P2 |
| `/libros` | Página principal (catálogo) | No | P3 |
| `/libros/:id` | Vista de libro | No | P4 |
| `/checkout` | Checkout | Sí | P5 |
| `/perfil` | Perfil | Sí | P2 |
| `*` | 404 | No | P1 |
