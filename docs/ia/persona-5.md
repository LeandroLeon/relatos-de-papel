# Registro de uso de IA · Persona 5

| Fecha | Prompt | Herramienta | Resultado | Líneas generadas (aprox.) | Tiempo ahorrado (aprox.) |
|---|---|---|---|---|---|
|15dic|Aplica a la página de checkout un CSS basado en la landing, con buen look and feel y buena UX; indica los cambios necesarios en el JSX|Claude|Nuevo `CheckoutPage.css` (layout 2 columnas con resumen fijo, tarjetas, inputs con foco/error, botón como la landing, estado de carrito vacío) y ajustes en `CheckoutPage.jsx`: import del CSS, título del documento, `<ul>` para los `CartItem`, bloque de totales, enlace "Seguir comprando", `notes` en el estado inicial, accesibilidad de errores y foco en el primer campo con error|320|1h|
|15dic|Revisa los errores que aparecen en el fichero CSS del checkout|Claude|Análisis con stylelint: corregido el selector `.checkout` duplicado, la media query movida al final con sintaxis de rango y el formato de comentarios; el resto son avisos de convención (BEM y `rgba`) que se mantienen por coherencia con el proyecto|20|15min|
|15dic|Genera los valores de las variables CSS usadas y no declaradas en los ficheros de `styles`|Claude|`variables.css` con colores, tipografía, espaciado, radio, sombra y transición (mismos valores que los fallback existentes) y `global.css` con estilos base (box-sizing, body, títulos, imágenes, enlaces y formularios)|75|20min|
