# Prompts Iniciales del Proyecto

Este archivo documenta todos los prompts utilizados en el proyecto para referencia futura.

---

## Prompt 1: Crear AGENTS.md (2026-04-14)

**Prompt:**
> Create or update `AGENTS.md` for this repository.
> 
> The goal is a compact instruction file that helps future OpenCode sessions avoid mistakes and ramp up quickly. Every line should answer: "Would an agent likely miss this without help?" If not, leave it out.
> 
> User-provided focus or constraints (honor these):
> 
> ## How to investigate
> 
> Read the highest-value sources first:
> - `README*`, root manifests, workspace config, lockfiles
> - build, test, lint, formatter, typecheck, and codegen config
> - CI workflows and pre-commit / task runner config
> - existing instruction files (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `.cursorrules`, `.github/copilot-instructions.md`)
> - repo-local OpenCode config such as `opencode.json`
> 
> If architecture is still unclear after reading config and docs, inspect a small number of representative code files to find the real entrypoints, package boundaries, and execution flow. Prefer reading the files that explain how the system is wired together over random leaf files.
> 
> Prefer executable sources of truth over prose. If docs conflict with config or scripts, trust the executable source and only keep what you can verify.
> 
> ## What to extract
> 
> Look for the highest-signal facts for an agent working in this repo:
> - exact developer commands, especially non-obvious ones
> - how to run a single test, a single package, or a focused verification step
> - required command order when it matters, such as `lint -> typecheck -> test`
> - monorepo or multi-package boundaries, ownership of major directories, and the real app/library entrypoints
> - framework or toolchain quirks: generated code, migrations, codegen, build artifacts, special env loading, dev servers, infra deploy flow
> - repo-specific style or workflow conventions that differ from defaults
> - testing quirks: fixtures, integration test prerequisites, snapshot workflows, required services, flaky or expensive suites
> - important constraints from existing instruction files worth preserving
> 
> Good `AGENTS.md` content is usually hard-earned context that took reading multiple files to infer.
> 
> ## Questions
> 
> Only ask the user questions if the repo cannot answer something important. Use the `question` tool for one short batch at most.
> 
> Good questions:
> - undocumented team conventions
> - branch / PR / release expectations
> - missing setup or test prerequisites that are known but not written down
> 
> Do not ask about anything the repo already makes clear.
> 
> ## Writing rules
> 
> Include only high-signal, repo-specific guidance such as:
> - exact commands and shortcuts the agent would otherwise guess wrong
> - architecture notes that are not obvious from filenames
> - conventions that differ from language or framework defaults
> - setup requirements, environment quirks, and operational gotchas
> - references to existing instruction sources that matter
> 
> Exclude:
> - generic software advice
> - long tutorials or exhaustive file trees
> - obvious language conventions
> - speculative claims or anything you could not verify
> - content better stored in another file referenced via `opencode.json` `instructions`
> 
> When in doubt, omit.
> 
> Prefer short sections and bullets. If the repo is simple, keep the file simple. If the repo is large, summarize the few structural facts that actually change how an agent should work.
> 
> If `AGENTS.md` already exists at `/Users/dani/Desarrollo/Ai4devs-ticket-LTI-2026-03-senior`, improve it in place rather than rewriting blindly. Preserve verified useful guidance, delete fluff or stale claims, and reconcile it with the current codebase.

**Resultado:** Se creó `AGENTS.md` con la información extraída del repositorio.

---

## Prompt 2: Confirmación para proceder

**Prompt:** `yes`

**Resultado:** Se procedió a escribir el archivo AGENTS.md.

---

## Prompt 3: Crear prompts-iniciales.md

**Prompt:**
> Create a prompts-iniciales.md in the project root adding all prompts since the beginning of the project and keep updating with every new one

**Resultado:** Se creó `prompts-iniciales.md` documentando todos los prompts.

---

## Prompt 4: Iniciar el proyecto

**Prompt:**
> Start the project

