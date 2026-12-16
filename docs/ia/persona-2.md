# Registro de uso de IA · Persona 2

| Fecha | Prompt | Herramienta | Resultado | Líneas generadas (aprox.) | Tiempo ahorrado (aprox.) |
|---|---|---|---|---|---|
| 13 dic | P2-01 · Generar `src/data/users.js` (ver detalle abajo) | ChatGPT | Correcto | 30 | 10 min |
| 16 dic | P2-02 · Estilos de login y perfil a partir de la landing y el footer (ver detalle abajo) | Claude (Claude Code) | Correcto | 500 (420 CSS + 80 JSX) | 1 h 30 min |

## Detalle de los prompts

### P2-01 · Datos de usuarios (`src/data/users.js`)

**Prompt:**

```text
Estoy desarrollando una SPA en React (JavaScript, sin TypeScript) para "Relatos de Papel", una librería online. No hay back-end: los datos son ficheros JS con datos simulados.

Genera el fichero src/data/users.js con este formato exacto:

// Responsable: P2
export const users = [ ... ]

Cada usuario tiene esta forma (respeta los nombres de los campos):
{ id: 'u001', name, email, password, address, avatar, memberSince }

Requisitos:
- 3 usuarios con ids 'u001', 'u002' y 'u003'.
- El primero es el usuario de prueba: email exactamente 'lector@relatos.com' y password '1234'. Los otros dos, emails @relatos.com y contraseñas sencillas.
- Nombres y direcciones ficticios de España (calle, número, código postal y ciudad).
- avatar: URL de https://ui-avatars.com/api/ con el nombre del usuario, fondo 8b4a2b y texto blanco. Ejemplo: https://ui-avatars.com/api/?name=Lucia+Martin&background=8b4a2b&color=fff
- memberSince: fecha 'AAAA-MM-DD' entre 2021 y 2025.
- Devuelve solo el código del fichero, sin explicaciones.
```

**Resultado:** correcto a la primera. Cumple todos los requisitos:

- 3 usuarios (`u001` a `u003`) con los campos exactos del modelo.
- El usuario de prueba `lector@relatos.com` / `1234`.
- Emails `@relatos.com` sin repetir.
- Avatares de ui-avatars con los colores pedidos.
- Fechas `memberSince` entre 2021 y 2025.

También se probó en la app: login con dos usuarios distintos y perfil con el avatar cargado.

**Captura:** pendiente.

### P2-02 · Estilos de login y perfil (CSS Modules)

**Prompt** (en Claude Code, con acceso al repositorio y con login y perfil ya funcionando con CSS mínimo):

```text
Creame los css de la aplicación de las vistas de login y de perfil. Fíjate en el css que hay en el landing y en el footer.
```

**Qué hizo la IA:**

- Leyó como referencia `LandingPage.module.css` y `Footer.module.css` (P1), `variables.css` y `global.css` (P5), y los campos y botones de `CheckoutPage.css` (P5).
- Sustituyó los 6 `.css` mínimos de P2 por CSS Modules (`*.module.css`), como pide el acuerdo del grupo, y adaptó el JSX para usar `styles.clase`.
- Elementos que se reutilizan del estilo común:
  - Botón principal en forma de píldora con degradado, sombra y flecha «→», como en la landing.
  - Botón secundario de contorno, como en la landing.
  - Tarjetas con el borde superior de 3 px en el color de la marca, como el footer.
  - Títulos en `--font-heading`.
  - Campos de formulario iguales que los del checkout.
- Añadió detalles propios:
  - Campos marcados en rojo y aviso con «⚠» cuando el login falla (`aria-invalid`).
  - Etiqueta de estado del pedido con un color por estado (`data-status`).
  - Los pedidos se elevan al pasar el ratón por encima.
  - Diseño adaptado a móvil en la tarjeta de perfil.

**Resultado:** correcto. Lint y build sin errores, y revisado en el navegador:

- Login normal y con error.
- Perfil con pedidos en los estados «Procesando», «Enviado» y «Entregado».
- Vista de móvil (375 px).

**Captura:** pendiente.
