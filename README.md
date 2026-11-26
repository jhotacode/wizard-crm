# Wizard de Registro — CRM Pro

Formulario de registro de nuevos clientes para la plataforma CRM Pro. Guía al usuario en cuatro pasos para configurar su instancia del CRM y la entrega al finalizar las credenciales de acceso iniciales.

## Qué hace

1. **Tipo de negocio** — el usuario selecciona su sector (consultorio, comercio, restaurante, etc.)
2. **Tu empresa** — nombre del negocio, país, moneda, teléfono, color principal y logo
3. **Datos de acceso** — nombre del administrador, correo, zona horaria e idioma
4. **Tu URL** — subdominio único para la instancia (`subdominio.tudominio.com`)

Al completar los cuatro pasos, el wizard llama a `/api/setup` en el backend, que crea la base de datos y el contenedor Docker de la instancia. La pantalla final muestra las credenciales de acceso con botón para copiar la contraseña temporal.

## Stack

- React 18 + Vite
- Tailwind CSS v3
- Fuente: Manrope

## Correr en local

```bash
npm install
npm run dev
```

El servidor de desarrollo queda en `http://localhost:5173`. El flujo completo requiere el backend de `omnisol/` corriendo en el mismo origen.

## Build para producción

```bash
npm run build
```

Los archivos estáticos quedan en `dist/` listos para servirse junto al backend.