**Resultado:** Se ejecutaron los siguientes pasos:
1. `docker-compose up -d` - Inició el contenedor PostgreSQL
2. `cd backend && npm install && npm run build` - Instaló dependencias y compiló TypeScript
3. `cd frontend && npm install && npm run build` - Instaló dependencias y generó bundle de producción
4. `npm run dev` en backend - Inició servidor Express en puerto 3010
5. `npm start` en frontend - Inició servidor React en puerto 3000

**Servicios activos:**
- Backend: http://localhost:3010
- Frontend: http://localhost:3000
- PostgreSQL: localhost:5432

---

## Prompt 5: Actualizar prompts-iniciales.md

**Prompt:**
> No prompts have been added to @prompts-iniciales.md. I need to trigger an automated update on every new prompt input by the user/OpenCode

**Resultado:** Se actualizó el archivo con todos los prompts faltantes (Prompt 4: "Start the project").

---

## Prompt 6: Agregar recordatorio a AGENTS.md

**Prompt:**
> 2

**Resultado:** Se agregó la sección "Prompt tracking" al archivo AGENTS.md con la instrucción de actualizar prompts-iniciales.md después de cada sesión.

---

## Prompt 7: Añadir Candidato al Sistema (Feature)

**Prompt:**
> Añadir Candidato al Sistema
> Como reclutador,
> Quiero tener la capacidad de añadir candidatos al sistema ATS,
> Para que pueda gestionar sus datos y procesos de selección de manera eficiente.
> 
> Criterios de Aceptación:
> - Accesibilidad de la función: Debe haber un botón o enlace claramente visible para añadir un nuevo candidato desde la página principal del dashboard del reclutador.
> - Formulario de ingreso de datos: Al seleccionar la opción de añadir candidato, se debe presentar un formulario que incluya los campos necesarios para capturar la información del candidato como nombre, apellido, correo electrónico, teléfono, dirección, educación y experiencia laboral.
> - Validación de datos: El formulario debe validar los datos ingresados para asegurar que son completos y correctos.
> - Carga de documentos: El reclutador debe tener la opción de cargar el CV del candidato en formato PDF o DOCX.
> - Confirmación de añadido: Una vez completado el formulario y enviada la información, debe aparecer un mensaje de confirmación.
> - Errores y manejo de excepciones: En caso de error, el sistema debe mostrar un mensaje adecuado al usuario.
> - Accesibilidad y compatibilidad: La funcionalidad debe ser accesible y compatible con diferentes dispositivos y navegadores web.
> 
> Decisiones técnicas tomadas:
> 1. Validación: Se usa validación nativa de Mantine (no react-hook-form + zod por compatibilidad)
> 2. Almacenamiento CV: Disco local con multer (preparado para migrar a cloud)
> 3. Experiencia laboral: Entidad separada en BD con relación 1:N a Candidate
> 4. UI: Mantine v7 (compatible con React 18), diseño moderno y minimalista

**Resultado:** Se implementó la funcionalidad completa:
- Backend: Modelo Prisma con Candidate y WorkExperience, API REST con endpoints CRUD, middleware de upload con multer
- Frontend: Dashboard con lista de candidatos y búsqueda, formulario con validación, sección dinámica de experiencia laboral, modal de detalles
- Migración Prisma aplicada exitosamente

---

## Prompt 8: Correcciones a Feature "Añadir Candidato"

**Prompt:**
> Habíamos quedado en que solo era opcional el CV. El resto es obligatorio. Por otro lado, la educación deberían ser 1-N registros enlazados al candidato, como la experiencia laboral, que no puede ser opcional ya que debería ser 1-N. Además, una vez guardado el candidato, solo se puede visualizar, y no editar. No tiene sentido

**Resultado:** Se aplicaron las siguientes correcciones:
- Educación convertida a entidad 1-N (Education) relacionada con Candidate
- Todos los campos obligatorios excepto CV: firstName, lastName, email, phone, address, workExperiences (al menos 1)
- Se eliminó funcionalidad de edición - candidatos son solo lectura
- Se actualizó schema Prisma, controller, validaciones y frontend
- Nueva migración: `add_education_and_required_fields`
- Componente EducationSection creado para gestionar formación académica

