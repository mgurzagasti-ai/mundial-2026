# Observaciones y cambios

## 1. Error de compilación por dependencias incompletas
- Observación: la app no podía compilar porque faltaba el binding nativo `@rolldown/binding-win32-x64-msvc`, requerido por Vite en Windows.
- Cambio realizado: dejé identificado el problema y preparé el código para validarlo una vez reinstaladas las dependencias.
- Acción pendiente de entorno: ejecutar `npm install` dentro del proyecto para reconstruir `node_modules`.

## 2. `App.jsx` tenía JSX inválido y bloques duplicados
- Observación: había etiquetas mal cerradas, pantallas anidadas de forma incorrecta y botones duplicados, lo que hacía inestable el render.
- Cambio realizado: reescribí `src/App.jsx` para ordenar el flujo en cuatro pantallas claras: inicio, selección de finalistas, bracket y confirmación.

## 3. Código muy acoplado en un único archivo
- Observación: la mayor parte de la lógica, datos y presentación estaba concentrada en un solo archivo grande.
- Cambio realizado: separé la app en componentes reutilizables:
  - `src/components/CursoSelector.jsx`
  - `src/components/AlumnoSelector.jsx`
  - `src/components/Finalistas.jsx`
  - `src/components/Bracket.jsx`
  - `src/components/Confirmacion.jsx`

## 4. Datos con problemas de codificación
- Observación: varios textos aparecían rotos (`AÃ±o`, `MÃ©xico`, etc.).
- Cambio realizado: moví los datos a `src/data.js` y corregí los acentos para que la interfaz muestre nombres legibles.

## 5. Persistencia de votos más robusta
- Observación: la lectura de `localStorage` podía fallar si el contenido estaba corrupto.
- Cambio realizado: agregué `getStoredVotes()` con manejo seguro de errores y centralicé la clave de almacenamiento en `STORAGE_KEY`.

## 6. Flujo de reinicio incompleto
- Observación: al volver a empezar podían quedar selecciones anteriores en memoria.
- Cambio realizado: agregué `resetFormulario()` para limpiar curso, búsqueda, alumno y finalistas.
