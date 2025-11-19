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