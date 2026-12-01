# Tienda Online

Aplicación web de comercio electrónico en desarrollo, orientada a la comercialización de artículos variados. Proyecto personal desarrollado con tecnologías modernas para la construcción de interfaces web.

El objetivo es implementar progresivamente una solución de venta en línea, incorporando funcionalidades de catálogo, gestión de productos, carrito de compras y generación de pedidos mediante WhatsApp.

## Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| React | Desarrollo de interfaces y componentes reutilizables |
| TypeScript | Tipado estático y organización del código |
| Vite | Entorno de desarrollo y compilación |
| CSS | Diseño y adaptación responsiva |
| Lucide React | Iconografía |
| LocalStorage | Persistencia local de información |

## Funcionalidades implementadas

- Catálogo dinámico de productos.
- Búsqueda de productos.
- Filtrado por categorías.
- Visualización de precios y existencias.
- Carrito de compras interactivo.
- Incremento y reducción de cantidades.
- Validación de existencias disponibles.
- Persistencia local del carrito y catálogo.
- Generación de pedidos mediante WhatsApp.
- Módulo inicial de administración y registro de productos.
- Interfaz adaptable a dispositivos móviles.

## Estructura del proyecto

```text
src/
├── components/
│   ├── Cart.tsx
│   ├── Header.tsx
│   └── ProductCard.tsx
├── data/
│   └── products.ts
├── pages/
│   ├── AdminProducts.tsx
│   └── Catalog.tsx
├── types/
│   ├── cart.ts
│   └── product.ts
├── App.tsx
└── main.tsx
```

## Arquitectura y desarrollo

La aplicación utiliza una arquitectura basada en componentes funcionales de React, separación de responsabilidades, interfaces de TypeScript y gestión de estado mediante React Hooks.

La persistencia actual se realiza mediante LocalStorage, permitiendo conservar información en el navegador sin utilizar todavía una base de datos externa.

## Estado del proyecto

**En desarrollo.**

Esta versión corresponde a una etapa inicial del frontend. La administración de productos se encuentra en construcción y todavía no se han incorporado servicios de backend, autenticación de usuarios, base de datos centralizada ni procesamiento de pagos en línea.

## Objetivos de desarrollo

- Completar las operaciones CRUD para la administración de productos.
- Mejorar la gestión de inventario.
- Implementar una arquitectura backend.
- Incorporar una base de datos centralizada.
- Desarrollar mecanismos de autenticación y autorización.
- Evaluar la integración de pasarelas de pago disponibles en Ecuador.

---

**Proyecto personal de desarrollo web.**
