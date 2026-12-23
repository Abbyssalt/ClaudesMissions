# ClaudesMissions
Misiones de Claude, 99% hecho por Claude.


[Página](https://abbyssalt.github.io/ClaudesMissions/)




## Archivos

| Archivo | Qué tiene |
|---|---|
| `misiones.js` | Las misiones y los tipos. **Aquí agregas misiones.** |
| `temas.js` | Los temas de color. |
| `app.js` | La lógica de la app (no hace falta tocarlo). |
| `estilos.css` | Diseño y animaciones. |
| `index.html` | La estructura de la página. |
| `sw.js` | Hace que funcione sin internet. |

## Agregar una misión

1. Abre `misiones.js` en GitHub y toca el lápiz ✏️.
2. Al final de la lista (o en la sección de su tipo) agrega una línea:
   ```js
   m(188, "dibujo", "Dibuja una taza sin levantar el lápiz"),
   ```
   - El número tiene que ser **nuevo**: el siguiente después de `ÚLTIMO_NÚMERO`.
   - El tipo tiene que existir en `TIPOS` (arriba del archivo).
   - No olvides la coma al final.
3. Actualiza el comentario `ÚLTIMO_NÚMERO`.
4. Toca **Commit changes**. En 1 o 2 minutos aparece en la app.

⚠️ No borres ni cambies los números de misiones viejas: tu progreso se guarda por número.

## Agregar un tipo

En `misiones.js`, dentro de `TIPOS`, agrega una línea como `deporte: "Deporte",` y úsalo en tus misiones (`m(189, "deporte", "...")`).

## Agregar un tema

En `temas.js`, copia un bloque, cámbiale el nombre y los colores.
