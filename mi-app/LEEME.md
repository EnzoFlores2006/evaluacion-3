# Panel de Control - Pesquera Talcahuano Sur SpA

## 1. Identificación de Elementos de React (Requerimiento R1)
En este proyecto de tipo SPA (Single Page Application) desarrollado con Vite y React, se utilizaron los siguientes elementos fundamentales:

* **Componentes**: Se modularizó la interfaz dividiéndola en `App.jsx` (componente principal/contenedor), `ListaDesembarques.jsx` (encargado de estructurar la tabla de datos) y `FilaDesembarque.jsx` (encargado de renderizar de manera independiente cada registro de lote).
* **Props**: Utilizadas para comunicar componentes de padres a hijos. `App` traspasa el listado filtrado de datos y funciones de callback a `ListaDesembarques`, el cual a su vez traspasa el objeto individual `lote` y estados a `FilaDesembarque`.
* **Estado (`useState`)**: Se implementaron estados locales en `App.jsx` para controlar los datos de los desembarques (`desembarques`), los estados de carga (`loading`), control de excepciones (`error`), el valor del buscador (`filtro`) y la persistencia de elementos destacados (`prioritarios`).
* **Efectos (`useEffect`)**: Se utilizó un efecto con arreglo de dependencias vacío para disparar de forma asíncrona la petición HTTP al inicializar el panel. Un segundo efecto se encarga de sincronizar el estado de prioritarios directamente con el almacenamiento del navegador.
* **JSX y Manejo de Eventos**: Permite la renderización declarativa de la interfaz simulando HTML dentro de JavaScript, utilizando eventos nativos como `onChange` en el buscador y `onClick` en los botones de prioridad.

---

## 2. Uso de Herramientas de Inteligencia Artificial

### Sugerencia de GitHub Copilot (Requerimiento R1)
* **Sugerencia Recibida**: Al escribir la función del buscador, Copilot sugirió usar `item.especie.toLowerCase().includes(filtro.toLowerCase())` de forma directa sobre los datos provenientes de la API.
* **Comentario Técnico**: Modifiqué la sugerencia de la IA para implementar una capa de desarrollo seguro (Sanitización). En lugar de confiar en el string crudo ingresado por el operador, añadí una expresión regular (`.replace(/[<>/]/g, '')`) para limpiar caracteres HTML/Scripting sospechosos y evitar posibles ataques Cross-Site Scripting (XSS).

### Hallazgos de SonarLint / SonarQube (Requerimiento R7)
Tras realizar un análisis estático del código del proyecto utilizando la extensión SonarLint en Visual Studio Code, se registraron y corrigieron los siguientes elementos:

1. **Hallazgo 1 (Code Smell - Severidad Minor)**:
   * *Descripción*: SonarLint advirtió que no se estaba validando de forma explícita la existencia de la propiedad interna dentro del mapeo del objeto JSON o que faltaban los tipos de las propiedades en componentes hijos.
   * *Corrección aplicada*: Se reestructuró la asignación inicial asegurando el fallback (`datos.desembarques || datos`) y se agregaron validaciones de renderizado condicional con retornos tempranos si el arreglo viene vacío.
   
2. **Hallazgo 2 (Vulnerabilidad / Security Hotspot - Severidad Major)**:
   * *Descripción*: Advertencia sobre el riesgo potencial de inyección de código de terceros si se utilizaban inserciones directas de texto dentro del DOM o si no se controlaban de manera segura las URLs dinámicas.
   * *Corrección aplicada*: Se encapsuló la URL del endpoint bajo la variable de entorno nativa de Vite `import.meta.env.VITE_API_URL` dentro del archivo `.env`, restringiendo su exposición directa en el código fuente de los componentes.

---

## 3. Instrucciones de Despliegue Local
1. Clonar el repositorio.
2. Instalar las dependencias del proyecto ejecutando: `npm install`.
3. En una pestaña de la terminal, levantar el servicio de datos ficticio: 
   `npx json-server --watch db.json --port 3001`
4. En otra pestaña de la terminal, iniciar el servidor de desarrollo de React:
   `npm run dev`
5. Abrir en el navegador la dirección provista por Vite (usualmente `http://localhost:5173/`).