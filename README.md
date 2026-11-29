# Pulso Abierto

Aplicación para consultar los precios de Bitcoin, Ethereum y Solana con la API de CoinGecko. Permite buscar criptomonedas, elegir la moneda de cotización, ver detalles y guardar favoritas.

Aplicación publicada: https://pulso-abierto-teal.vercel.app/

## Tecnologías

React, TypeScript, Vite, React Router, Zustand, Zod, Vitest y Testing Library.

## Instalación y uso

Instalar las dependencias:

```bash
npm install
```

Iniciar la aplicación en desarrollo:

```bash
npm run dev
```

Ejecutar las pruebas:

```bash
npm run test
```

Generar la versión de producción:

```bash
npm run build
```

Probar la versión generada:

```bash
npm run preview
```

## Mejora de mantenimiento

El código que obtiene los mensajes de error estaba repetido en las pantallas de consulta y detalle. Lo pasé a una función compartida que mantiene los mensajes de cada pantalla. Después del cambio ejecuté las pruebas y generé el build correctamente.

## Verificación final

- Pruebas: 5 aprobadas.
- Build: generado correctamente.
- Vista previa: comprobada. La consulta, el detalle y las favoritas funcionaron correctamente.
- Publicación en Vercel: realizada y comprobada. Funcionan la consulta, el detalle, la recarga, las favoritas y el formulario. También comprobé la vista móvil.
- Fecha de verificación: 29/11/2026.
