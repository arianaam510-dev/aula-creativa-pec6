# GIT.md — Estrategia de ramas

Aula Creativa · PEC 6

El diseño y código inicial se generaron íntegramente con Google Stitch antes de redactar esta estrategia. Se propone conservar esa exportación y separar las intervenciones posteriores de IA y las correcciones manuales. La rama `ia/adaptacion-frontend` se creó durante la adaptación con Copilot. Esta actualización debe incorporarse a la misma rama existente, sin reinicializar Git ni fusionar con main antes de la revisión. Los demás nombres de rama son ejemplos.

## Ramas principales

- `main` — versión estable destinada a GitHub Pages. No trabajar directamente en ella.
- `manual` o `manual/<tarea>` — cambios realizados por el alumno sin generación de código con IA.

## Ramas exclusivas para la IA

Una rama por tarea o componente, con prefijo `ia/` y nombre descriptivo. Ejemplos adaptados al proyecto:

- `ia/importacion-stitch` — incorporar la exportación original si aún no está versionada.
- `ia/adaptacion-css` — sustituir Tailwind por CSS propio si procede.
- `ia/navegacion` — conectar páginas y resolver enlaces provisionales.
- `ia/interaccion-contacto` — revisar o adaptar el selector de perfil y formulario.
- `ia/accesibilidad` — aplicar las comprobaciones de SKILLS.md.
- `ia/responsive` — ajustes de maquetación.
- `ia/documentacion` — incorporar los documentos redactados con apoyo de IA.

Solo se crearán las ramas necesarias para los cambios reales.

## Flujo de trabajo

Si no existe un repositorio, inicializarlo con `main` y crear un commit base (por ejemplo, `.gitignore`). Configurar el repositorio remoto antes de ejecutar comandos de sincronización. Si ya existe un historial, conservarlo.

1. Partir de la versión estable y crear una rama específica.

   ```bash
   git checkout main
   git checkout -b ia/adaptacion-css
   ```

2. Generar o modificar el código con IA en esa rama. Revisar `git status` y registrar los cambios correspondientes.

   ```bash
   git add <archivos-modificados>
   git commit -m "ia: adapta los estilos de Stitch"
   ```

   Sustituir `<archivos-modificados>` por las rutas reales de los archivos.

3. Revisar según SKILLS.md. Si se realizan correcciones a mano en esa misma rama, registrarlas en un commit separado.

   ```bash
   git add <archivos-corregidos>
   git commit -m "manual: corrige la maquetacion"
   ```

4. Comprobar funcionamiento, accesibilidad y responsive. Actualizar PLAN.md y README.md con el trabajo real antes de integrar.
5. Publicar la rama y fusionarla cuando se haya revisado.

   ```bash
   git push -u origin ia/adaptacion-css
   git checkout main
   git merge --no-ff ia/adaptacion-css
   git push origin main
   ```

   Los comandos de publicación requieren un remoto `origin` configurado. Si el repositorio es compartido, actualizar `main` antes de crear o fusionar la rama y resolver los conflictos si aparecen.

## Mensajes de commit

- `ia: importa la exportación de Google Stitch`
- `ia: adapta el catálogo a CSS propio`
- `manual: corrige los enlaces de navegación`
- `manual: ajusta el contraste de los botones`
- `docs: actualiza PLAN.md`
- `docs: registra la comparación con GOLDEN`

Son ejemplos de mensajes, no un historial de acciones realizadas.

## Normas

- Conservar la trazabilidad del código original y de las correcciones.
- No fabricar commits históricos para simular un flujo que no se utilizó.
- No fusionar código sin revisar.
- Realizar commits frecuentes, pequeños y descriptivos.
- Mantener independiente el repositorio del proyecto manual.
- Publicar únicamente la versión estable y comprobada.
El repositorio Git se inicializó nuevamente a partir de la versión revisada del proyecto, ya que las exportaciones ZIP no conservaron el historial anterior.