# GIT.md — Estrategia de ramas

Aula Creativa · PEC 6

## Objetivo

Utilizar Git para controlar las versiones del proyecto, identificar las aportaciones de la IA y las correcciones manuales, y mantener una versión estable publicada en GitHub Pages.

## Estado del repositorio

- `main`: versión estable y publicada en GitHub Pages.
- `ia/adaptacion-frontend`: rama de trabajo asistido por IA, conservada en GitHub.
- Repositorio: [Aula Creativa](https://github.com/arianaam510-dev/aula-creativa-pec6).
- Web publicada: [GitHub Pages](https://arianaam510-dev.github.io/aula-creativa-pec6/).

El repositorio Git se inicializó nuevamente a partir de la versión revisada del proyecto, ya que las exportaciones ZIP no conservaron el historial anterior. Por tanto, los commits disponibles documentan esta etapa del trabajo, no todas las intervenciones iniciales de IA.

La rama de IA se creó a partir de esa versión revisada. Se registró una actualización de la estrategia de ramas y se integró en `main`. Posteriormente se organizaron las referencias visuales, se actualizó la documentación y se publicó el proyecto. Ambas ramas están disponibles en GitHub.

## Estrategia para nuevas tareas

- Partir de `main`, manteniendo una versión estable.
- Crear una rama `ia/` por cada nueva tarea asistida por IA.
- Para cambios exclusivamente manuales, se puede utilizar `manual/` seguido de una descripción de la tarea.
- Revisar y probar el código antes de fusionar las ramas.

Ejemplos de ramas para futuras intervenciones:

- `ia/accesibilidad`
- `ia/responsive`
- `ia/documentacion`
- `manual/correcciones-html`

Estos nombres son ejemplos, no ramas que necesariamente se hayan creado.

## Flujo de trabajo

1. Actualizar la rama principal y crear una rama específica.

   ```bash
   git checkout main
   git pull origin main
   git checkout -b ia/accesibilidad
   ```

2. Aplicar los cambios con IA. Revisar los archivos modificados con `git status` y `git diff`.
3. Registrar las aportaciones de IA y, cuando corresponda, las correcciones manuales en commits diferenciados.
4. Revisar la checklist de SKILLS.md, comprobar el funcionamiento y actualizar PLAN.md y README.md.
5. Publicar la rama e integrar los cambios revisados.

   ```bash
   git push -u origin ia/accesibilidad
   git checkout main
   git merge --no-ff ia/accesibilidad
   git push origin main
   ```

Estos comandos son un ejemplo del flujo recomendado para próximas tareas. No es necesario ejecutarlos para recrear el historial anterior.

## Mensajes de commit

Los mensajes deben ser breves, descriptivos y reflejar cambios reales. Se recomienda distinguir el origen cuando proceda.

- `ia: adapta los estilos del catálogo`
- `manual: corrige las etiquetas HTML`
- `docs: actualiza la documentación de Aula Creativa`

Son ejemplos de nomenclatura, no un listado de commits realizados.

## Archivos y publicación

- Mantener `.gitignore` para excluir archivos temporales y recursos que no deban versionarse.
- No subir credenciales, datos personales ni dependencias innecesarias.
- Mantener los seis HTML, CSS, JavaScript y recursos locales necesarios para la web.
- Conservar las referencias originales de Stitch en las carpetas `identidad-visual/` y `alta_fidelidad/`.
- GitHub Pages publica desde `main`, en la raíz del repositorio (`/`).

## Normas

No fabricar commits históricos ni atribuir a la autora cambios realizados por IA. Conservar la documentación de las pruebas, las decisiones y las correcciones efectivamente realizadas. No integrar código sin revisar. Mantener el proyecto independiente y publicar únicamente versiones revisadas.
