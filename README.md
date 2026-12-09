# RANGE

RANGE es una PWA en español para entrenar la intuición económica, financiera y cuantitativa desde la perspectiva de un analista de inversiones en Latinoamérica. Cada día propone una pregunta de macroeconomía y mundo real, una de empresas e industrias y una de estimaciones y razonamiento. Ingresa un número y pulsa **Revelar** para ver la referencia, la explicación y tu error.

En **Hoy** puedes iniciar o continuar la sesión, responder una pregunta a la vez y revisar el resumen. **Historial** conserva las respuestas en el navegador y permite filtrarlas por fecha o categoría. **Progreso** calcula el error, la evolución y las rachas a partir de esas respuestas.

El banco rota 30 ediciones de tres preguntas según la fecha local. El [orden de las ediciones](src/questions.js) usa identificadores estables y las fichas se editan en [src/questions/](src/questions/).

## Edición del banco

El ciclo actual contiene 90 preguntas, con una edición diaria durante 30 días antes de repetir.

| Categoría | Composición del ciclo de 30 |
| --- | --- |
| Macroeconomía y mundo real | 22 Latinoamérica, 5 economías globales, 3 otras referencias económicas |
| Empresas e industrias | 30 compañías latinoamericanas de nueve países |
| Estimaciones y razonamiento | 12 magnitudes reales, 10 ejercicios Fermi de negocios, 8 ejercicios físicos y matemáticos |

Prioriza Brasil, Chile, Argentina, Perú, Colombia y México. Alterna países, compañías, sectores y métricas dentro de cada edición y entre días consecutivos. En macro, prioriza anclas reutilizables de actividad, cuentas fiscales, mercado laboral, política monetaria y sector externo, junto a comparaciones de crédito, infraestructura y energía. En empresas, alterna magnitudes financieras con rentabilidad, solvencia, escala operativa, economía unitaria, participación, sensibilidad y valorización. Selecciona compañías destacadas por su escala en el mercado local, por su presencia en un índice bursátil público o por su relevancia sectorial. Usa divulgaciones públicas y especifica el período y el alcance de cada métrica.

Cada ficha lleva un ID, categoría, subcategoría, grupo editorial, enunciado, período, unidad, dificultad, referencia numérica, tipo de respuesta, explicación, relevancia, referencia mental y metodología. Añade país, compañía e industria según el alcance de la pregunta. Conserva el ID de una pregunta si corriges texto que no altera su significado. Para una nueva serie, un período nuevo o una referencia revisada, asigna otro ID.

- **Dato observado.** Usa una publicación primaria y enlaza la tabla, serie, reporte o página exacta. Identifica el corte y el universo del dato.
- **Cálculo.** Muestra la fórmula, las bases y los supuestos. Enlaza el origen de los insumos reales. Si los insumos son hipotéticos, inclúyelos en el enunciado y declara el escenario.
- **Estimación.** Declara el escenario central y las condiciones. Incluye un rango reproducible al variar los supuestos principales. Presenta los valores como estimaciones y aplica el error al punto central.

El universo de Empresas e industrias incluye compañías vinculadas a Argentina, Brasil, Chile, Colombia, Ecuador, México, Panamá, Perú y Uruguay. En Macroeconomía también se incorporan referencias de Costa Rica, Guatemala y República Dominicana. Los reportes y las series utilizados son públicos.

## Abrir en tu Mac

Abre esta carpeta en VS Code. En **Terminal → Nuevo terminal**, ejecuta:

```bash
npm ci
npm run dev
```

Abre la dirección que aparezca en la terminal, normalmente `http://localhost:5173`. Para detener el servidor, pulsa **Control + C**.

## Probar la PWA

Ejecuta `npm run build` y luego `npm run preview`. Abre la dirección de la vista previa y espera a que termine la primera carga antes de probar sin conexión. El navegador puede ofrecer instalar la aplicación desde su menú.

## Publicar

En el repositorio de GitHub, abre **Settings → Pages** y elige **GitHub Actions** como origen. El workflow publica `dist/` al subir cambios a `main` y también se puede ejecutar manualmente desde **Actions**. GitHub Pages está disponible en el plan gratuito para repositorios públicos.

El sitio previsto es [raimundoloeser.github.io/range](https://raimundoloeser.github.io/range/).
