# AGENTS.md — Agentes de IA del proyecto

## Proyecto

Aula Creativa es una plataforma educativa de artes plásticas para niños de 6 a 12 años y sus familias. La primera versión de su diseño y código se generó íntegramente con Google Stitch. La web forma parte de la PEC 6 y es independiente de GOLDEN, el proyecto manual.

La exportación contiene seis pantallas: catálogo, detalle del curso, sobre nosotros, contacto, Mi Aula Virtual y carrito. La guía de diseño de alta fidelidad es `aula_creativa_identity/DESIGN.md` (Aula Creativa Identity). La referencia visual principal son las pantallas definitivas de Stitch: mantienen Poppins y los colores de la exportación. Consultar el diseño de Figma enlazado en README.md para revisar la referencia visual.

## Stack y restricciones

- Solo frontend: HTML5, CSS3 (Sass opcional) y JavaScript nativo.
- Prohibido: backend, CMS, frameworks (incluido Tailwind CSS) y librerías externas.
- Archivos de código y carpetas en kebab-case, minúsculas, sin espacios ni acentos. Los documentos de trabajo mantienen sus nombres establecidos.
- Clases CSS coherentes, por ejemplo BEM; variables CSS para colores y tipografías.
- JavaScript en archivos externos cargados con `defer`; sin atributos `onclick`.
- Sin estilos en línea. Utilizar hojas de estilo propias.
- Utilizar datos ficticios; no solicitar datos reales de menores ni procesar pagos reales.

## Herramientas y roles

| Agente / rol | Responsabilidad | Reglas |
| --- | --- | --- |
| Google Stitch — Diseño y generación inicial | Generó las interfaces, el código HTML y la guía de diseño. | Conservar la exportación como referencia; revisar sus dependencias y código. |
| GitHub Copilot Chat — Desarrollo | Adapta el código en VS Code a CSS y JavaScript nativos. | Trabaja en ramas de IA y conserva el diseño. |
| ChatGPT — Documentación y revisión | Organiza los documentos y realiza correcciones puntuales. | Distinguir hallazgos de correcciones realizadas; no inventar resultados. |
| Maquetador — Rol de apoyo | Adaptar el código a HTML semántico y CSS propio. | Preservar el diseño aprobado y evitar frameworks. |
| Interacción — Rol de apoyo | Revisar o implementar las interacciones previstas. | JavaScript nativo, accesible y comprensible. |
| Revisor de accesibilidad y código — Rol de apoyo | Comprobar semántica, contraste, teclado, enlaces y validación. | Seguir SKILLS.md y reportar las comprobaciones realizadas. |

Los roles de apoyo son instrucciones para futuras intervenciones de IA, no asistentes independientes ya configurados ni tareas terminadas.

## Reglas para la IA

- Leer README.md, PLAN.md, SKILLS.md y GIT.md antes de modificar el proyecto.
- Revisar primero los archivos existentes; no regenerar toda la web si basta una corrección puntual.
- No inventar páginas, componentes ni funcionalidades ajenas al alcance definido en PLAN.md.
- Mantener Mi Aula Virtual (`index.html`) como entrada y las seis páginas existentes.
- Preservar la estructura y el estilo del diseño revisado; explicar cualquier cambio visual necesario.
- Proponer cambios pequeños y explicar los archivos modificados.
- Si Tailwind sigue presente, sustituirlo por CSS propio y eliminar su CDN y configuración.
- Revisar enlaces provisionales y dependencias externas.
- Trabajar en ramas `ia/` según GIT.md; nunca directamente sobre `main`.
- No afirmar que se han realizado pruebas si no se han ejecutado.
- Registrar prompts y cambios reales en README.md y actualizar PLAN.md tras verificar los resultados.
- El alumno revisa, comprende y aprueba el código antes de integrarlo.

## Versión simplificada

Las páginas activas usan componentes CSS compartidos y hojas de estilos por página, sin compatibilidad de Tailwind. Los contenidos se mantienen en HTML estático para que puedan editarse directamente. No regenerar adornos ni aumentar innecesariamente el código. Conservar las capturas originales de Stitch como referencia y documentar cualquier cambio visual.
