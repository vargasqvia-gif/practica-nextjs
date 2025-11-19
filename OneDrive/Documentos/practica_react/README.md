#  Dashboard de Next.js

Este repositorio documenta el progreso de la práctica evolutiva siguiendo la guía **"Next.js - Learn Next.js"**.

---

 ## Capítulo 1: Estructura y App Router

Esta fase estableció la arquitectura básica del proyecto, enfocándose en el sistema de enrutamiento moderno de Next.js.

### 1. Enrutamiento y Convenciones

El **App Router** utiliza la estructura de carpetas (`app/`) para definir las rutas URL: 

| Archivo | Función |
| :--- | :--- |
| **`app/layout.tsx`** | Define el **Layout Raíz** (`<html>`, `<body>`). Es obligatorio y compartido por toda la aplicación. |
| **`app/page.tsx`** | Define el contenido visible de la **Ruta Raíz** (`/`). |
| **`app/dashboard/page.tsx`** | Define el contenido visible de la ruta `/dashboard`. |

### 2. Renderizado del Lado del Servidor

* **Server Components (RSC):** Por defecto, todos los componentes en `app/` son **Server Components**. Se ejecutan en el servidor, lo cual mejora el **rendimiento** y la **seguridad**.
* **Layouts:** El archivo `layout.tsx` también define la interfaz de usuario que se mantiene **persistente** entre las navegaciones (ej., la barra lateral).
* **Metadatos:** Se exporta la constante `metadata` en el `layout.tsx` para optimizar el **SEO** (título, descripción, etc.).


##  Capítulo 2: Estilización, Tailwind CSS y Next/Image

Esta fase se centró en aplicar el diseño visual al Dashboard y optimizar los activos estáticos.

### 1. Integración de Tailwind CSS

* **Configuración:** Tailwind se integra en Next.js a través de las directivas `@tailwind` en el archivo `app/globals.css`.  El archivo `tailwind.config.ts` se encarga de escanear todos los archivos en `app/` para generar las clases CSS necesarias.
* **Diseño Responsivo:** Usamos clases utilitarias de Tailwind con prefijos como `md:` (ej. `md:w-64`) para definir estilos que solo se aplican a ciertos tamaños de pantalla, garantizando un diseño que funciona en móviles y escritorio.

### 2. Optimización de Activos Estáticos

* **Carpeta `public/`:** Todos los activos estáticos (imágenes, fuentes, etc.) se colocan en esta carpeta. Son accesibles directamente desde la raíz (`/`) de la aplicación (ej. el archivo `logo.png` es accesible mediante la ruta `/logo.png`).
* **Componente `<Image />`:** Utilizamos este componente optimizado de Next.js en lugar de la etiqueta `<img>` nativa por sus beneficios automáticos:
    * **Optimización:** Convierte automáticamente la imagen a formatos web más eficientes.
    * **Rendimiento:** Implementa **Lazy Loading** (carga perezosa) para imágenes fuera del *viewport* inicial.
    * **UX:** Requiere las propiedades `width` y `height` para evitar el "Layout Shift" (CLS) o salto de diseño mientras la imagen se carga.