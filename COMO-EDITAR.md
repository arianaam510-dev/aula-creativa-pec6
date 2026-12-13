# Cómo editar Aula Creativa

Abre la carpeta en VS Code y ejecuta `index.html` con Live Server. Todos los textos, tarjetas y enlaces se encuentran directamente en sus HTML. No necesitas usar Copilot.

| Quiero cambiar… | Archivo | Buscar con Cmd + F |
| --- | --- | --- |
| Título del aula | index.html | ¡Hola, Lucas! |
| Cursos del catálogo | cursos.html | tarjeta-curso |
| Materiales y lecciones | detalle-curso.html | Materiales / Temario |
| Campos del formulario | contacto.html | contact-form |
| Cursos y precios del carrito | carrito.html | data-cart-price |
| Colores y tipografía | css/styles.css | :root |
| Todos los botones | css/styles.css | .boton |
| Tarjetas comunes | css/styles.css | .tarjeta |
| Colores de la portada | css/aula.css | .bienvenida |
| Buscador | css/cursos.css | .buscador |
| Resumen del pedido | css/carrito.css | .resumen |
| Formulario | css/contacto.css | .formulario |
| Lecciones | css/detalle-curso.css | .lecciones |
| Clase de muestra | detalle-curso.html | clase-muestra |
| Vídeo de muestra | video/clase-muestra.mp4 | Sustituir por otro MP4 si es necesario |
| Texto final de contacto | contacto.html | Estamos aquí para ayudarte |
| Descuento de prueba | js/carrito.js | AULA10 |
| Historia | css/nosotros.css | .historia |
| Totales del carrito | js/carrito.js | actualizarCarrito |
| Contador del formulario | js/contacto.js | contador |

## Ejemplo: cambiar el texto de un botón

En `carrito.html`, busca `Continuar al pago` y modifica solo ese texto. La ventana de confirmación está en el bloque `<dialog id="dialogo-pedido">` del mismo archivo. Sus estilos están en `css/carrito.css` y su interacción en `js/carrito.js`.

## Ejemplo: cambiar los colores

En `css/styles.css`, busca `:root` y cambia `--azul`, `--rosa` o `--morado`. Para cambiar los botones rosas, busca `.boton.rosa`. Los estados hover se definen en sus propias reglas.

## Ejemplo: editar una tarjeta

En `cursos.html`, cada `<article class="tarjeta tarjeta-curso">` contiene una imagen, etiquetas, el título, descripción, docente y botón. Los atributos `data-` permiten filtrar por edad, categoría, valoración y número de lecciones: si modificas esos datos, actualiza también sus valores visibles.

La web utiliza CSS común y una hoja por página. No existe ya una hoja gigante de compatibilidad con Stitch. Guarda con Cmd + S y actualiza el navegador. Si cambias un estilo compartido, puede afectar a varias páginas.

Conserva el ZIP anterior y el repositorio Git para comparar y registrar el proceso. Esta versión no es idéntica en todos sus detalles decorativos a la original.

## Carrito entre páginas

`js/main.js` conserva los títulos de los cursos de demostración en localStorage y actualiza el contador común. `js/carrito.js` calcula los importes y gestiona la inscripción. El cupón no se conserva al recargar. Usa Live Server para probar la navegación y el almacenamiento bajo un mismo origen.

## Actividades y zona familiar

El contenido del reto, informe y acceso de ejemplo está en `index.html`, al final de `main`. Sus interacciones están en `js/aula.js` y su diseño en `css/aula.css`. Las ventanas reutilizan la clase `.dialogo` de `css/styles.css`. Las fichas rápidas del catálogo leen el texto de las tarjetas de `cursos.html` mediante `js/cursos.js`.

## Cambiar las imágenes y el logotipo

Las nuevas imágenes están en `img/`, con nombres descriptivos. Para sustituir una imagen, conserva su nombre y formato, o cambia el `src` y el `alt` en el HTML correspondiente. El ancho del logo se modifica en `.marca img` de `css/styles.css`. Las dos miniaturas del carrito se definen en `.miniatura` y `.miniatura.turquesa` de `css/carrito.css`.
