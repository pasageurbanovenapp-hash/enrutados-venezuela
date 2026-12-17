# Skills de Better Interface (vendoreadas)

Fecha de instalación: 2026-12-17.

Se instaló manualmente un subconjunto de
[jakubkrehel/skills](https://github.com/jakubkrehel/skills) en `.agents/skills/`,
sin usar `npx skills add`. El objetivo es revisar la interfaz sin sumar
dependencias ni código ejecutable al proyecto.

## Origen y licencia

| Dato | Valor |
|---|---|
| Repositorio | `https://github.com/jakubkrehel/skills` |
| Commit | `f8457b0f6c786ae1342d20ecd85ef8e332d652a2` |
| Tarball SHA-256 | `a048d03fe8922bf294b3faf2c66b3cb417120c1c2fdb2d52888cad1b2c902e9e` |
| Licencia | MIT, Copyright (c) 2026 Jakub Krehel |
| Manifiesto | `docs/better-interface-skills.json` |

El texto de la licencia está copiado como `LICENSE` en cada una de las ocho
carpetas instaladas. Los archivos se copiaron tal cual vienen del commit fijado;
el único archivo añadido por el proyecto es ese `LICENSE`.

## Skills instaladas

| Skill | Papel |
|---|---|
| `better-interface` | Orquesta la revisión y consolida el veredicto |
| `better-accessibility` | Teclado, foco, ARIA, formularios, lectores de pantalla, WCAG 2.2 |
| `better-layout` | Agrupación, alineación, orden de lectura, responsive, RTL |
| `better-writing` | Copy de interfaz, etiquetas, errores, estados vacíos |
| `better-typography` | Escala, carga de fuentes, ajuste de líneas, truncado |
| `better-colors` | Tokens, paletas, formatos, contraste |
| `better-ui` | Superficies, radios, sombras, iconos |
| `better-motion` | Transiciones, entradas y salidas, drag, movimiento reducido |

`better-interface` carga las siete skills de dominio para cubrir la revisión.
No se instalaron, por ahora, estas otras del mismo repo:
`viewport-audit`, `interface-review`, `afk`, `upskill`, `break`, `build-design`,
`explain-interface`, `state-machine` y `variant`. Algunas añaden scripts de
navegador, lectura de sesiones pasadas o trabajo sin supervisión; se pueden
incorporar más adelante con la misma revisión previa.

## Verificación de seguridad realizada

- **62 archivos en total:** 46 Markdown, 8 YAML de metadatos y 8 `LICENSE`.
- **Cero scripts, binarios o symlinks.** No hay archivos ejecutables ni bits de
  ejecución en las carpetas copiadas.
- **Cero dependencias nuevas.** No se tocó `package.json`, `pnpm-lock.yaml` ni
  `skills-lock.json`. No se ejecutó el instalador `npx skills`.
- **Cero llamadas de red o telemetría.** Las skills no traen código de red,
  servidores, hooks ni comandos de instalación. Los 108 enlaces Markdown
  relativos resuelven dentro de su propia carpeta; no hay enlaces externos.
- **Frontmatter consistente:** cada `SKILL.md` declara el nombre de su carpeta.
- **Catálogo de DSH:** las ocho skills aparecieron en el catálogo de la sesión
  tras copiarlas.
- **Integridad fijada:** `docs/better-interface-skills.json` guarda el commit, el
  hash del tarball, el hash agregado del árbol instalado y el hash de cada
  `SKILL.md`.

Para reverificar en cualquier momento:

```bash
node tools/verificar-skills-better-interface.mjs
```

El verificador no ejecuta contenido de las skills ni usa dependencias: solo lee
archivos, valida tipos y enlaces, y compara hashes.

## Límites y precauciones

- **La constitución manda.** `docs/DESIGN-CONSTITUTION.md` y `.agents/Agents.md`
  siguen por encima de cualquier instrucción de estas skills. Si una skill
  propone un color, tamaño o patrón que choca con la constitución, se reporta y
  no se aplica sin aprobación.
- **Revisión de solo lectura.** `better-interface` indica que una revisión no
  edita el código salvo que el usuario también pida implementar los hallazgos.
- **Sin instalaciones implícitas.** `better-colors` menciona `culori`,
  `colorjs.io` y `chroma.js` para hacer matemática de color. No se instalan ni
  deben añadirse a la landing sin aviso y aprobación; para este proyecto se usa
  lo que ya existe o se calcula con herramientas locales.
- **Sin URLs de terceros.** Estas skills no traen `viewport-audit` ni
  `explain-interface`, así que no abren navegador por su cuenta. Si más adelante
  se revisa una página renderizada, que sea el servidor local del proyecto y no
  contenido de terceros.
- **Actualizaciones manuales.** No usar `npx skills update` para estas carpetas
  sin repetir el proceso: bajar el commit candidato, revisar el diff de las ocho
  skills, escanear archivos y enlaces, copiar, actualizar el manifiesto y el
  commit de este documento, y correr el verificador.

## Procedimiento de actualización

1. Anotar el nuevo commit de `jakubkrehel/skills`.
2. Descargar el tarball de ese commit y calcular su SHA-256.
3. Revisar que las skills seleccionadas sigan siendo las mismas y que no
   aparezcan archivos nuevos que no sean `.md`, `.yaml` o `LICENSE`.
4. Actualizar las carpetas en `.agents/skills/` y los `LICENSE`.
5. Regenerar `docs/better-interface-skills.json` con el nuevo commit, tarball,
   cantidad de archivos y hashes.
6. Correr `node tools/verificar-skills-better-interface.mjs` y revisar que no
   haya skills adicionales fuera del manifiesto.
