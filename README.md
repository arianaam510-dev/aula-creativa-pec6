# Aula Creativa — PEC 6 · Proyecto con IA

**Autora:** Ariana Ayala · CEI · Diseño Web

## 1. Descripción del proyecto

Aula Creativa es un prototipo web de aprendizaje de artes plásticas dirigido a niños de 6 a 12 años y sus familias. Permite explorar cursos, consultar sus contenidos, realizar actividades de ejemplo y simular la inscripción en talleres.

El diseño y el código inicial se generaron íntegramente con Google Stitch. Posteriormente, adapté el proyecto con ayuda de GitHub Copilot y ChatGPT, revisando su funcionamiento, accesibilidad, organización y dirección de arte. Esta PEC es una pieza independiente de portafolio, centrada en el desarrollo web asistido por inteligencia artificial.

## 2. Tecnologías y arquitectura

- HTML5 semántico.
- CSS3: variables, Flexbox, Grid y media queries.
- JavaScript nativo: eventos, DOM, diálogos y almacenamiento local.
- Imágenes, fuentes y vídeo locales.
- Visual Studio Code, Live Server y Git.

El proyecto es exclusivamente frontend. No utiliza Tailwind CSS, frameworks, librerías externas, CMS ni backend. Las inscripciones, pagos y perfiles son simulaciones.

```mermaid
flowchart LR
    A[Google Stitch] --> B[Diseño y HTML inicial]
    B --> C[GitHub Copilot: adaptación]
    C --> D[ChatGPT: revisión y simplificación]
    D --> E[Revisión personal y validación]
    E --> F[GitHub Pages]
```

## 3. Páginas

| Archivo | Función |
| --- | --- |
| `index.html` | Mi Aula Virtual: progreso, talleres, reto y medallas. |
| `cursos.html` | Catálogo, búsqueda, filtros y orientación. |
| `detalle-curso.html` | Ficha del Laboratorio de Monstruos, materiales, temario y vídeo de muestra. |
| `nosotros.html` | Presentación del proyecto y equipo docente. |
| `contacto.html` | Formulario, selección de perfil y preguntas frecuentes. |
| `carrito.html` | Cursos seleccionados, descuento y confirmación de inscripción. |

## 4. Herramientas de IA utilizadas

| Herramienta | Aplicación |
| --- | --- |
| Google Stitch | Generación del diseño, las seis pantallas, el HTML inicial y la guía de identidad visual. |
| GitHub Copilot Chat | Análisis de archivos, organización del proyecto, adaptación de estilos y scripts y preparación de una rama de IA. |
| ChatGPT | Revisión y simplificación del código, corrección de errores, desarrollo de interacciones, pruebas y documentación. |
| Generación de imágenes de ChatGPT | Nuevo logotipo y cinco imágenes de estilo fotográfico, posteriormente optimizadas en WebP e integradas en la web. |

## 5. Prompts e instrucciones principales

Las siguientes instrucciones sintetizan los prompts utilizados durante el desarrollo. No se reproducen como citas literales los prompts originales de Stitch, ya que no se han recuperado.

1. Analizar el proyecto y leer `AGENTS.md`, `SKILLS.md`, `PLAN.md`, `GIT.md`, `README.md` y `DESIGN.md` antes de modificar el código.
2. Conservar las seis páginas y la identidad visual de Stitch, sustituir Tailwind por CSS nativo, utilizar JavaScript nativo y conectar la navegación.
3. Priorizar los requisitos de la PEC 6, sin backend, frameworks ni servicios de pago reales.
4. Simplificar los HTML y CSS, utilizar clases comprensibles y componentes reutilizables para facilitar la edición manual.
5. Revisar la alineación, los espaciados, el responsive y las interacciones de todas las páginas.
6. Sustituir el logotipo y las imágenes principales por recursos de aspecto más natural, manteniendo la identidad de Aula Creativa.

## 6. Desarrollo, errores y correcciones

### Código generado y adaptado con IA

La exportación de Stitch incluía Tailwind desde CDN, estilos internos, numerosas clases utilitarias, enlaces provisionales y recursos remotos. Copilot inició la adaptación a HTML, CSS y JavaScript nativo, aunque el proceso se interrumpió repetidamente por solicitudes de autorización. Después, con ChatGPT, se reorganizó y simplificó el proyecto.