---

## Prompt 9: Correcciones de UX en Formulario

**Prompt:**
> 1. Quitar el mensaje "Al menos una experiencia laboral es requerida" visible por defecto. Solo debería aparecer en caso de intentar guardar sin añadir ninguna
> 2. Los campos obligatorios deberían mostrar el error de validación al intentar guardar todos juntos. No ir mostrando uno por uno el error hasta que valide el formulario
> 3. Como la formación y la experiencia laboral son obligatorios deberían mostrar también el asterisco. En caso de guardar sin añadir ninguna deberían mostrar su error de validación

**Resultado:**
- Eliminado Alert visible por defecto en CandidateForm
- Añadido `validateInputOnChange: false, validateInputOnBlur: true` al form para validar solo al guardar
- Secciones de Educación y Experiencia laboral ahora muestran asterisco (*) cuando son obligatorias
- Errores de validación para arrays de educations y workExperiences se muestran solo al intentar guardar sin datos

---

## Prompt 10: Corrección de consistencia en validación

**Prompt:**
> No es consistente. Si la educación y formación son igualmente obligatorias, debería poner en ambos casos: No hay formación o experiencia añadida según el caso, y al intentar guardar sin ellas mostrar un error de validación en ambos casos coherente con el resto de las validaciones

**Resultado:**
- Se mantiene texto "No hay formación/experiencia añadida" visible por defecto cuando las secciones están vacías
- Se muestran errores de validación inline para educations y workExperiences al intentar guardar sin datos
- Errores coherentes con el resto de campos obligatorios

---

## Prompt 11: Corrección de validación de fechas y errores de backend

**Prompt:**
> Haciendo las pruebas, no valida bien las fechas de las entradas de educación/experiencias, ya que permite introducir años de más dígitos que 4 siempre y cuando no empiecen por cero. Además, debería validar que la fecha de fin (de existir) siempre sea superior a la de inicio. Por otro lado está dando un fallo de backend al guardar y solo recibo el payload de "Internal server error" incluso corrigiendo las fechas

**Resultado:**
- Backend: Validación robusta de fechas con formato YYYY-MM-DD, validación de rango (endDate > startDate), mensajes de error específicos en español
- Frontend: Función isValidDate con regex para formato YYYY-MM-DD, validación de rango de fechas antes de enviar
- Campos requeridos marcados con asterisco: institution, degree, startDate (educación) y company, city, position, startDate (experiencia)
- Fecha fin marcada como opcional con description
- Mejor manejo de errores del backend que ahora devuelve mensajes descriptivos

---

## Prompt 12: Corrección de validación de campos en arrays

**Prompt:**
> Fallos encontrados en pruebas:
> - Al expandir una nueva experiencia/educación para que no esté vacía, no se validan sus campos al intentar guardar
> - Da un error 400 diciendo que la empresa no puede estar vacía cuando en el payload se ve que no va vacía
> - Se pueden seguir poniendo años con más de 4 dígitos

**Resultado:**
- Validación simplificada: solo verifica que es una fecha válida con `length === 10` (YYYY-MM-DD)
- Errores de validación se muestran correctamente para campos dentro de experiencias y educaciones
- Se eliminó validación estricta de formato de año
- Mensajes de error incluyen el índice del elemento (ej: "La empresa es requerida en experiencia laboral 1")

---

## Prompt 13: Validaciones no se mostraban en secciones

**Prompt:**
> No se muestran validaciones de cliente en las experiencias / educación vacías al tratar de guardar

**Resultado:**
- Se movió la visualización del error `form.errors.educations` y `form.errors.workExperiences` fuera del bloque condicional `educations.length === 0 && !expanded`
- Ahora los errores de validación se muestran siempre que estén presentes, independientemente del estado expandido de la sección

---

*Este archivo se actualiza automáticamente con cada nuevo prompt utilizado en el proyecto.*