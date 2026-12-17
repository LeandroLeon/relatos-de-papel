# Registro de uso de IA · Persona 4

He usado la IA para generar el código de mi parte y lo he revisado paso a paso hasta entender cada pieza. Varios prompts están en inglés porque es mi lengua materna.

| Fecha | Prompt | Herramienta | Resultado | Líneas generadas (aprox.) | Tiempo ahorrado (aprox.) |
|---|---|---|---|---|---|
| 12 dic | P4-01 · Contexto del carrito: añadir libros y calcular totales (`CartContext`, `useState`, `reduce`) | Claude | Correcto | 75 | 1 h |
| 12 dic | P4-02 · Quitar libros del carrito (ver detalle abajo) | Claude | Parcial | 30 | 20 min |
| 12 dic | P4-03 · Aviso de ESLint en `CartContext` (ver detalle abajo) | Claude | Parcial | 1 | 10 min |
| 13 dic | P4-04 · Abrir y cerrar el panel, y `useLocalStorage` para no perder el carrito al recargar | Claude | Correcto | 40 | 40 min |
| 13 dic | P4-05 · Página del libro y panel del carrito (`CartPanel`, `CartItem`, `CartToggleButton`) con su CSS | Claude | Correcto | 410 | 2 h |
| 13 dic | P4-06 · Pruebas del carrito e "Ir al checkout" sin sesión | Claude | Parcial. Dos pruebas mal planteadas, y dijo que iría al login cuando la ruta protegida de P1 aún no estaba hecha | 10 | 15 min |
| 16 dic | P4-07 · Adaptar mis CSS a las variables globales de P5 | Claude | Correcto | 280 | 30 min |

## Resumen

- Correctas: 4 de 7 · Parciales: 3 de 7
- Líneas generadas con IA: unas 850
- Tiempo ahorrado: unas 5 h

## Detalle

### P4-02 · Quitar libros del carrito

```text
i dont like it because the line gets removed completely. So instead of just, if you have two books of the same type and you want to remove one, it removes both.
```

`removeFromCart` quitaba la línea entera. Mirando Amazon, decidí tener las dos opciones: añadimos `decreaseQuantity` sin cambiar `removeFromCart`, que estaba en el contrato del equipo.

### P4-03 · Aviso de ESLint en `CartContext`

```text
surely the nbest practice is a seperate file?
no i'm not going to do it, i'll do lint ignore
```

La IA propuso separar el contexto en otro fichero. Elegí un comentario `eslint-disable-next-line` para no tocar más ficheros.