| Problema detectado | Solución aplicada con apoyo de IA |
| --- | --- |
| Código HTML y CSS demasiado extenso y difícil de modificar. | Componentes reutilizables, clases descriptivas y hojas CSS organizadas por página. |
| Botones y tarjetas que aumentaban excesivamente de tamaño. | Corrección de escalas incorrectas, como `105` en lugar de `1.05`. |
| Iconos convertidos en texto y recursos ausentes al abrir una actualización incompleta. | Integración de fuentes, iconos e imágenes en el proyecto completo. |
| Botón del cupón cortado y elementos desalineados. | Ajuste de anchos, márgenes y distribución responsive. |
| Carrito sin persistencia y contador desactualizado. | Incorporación de `localStorage` y sincronización de la selección. |
| Botones con avisos sin contenido útil. | Diálogos HTML5 para la inscripción, actividades, fichas de cursos e informe familiar. |
| Imágenes artificiales y logotipo genérico. | Nueva dirección de arte, con imágenes generadas de estilo fotográfico y un logotipo propio. |

El resultado mantiene las seis páginas y la identidad cromática general, pero no reproduce exactamente cada adorno de la exportación inicial. Se priorizó la claridad del código y la posibilidad de modificarlo.

### Correcciones y revisión personal

- Organicé las carpetas del proyecto, renombré los archivos HTML exportados y preparé los documentos de trabajo en VS Code.
- Revisé la web en el navegador y detecté problemas de escala, alineación, espaciado, botones, textos y recursos visuales.
- Solicité y evalué las correcciones generadas con IA. Aprobé el nuevo logotipo y las imágenes y revisé su integración.
- Corregí personalmente `index.html` tras la validación del W3C: sustituí los cuatro elementos `article` de las métricas por elementos `div`, ajusté sus etiquetas de cierre y añadí un texto inicial al encabezado vacío de la lección, conservando su identificador.
- Guardé el archivo y repetí la validación hasta solucionar los avisos detectados. Revisé también los otros cinco HTML y los archivos CSS.
- Comprobé los apartados de la web con Live Server y realicé una prueba básica de navegación mediante teclado.

## 7. Funcionalidades y límites del prototipo

- Navegación responsive, búsqueda, filtros, ordenación y cuestionario del catálogo.
- Cursos activos, progreso de ejemplo, reto semanal con tres pasos e informe familiar de demostración.
- Vídeo local ilustrado de 24 segundos y ventanas de actividades.
- Formulario con selección de perfil, contador de caracteres, validación y preguntas frecuentes desplegables.
- Carrito con altas, bajas, prevención de duplicados, total y contador; cupón de prueba `AULA10` (10 %) e inscripción simulada.

No se procesan cobros ni se envían datos personales. El carrito conserva la selección de ejemplo mediante almacenamiento local cuando el navegador lo permite. El código familiar de prueba (`1234`) no constituye autenticación real. Los perfiles, métricas y testimonios son ficticios. Las imágenes nuevas son sintéticas y no representan a alumnado ni docentes reales. El vídeo de muestra es ilustrado y no tiene audio.

## 8. Validación y pruebas

### Pruebas asistidas por IA

Durante el desarrollo se realizaron pruebas de renderizado de las seis páginas en Chromium, en distintos tamaños entre 320 y 1792 px. Se revisaron rutas, imágenes, desbordamientos, sintaxis de CSS y JavaScript, menú, catálogo, carrito, vídeo, formulario, reto e informe familiar. No se detectaron errores de JavaScript en las pruebas reportadas. Parte de las comprobaciones del almacenamiento se realizó mediante simulación por las restricciones del entorno de pruebas.

### Revisión personal y validadores oficiales

| Comprobación | Resultado comunicado por la autora |
| --- | --- |
| Live Server (Firefox) | Web abierta en `http://127.0.0.1:5500`; apartados comprobados y funcionales. |
| HTML5 — Nu Html Checker (W3C) | Seis archivos revisados. Se corrigieron los avisos y errores detectados durante la edición de `index.html`. |
| CSS — W3C CSS Validator | Hojas CSS revisadas. Se observaron avisos informativos sobre variables CSS, que se conservaron. |
| Navegación por teclado | Prueba básica realizada. |
| Contraste AA | Revisión parcial de la paleta. Pendiente comprobar todas las combinaciones reales de texto y fondo. |

No se declara una conformidad completa con WCAG AA. Las validaciones y las pruebas funcionales descritas corresponden al proyecto local revisado. La publicación en GitHub Pages se ha completado correctamente y se ha comprobado la carga de la página de inicio en la URL pública. Queda pendiente la auditoría exhaustiva de contraste y conviene repetir las pruebas afectadas si se modifica el código.

