# Registro de uso de IA · Persona 3

| Fecha | Prompt | Herramienta | Resultado | Líneas generadas (aprox.) | Tiempo ahorrado (aprox.) |
|---|---|---|---|---|---|
| 14 dic | P3-01 · Esquema de las tareas de la Persona 3 (ver detalle abajo) | Claude Code (Claude Opus 5.5) | Correcto | 0 | 20 min |
| 14 dic | P3-02 · Generar `src/data/books.js` (ver detalle abajo) | Claude Code (Claude Opus 5.5) | Correcto | 755 | 3 h |
| 14 dic | P3-03 · CSS Modules del catálogo (ver detalle abajo) | Claude Code (Claude Opus 5.5) | Correcto | 257 | 1 h |
| 14 dic | P3-04 · Revisar el código frente al reparto (ver detalle abajo) | Claude Code (Claude Opus 5.5) | Correcto | 0 | 20 min |

## Detalle de los prompts

### P3-01 · Esquema de tareas

**Prompt** (con el PDF del reparto adjunto):

```text
esta es mi tarea, mi nombre es Javier Ruiz y quiero que me hagas un esquema de lo que tengo que abordar
```

**Resultado:** correcto. Orden de trabajo, límites de la parte y lista de comprobación. También detectó que la rama de trabajo salía de `feature/p1-base` en lugar de `main`.

**Captura:** pendiente.

### P3-02 · Catálogo de libros (`src/data/books.js`)

**Prompt** (el modelo de datos está en el PDF adjunto):

```text
quiero que me generes un mock de los libros que comentan en el pdf
```

**Resultado:** correcto.

- 50 libros (`b001` a `b050`) con los campos exactos del modelo.
- ISBN, editorial, páginas y portada obtenidos de Open Library. Sinopsis, género, año, precio y stock generados por la IA.
- Se comprobó que las 50 portadas cargan y que no hay ids ni ISBN repetidos.
- Durante la generación se descartaron ediciones que no servían: una portada de otro libro en *Bodas de sangre*, *Drácula* en cómic y *Fahrenheit 451* en catalán.

**Captura:** pendiente.

### P3-03 · Estilos del catálogo

**Prompt:**

```text
quiero que en funcion de los estilos del proyecto, añadas el css necesario para la parte de libros
```

**Resultado:** correcto. Seis CSS Modules: `HomePage`, `SearchBar`, `BookList`, `BookCard`, `Loader` y `EmptyState`.

- Usa las variables acordadas, con los mismos valores de reserva que la landing y el carrito.
- Se probó en Chrome, en escritorio y en móvil: carga, listado, búsqueda sin resultados y clic en un libro.

**Captura:** pendiente.

### P3-04 · Revisión de lo pendiente

**Prompt:**

```text
quiero que analices el documento y mi código y analices si queda algo pendiente por mi parte
```

**Resultado:** correcto. Confirmó que se cumplen los requisitos de código y propuso reducir el retardo simulado de `booksService.js`, que pasó de 2 segundos a 1.

**Captura:** pendiente.
