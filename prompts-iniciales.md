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

*Este archivo se actualiza automáticamente con cada nuevo prompt utilizado en el proyecto.*