Validadores utilizados: [HTML](https://validator.w3.org/nu/) y [CSS](https://jigsaw.w3.org/css-validator/).

## 9. Evaluación crítica del desarrollo asistido por IA

| Aspecto | Desarrollo manual | Desarrollo asistido por IA en Aula Creativa |
| --- | --- | --- |
| Tiempo inicial | Construcción progresiva de la estructura y los estilos. | Generación rápida de una primera propuesta visual y de seis pantallas. |
| Control del código | Mayor control directo de las clases, componentes y dependencias. | Necesidad de analizar y simplificar el código generado antes de editarlo. |
| Correcciones | Modificación directa de la estructura y los estilos. | Revisión de resultados, instrucciones específicas a la IA y validación posterior. |
| Dirección de arte | Selección y ajuste directo de los recursos visuales. | Exploración de alternativas generadas con IA y selección según el criterio de diseño. |
| Calidad técnica | Requiere pruebas y validaciones. | También requiere pruebas y validaciones; la generación automática no las sustituye. |

Esta comparación se refiere a las metodologías de trabajo, no a una comparación visual entre webs de distintas temáticas.

### Reflexión personal

El uso de inteligencia artificial me permitió obtener una primera propuesta visual de Aula Creativa mucho más rápidamente que al desarrollar una web desde cero. Sin embargo, cuando exporté el código de Stitch, descubrí que no estaba preparado para los requisitos técnicos de la asignatura. Tenía demasiadas clases y dependencias, y me resultaba difícil localizar los elementos que quería modificar.

Con GitHub Copilot intenté adaptar todo el proyecto desde Visual Studio Code, pero las solicitudes de autorización y la cantidad de tareas hicieron que el proceso fuera más lento de lo esperado. Decidí continuar con ChatGPT, priorizando la simplificación del código y revisando los resultados en el navegador. Durante esas pruebas encontré problemas concretos de alineación, animaciones, iconos, formularios y botones que no se resolvieron correctamente en la primera generación.

Uno de los mayores retos fue entender dónde se encontraba cada elemento dentro del código generado para poder modificarlo con autonomía. En Aula Creativa, la IA fue especialmente útil para generar una base visual, explorar una nueva dirección de arte y resolver problemas técnicos, pero necesité revisar varias versiones hasta conseguir un resultado que me convenciera.

Esta experiencia me ha permitido entender que generar una web no es lo mismo que desarrollar un proyecto terminado. La revisión del código, las pruebas de interacción, la accesibilidad y la capacidad de modificar el resultado siguen siendo necesarias. Para futuros proyectos utilizaría la IA como apoyo para prototipar y resolver tareas concretas, manteniendo el control sobre la estructura del código y las decisiones de diseño.

## 10. Documentación del proyecto

| Archivo | Contenido |
| --- | --- |
| `README.md` | Descripción, herramientas, prompts, revisión y comparación crítica. |
| `PLAN.md` | Seguimiento de las tareas. |
| `AGENTS.md` | Contexto y reglas de los asistentes de IA. |
| `SKILLS.md` | Checklist de calidad y accesibilidad. |
| `GIT.md` | Estrategia de ramas y commits. |
| `COMO-EDITAR.md` | Guía para modificar la web. |
| `identidad-visual/DESIGN.md` | Guía de identidad original de Stitch. |
| `alta_fidelidad/` | Capturas de referencia del diseño original. |

## 11. Ejecución y enlaces

Abrir la carpeta raíz en Visual Studio Code y ejecutar `index.html` mediante Live Server. No requiere instalar dependencias del proyecto.

- [Diseño en Figma — Aula Creativa](https://www.figma.com/design/QRfThGe80XxNNq4m90HA4o/Aula-virtual?node-id=0-1)
- [Repositorio de GitHub](https://github.com/arianaam510-dev/aula-creativa-pec6)
- [Web publicada en GitHub Pages](https://arianaam510-dev.github.io/aula-creativa-pec6/)
- [Ramas del proyecto](https://github.com/arianaam510-dev/aula-creativa-pec6/branches)

El proyecto está publicado en GitHub Pages desde la rama `main`. Se conserva la rama `ia/adaptacion-frontend` como parte de la estrategia de trabajo con inteligencia artificial.

El repositorio se inicializó nuevamente a partir de la versión revisada, ya que las exportaciones ZIP no conservaron el historial original.
