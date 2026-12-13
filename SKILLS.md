# SKILLS.md — Correcciones obligatorias del proyecto

Aula Creativa · PEC 6

Lista de control para revisar el código generado con IA y las modificaciones manuales. Las casillas marcadas corresponden a comprobaciones realizadas durante el desarrollo o a pruebas confirmadas por la autora. Las pendientes requieren una revisión adicional; no representan una certificación de accesibilidad.

## Accesibilidad

- [x] Revisar los textos alternativos de las imágenes y distinguir las imágenes decorativas.
- [x] Revisar el texto de los enlaces y los nombres accesibles de los controles.
- [x] Utilizar botones para las acciones y enlaces para la navegación.
- [x] Realizar una prueba básica de navegación por teclado y foco visible en Live Server.
- [x] Revisar las etiquetas del formulario y sus mensajes de validación.
- [x] Comprobar el contraste de los colores principales y reservar el rosa brillante para usos adecuados.
- [ ] Auditar todas las combinaciones de texto y fondo según WCAG AA: mínimo 4,5:1 para texto normal y 3:1 para texto grande.
- [ ] Completar la revisión de accesibilidad de todos los estados interactivos y comprobar que el color no sea el único indicador.

## HTML semántico

- [x] Utilizar `header`, `nav`, `main`, `section`, `article` y `footer` según su función.
- [x] Revisar la jerarquía de encabezados, con un `h1` principal por página.
- [x] Declarar el idioma español, la codificación UTF-8 y la etiqueta viewport.
- [x] Mantener una cabecera y un pie de página coherentes.
- [x] Disponer de seis páginas conectadas mediante enlaces funcionales.
- [x] Corregir las advertencias de semántica y las etiquetas de apertura y cierre detectadas durante la validación.

## CSS

- [x] Organizar los estilos en hojas externas y separar los estilos comunes de los específicos de cada página.
- [x] Eliminar la dependencia de Tailwind y no utilizar frameworks ni librerías externas.
- [x] Emplear variables CSS para los colores y las tipografías.
- [x] Utilizar Flexbox, Grid y media queries para adaptar la interfaz.
- [x] Revisar la alineación, los espaciados y los desbordamientos en diferentes tamaños de pantalla.
- [x] Corregir las escalas de las animaciones y conservar la identidad visual del proyecto.

## JavaScript nativo

- [x] Organizar las interacciones en archivos JavaScript externos, sin manejadores inline.
- [x] Comprobar las interacciones principales: menú, filtros, carrito, vídeo, formulario y actividades.
- [x] Simplificar el código y utilizar nombres comprensibles.
- [x] Revisar la sintaxis y los errores de consola durante las pruebas asistidas por IA.
- [x] Mantener las compras, inscripciones y perfiles familiares como simulaciones, sin pagos reales ni recogida de datos personales.

## Recursos y rendimiento

- [x] Optimizar las nuevas imágenes en WebP y utilizar nombres descriptivos.
- [x] Utilizar recursos locales para las tipografías, los iconos y las imágenes de la interfaz.
- [x] Revisar las rutas y organizar las referencias visuales en carpetas diferenciadas.
- [ ] Realizar una auditoría exhaustiva de rendimiento y carga diferida de imágenes, si procede.

## Validación y revisión final

- [x] Validar los seis archivos HTML en [W3C HTML Validator](https://validator.w3.org/nu/), según la comprobación de la autora.
- [x] Revisar las hojas CSS en el [validador CSS del W3C](https://jigsaw.w3.org/css-validator/). Se observaron advertencias sobre la comprobación estática de variables CSS.
- [x] Probar el funcionamiento de los apartados con Live Server.
- [x] Comprobar la visualización responsive y realizar una prueba básica de teclado.
- [x] Registrar las correcciones y las limitaciones en README.md y PLAN.md.
- [x] Comprobar la publicación en GitHub Pages.
- [ ] Completar la auditoría integral de contraste y accesibilidad.

## Criterio de aceptación

Antes de integrar nuevos cambios, revisar los apartados afectados, probar el resultado y actualizar PLAN.md. La IA propone o aplica correcciones; la autora supervisa y decide qué cambios aceptar. Las pruebas parciales no sustituyen una auditoría completa WCAG AA.
