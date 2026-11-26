# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dos actores usan el wizard, cualquiera puede llenarlo:
- **Distribuidor / revendedor**: lo abre en reunión con el cliente y configura la instancia mientras explica el producto. Necesita rapidez y una experiencia que eleve la percepción del servicio.
- **Dueño del negocio (cliente final)**: lo recibe por un enlace y configura su propio CRM de forma autónoma. Necesita claridad: sabe de su negocio pero no de tecnología.

Mercados: Ecuador, Panamá, Colombia, Costa Rica, Estados Unidos, Canadá. Idioma principal: español.

Sectores atendidos: consultorios/salud, comercio, restaurantes, talleres mecánicos, inmobiliarias, educación, servicios profesionales.

## Product Purpose

El wizard es el momento cero del CRM: en cuatro pasos crea la instancia del cliente (usuario superadmin + configuración de marca) mediante POST /api/setup en Panel-CRM-PRO. No es una app de uso continuo —se abre una sola vez por cliente—, por lo que la velocidad de completado y la confianza percibida son las métricas que importan.

Éxito: el cliente termina el wizard, recibe sus credenciales y entra al CRM sin fricción ni asistencia adicional.

## Positioning

Implementación lineal: el distribuidor no instala nada, no configura servidores, no tiene acceso técnico. Un enlace abre el wizard, cuatro campos bastan, y el CRM aparece listo. Ningún competidor de precio similar ofrece este nivel de aprovisionamiento sin intervención técnica.

## Operating Context

- El wizard corre en el navegador del distribuidor o del cliente; no requiere app móvil ni instalación.
- Se accede una sola vez; no hay login, sesión persistente ni estado guardado entre visitas.
- El backend Panel-CRM-PRO corre en Docker en Vultr (Ubuntu 24.04, Miami); una instancia por cliente.
- El dominio donde vive el subdominio es provisional (placeholder `.tudominio.com`); se reemplazará cuando se compre el servidor y se configure Cloudflare.
- Precio en USD; toda la lógica de dinero vive en Panel-CRM-PRO, no en el wizard.

## Capabilities and Constraints

- Pasos del wizard: Tipo de negocio → Tu empresa → Datos de acceso → Tu URL → Pantalla de éxito con credenciales.
- El endpoint /api/setup rechaza si ya existe un usuario (409); el wizard no tiene flujo de recuperación.
- La contraseña la genera el backend; el wizard solo la muestra y permite copiarla.
- Color principal configurable (picker); logo subible pero aún no se persiste en el backend (campo recogido, pendiente de implementar).
- El nombre del producto / marca del distribuidor está por definir; el wizard usa "CRM Pro" como placeholder.
- Subdominio: 3–30 caracteres, solo minúsculas, números y guiones.
- Stack: Vite + React 18 + Tailwind v3. Sin router (SPA de una sola página). Sin autenticación propia.

## Brand Commitments

- Nombre del producto: **por definir** — el distribuidor puede poner su propia marca.
- Color de acento por defecto: violeta (#7c3aed). Puede cambiarse por instancia.
- Voz: directa, profesional y sin tecnicismos. El cliente es dueño de negocio, no desarrollador.

## Evidence on Hand

- Código completo del wizard en `wizard-crm/src/App.jsx`.
- Backend con endpoint /api/setup funcional en `Panel-CRM-PRO/server/src/nucleo/rutas.js`.
- Prueba exitosa local: wizard → Docker container → credenciales generadas.
- Sin logotipo oficial, sin paleta definida más allá del violeta por defecto.
- Sin testimonios, capturas de pantalla de producción ni datos reales de clientes.

## Product Principles

1. **Cero fricción técnica**: el distribuidor no toca configuración; el wizard hace todo.
2. **Una sola oportunidad**: el wizard se usa una vez; cada decisión de diseño debe maximizar el completado en esa única sesión.
3. **Confianza como producto**: la apariencia profesional del wizard eleva la percepción del CRM entero antes de que el cliente lo vea.
4. **Mínimo necesario**: pedir solo los datos imprescindibles para arrancar; nada que se pueda rellenar después.
5. **Portable por marca**: el distribuidor puede blanquear el nombre y color; el wizard no debe atarse a una identidad fija.
