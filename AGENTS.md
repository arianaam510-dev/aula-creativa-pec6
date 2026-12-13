# AGENTS.md — Agentes de IA del proyecto

## 1. Contexto y objetivo

Aula Creativa es un prototipo web educativo de artes plásticas dirigido a niños de 6 a 12 años y sus familias. Forma parte de la PEC 6 y se ha desarrollado con apoyo de herramientas de inteligencia artificial y revisión humana.

La propuesta inicial de diseño y código se generó con Google Stitch. Después se adaptó a HTML5, CSS3 y JavaScript nativo, priorizando la coherencia visual, la organización del código y la facilidad de edición.

El proyecto incluye seis páginas: Mi Aula Virtual (`index.html`), catálogo de cursos (`cursos.html`), detalle del curso (`detalle-curso.html`), sobre nosotros (`nosotros.html`), contacto (`contacto.html`) y carrito (`carrito.html`).

Las capturas iniciales se conservan en `alta_fidelidad/` y la guía de identidad original en `identidad-visual/DESIGN.md`. El diseño de Figma está enlazado en `README.md`. La versión revisada utiliza Poppins y mantiene la identidad cromática de Aula Creativa, con los ajustes visuales aprobados durante el desarrollo.

## 2. Herramientas de IA utilizadas y responsabilidades

| Herramienta | Rol | Participación en el proyecto |
| --- | --- | --- |
| Google Stitch | Diseño y generación inicial | Generación de las seis interfaces, código HTML inicial y guía de identidad visual. |
| GitHub Copilot Chat | Análisis y asistencia al desarrollo | Análisis de archivos, dependencias y estructura del proyecto en Visual Studio Code; propuesta y adaptación inicial del frontend. |
| ChatGPT | Desarrollo, revisión y documentación | Simplificación del HTML, CSS y JavaScript; asistencia en las interacciones, correcciones visuales y funcionales, generación de recursos gráficos y elaboración de la documentación. |
| Alumna | Dirección de arte y supervisión humana | Selección y aprobación de propuestas visuales, edición de archivos, corrección de errores de validación, pruebas en navegador y publicación del proyecto. |

## 3. Roles de apoyo para futuras intervenciones

- **Diseño y maquetación:** mantener la identidad visual, la jerarquía tipográfica y la coherencia de los componentes; utilizar HTML semántico y CSS propio.
- **Interacción:** revisar las funcionalidades existentes mediante JavaScript nativo, con especial atención a su claridad y accesibilidad.
- **Calidad y accesibilidad:** comprobar la semántica HTML, los enlaces, la navegación por teclado, el contraste y la adaptación responsive siguiendo `SKILLS.md`.
- **Documentación:** registrar cambios, decisiones y comprobaciones reales en `README.md` y `PLAN.md`.

Estos roles son instrucciones para orientar futuras intervenciones de IA. No representan agentes autónomos adicionales ni pruebas ya ejecutadas.

## 4. Tecnologías y restricciones

- HTML5 semántico, CSS3 propio y JavaScript nativo.
- Proyecto estático, sin backend, CMS, frameworks ni librerías externas de ejecución.
- No reintroducir Tailwind CSS ni su CDN.
- Mantener las hojas de estilo compartidas y específicas de cada página, con variables CSS y clases descriptivas y reutilizables.
- Mantener JavaScript en archivos externos, cargados con `defer` cuando corresponda. Evitar manejadores de eventos y estilos en línea.
- Utilizar nombres de archivos nuevos claros y en minúsculas, preferentemente en kebab-case. Conservar los nombres existentes y los documentos Markdown establecidos cuando su cambio no sea necesario.
- Mantener los recursos gráficos, fuentes y vídeo en sus carpetas correspondientes. No modificar rutas sin comprobar las referencias.
- Utilizar únicamente datos ficticios en las demostraciones. No recopilar información real de menores, credenciales ni datos bancarios, ni realizar pagos reales.

## 5. Instrucciones de trabajo para la IA

1. Leer `README.md`, `PLAN.md`, `SKILLS.md` y `GIT.md` antes de intervenir.
2. Analizar los archivos existentes y definir el alcance del cambio antes de editar.
3. Mantener las seis páginas y `index.html` como entrada principal.
4. Respetar el diseño revisado y evitar regenerar toda la web cuando basta una corrección puntual.
5. Priorizar código sencillo, legible y fácil de modificar por la alumna. Mantener los contenidos editables en HTML.
6. No añadir funcionalidades, dependencias ni páginas ajenas al alcance sin autorización.
7. Revisar rutas relativas, recursos locales, navegación y comportamiento responsive cuando un cambio pueda afectar a estos elementos.
8. Trabajar en una rama `ia/` para las futuras modificaciones asistidas por IA, siguiendo `GIT.md`. Integrar en `main` únicamente los cambios revisados y aprobados.
9. Explicar qué archivos se modificaron, por qué y qué comprobaciones se realizaron. No presentar propuestas o pruebas pendientes como resultados verificados.
10. Actualizar la documentación y registrar los cambios reales mediante commits descriptivos.

## 6. Supervisión humana y calidad

La alumna conserva el control creativo y técnico del proyecto. Las propuestas generadas por IA se seleccionan, adaptan y revisan antes de incorporarlas al resultado final.

Durante el desarrollo se realizaron correcciones de estructura HTML, alineación, espaciado, recursos gráficos e interacciones. Se utilizaron los validadores HTML y CSS, Live Server y pruebas básicas de navegación mediante teclado y adaptación responsive.

La comprobación completa de contraste AA y una auditoría integral de accesibilidad no se consideran finalizadas. Las limitaciones y tareas pendientes deben mantenerse visibles en `PLAN.md`.

## 7. Estado del proyecto

La versión estable está publicada en GitHub Pages desde la rama `main`. Se conserva la rama `ia/adaptacion-frontend` como parte de la estrategia de trabajo con IA. El historial Git actual parte de la versión revisada; no se recuperó el historial anterior de las exportaciones ZIP.

- [Repositorio de GitHub](https://github.com/arianaam510-dev/aula-creativa-pec6)
- [Web publicada](https://arianaam510-dev.github.io/aula-creativa-pec6/)

Cualquier intervención posterior debe preservar el funcionamiento de la versión publicada y limitarse a cambios justificados, revisados y documentados.
