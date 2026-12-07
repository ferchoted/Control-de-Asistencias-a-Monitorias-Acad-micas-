# Registro de asistencia a monitorías

Aplicación de React y JavaScript creada con npm create vite@latest RegistroMonitorias -- --template react. Firebase se instaló con npm install firebase.

## Ejecutar en Visual Studio Code

Abre esta carpeta. En Terminal → Nuevo terminal ejecuta:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre la dirección indicada por Vite. Requiere internet para Firestore.

## Archivos y requisitos

- src/firebase/config.js inicializa Firebase y exporta db con getFirestore.
- src/Components/selectMonitoria.jsx usa getDocs dentro de useEffect para consultar materias. Muestra asignatura, monitor y salón.
- src/Components/registroAsistencia.jsx recibe la selección mediante props y guarda en asistencias con addDoc.
- src/App.jsx une ambos componentes y comparte la selección.
- Se limpian nombre y semestre después de confirmar el guardado.
- FechaRegistro es string en formato ISO, con fecha y hora UTC.

## Colecciones de Firestore

Proyecto registromonitorias, base (default). Materias de demostración con datos ficticios, todos los campos de tipo string.

| ID | asignatura | monitor | salon |
| --- | --- | --- | --- |
| programacion-web | Programación web | Laura Pérez | Sala 201 |
| algoritmos | Algoritmos | Andrés Gómez | Sala 202 |
| bases-de-datos | Bases de datos | Camila Torres | Sala 203 |


asistencias contiene asignatura, monitor, estudiante, semestre y FechaRegistro, todos string. Se crea con el primer formulario enviado.

Las reglas en firestore.rules permiten leer materias y crear asistencias con los campos requeridos. Las asistencias se consultan desde la consola. La práctica acepta envíos sin autenticación, por lo que cualquier persona con la configuración web puede registrar datos. Usa nombres ficticios en la demostración.

## Verificación

1. Elige una monitoría y revisa el monitor y salón.
2. Escribe un nombre de ejemplo y un semestre.
3. Pulsa Registrar Asistencia.
4. Comprueba el mensaje de éxito y que se limpien los campos.
5. En Firestore → Datos → asistencias revisa los cinco campos.

```powershell
npm.cmd run build
npm.cmd run lint
```

## Entrega

Sube el contenido de esta carpeta a tu repositorio de entrega y comparte su enlace. Incluye src, public, index.html, package.json, package-lock.json, vite.config.js, .oxlintrc.json, .gitignore, firestore.rules y README.md. .gitignore excluye node_modules y dist.

La configuración web identifica el proyecto. Las reglas de Firestore controlan sus permisos.

[Documentación de Firestore](https://firebase.google.com/docs/firestore/quickstart)



## Verificación realizada

Se verificó la compilación y el análisis de código. La aplicación leyó las tres materias desde Firestore. Se envió una asistencia con el nombre ficticio "Estudiante de prueba", semestre "3" y la materia Programación web. Firestore confirmó la escritura y el formulario limpió sus campos. Ese registro de demostración permanece en asistencias.
