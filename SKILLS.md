# SKILLS.md — Correcciones obligatorias del proyecto

Checklist de calidad de Aula Creativa · PEC 6. Todo código nuevo o adaptado, generado por IA o manualmente, debe cumplir estas comprobaciones antes de integrarse en la versión estable.

## Accesibilidad

- [ ] Todas las imágenes tienen `alt` descriptivo o `alt=""` si son decorativas.
- [ ] Los enlaces tienen texto significativo; los enlaces de solo icono tienen un nombre accesible (`aria-label` o equivalente; `title` como información complementaria cuando proceda).
- [ ] Las acciones utilizan `<button>` y no `<div>` con `onclick`; los botones de icono tienen nombre accesible.
- [ ] Contraste AA: texto normal ≥ 4.5:1 y texto grande ≥ 3:1.
- [ ] Navegación con teclado, foco visible y orden lógico.
- [ ] Formularios con `<label>` asociado a cada campo y mensajes comprensibles.
- [ ] El progreso, los filtros y los estados de selección no dependen únicamente del color.

## HTML semántico

- [ ] Utilizar `header`, `nav`, `main`, `section`, `article` y `footer` según corresponda.
- [ ] Un único `<h1>` por página y jerarquía de encabezados sin saltos.
- [ ] Declarar `<html lang="es">`, `<meta charset="UTF-8">` y `<meta name="viewport">`.
- [ ] Header y footer coherentes en las páginas principales.
- [ ] Al menos cuatro páginas completas y conectadas mediante enlaces reales; resolver los `href="#"` provisionales.

## CSS / Sass

- [ ] Sin estilos en línea; CSS organizado en hojas de estilo externas.
- [ ] Sustituir Tailwind CSS y su configuración si aún aparecen en la versión definitiva; sin frameworks ni librerías externas.
- [ ] Variables de color y tipografía; evitar valores repetidos innecesariamente.
- [ ] Layout con Flexbox y Grid; media queries para escritorio, tablet y móvil.
- [ ] Mantener la coherencia visual con el diseño de Aula Creativa y comprobar el responsive sin desbordamientos.

## JavaScript nativo

- [ ] JavaScript en archivos externos con `defer`, sin atributos `onclick`.
- [ ] Al menos una interacción funcional, accesible y comprobada en el navegador.
- [ ] Revisar el selector de perfil de Contacto y las demás interacciones presentes.
- [ ] Nombres claros y código sencillo; sin errores de consola.
- [ ] Carrito, inscripciones y progreso, si se implementan, son simulaciones sin pagos reales ni datos personales de menores.

## Rendimiento

- [ ] Imágenes optimizadas en formato y tamaño adecuados; `loading="lazy"` cuando corresponda.
- [ ] Revisar fuentes e iconos externos y sustituir dependencias innecesarias por recursos propios o locales permitidos.
- [ ] No incluir archivos ni dependencias innecesarias en la web publicada.

## Validación

- [ ] Validar HTML en https://validator.w3.org/ y CSS en https://jigsaw.w3.org/css-validator/ sin errores.
- [ ] Revisar la consola del navegador y comprobar que no existan errores de JavaScript.
- [ ] Probar enlaces, teclado, formularios, interacciones y responsive.
- [ ] Registrar las correcciones efectivamente realizadas en README.md.

## Hallazgos de la exportación inicial

Los seis HTML de Stitch incluyen Tailwind mediante CDN, estilos internos y enlaces provisionales. La exportación utiliza iconos y fuentes externos, y Contacto contiene un script de selección de perfil. Estos hallazgos requieren comprobar la versión definitiva. No constituyen una validación de accesibilidad ni de funcionamiento.

Antes de fusionar una rama de IA, repasar esta lista siguiendo GIT.md. La IA propone o aplica correcciones; el alumno verifica el resultado.
