# Entre Cracks 2027 · Presentación interactiva

Presentación web institucional y comercial de la **tercera edición de Entre Cracks** (organiza Demon Trail).
Next.js 14 (App Router) · React · TypeScript · Tailwind · GSAP + ScrollTrigger · Lenis · Three.js / React Three Fiber / Drei · Lucide.

> Todo lo mostrado como objetivo (600 asistentes, 10 panelistas, stands, sede, fecha) es **planeación, no compromiso confirmado**.
> Nada aparece como confirmado, ni hay testimonios, logotipos o cifras inventadas: lo que falta se muestra como "por anunciar / por definir" con placeholders.

## Arranque

```bash
npm install
cp .env.example .env.local   # completa lo que necesites
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción
npm run lint                 # chequeo de tipos
```

## Estructura

```
app/page.tsx                 # ensambla los 10 capítulos
app/api/contact/route.ts     # formulario → webhook (sin webhook = 503, NO simula éxito)
app/interno/page.tsx         # modo interno (servidor)
middleware.ts                # auth HTTP Basic para /interno
data/site.ts                 # ★ FUENTE CENTRAL PÚBLICA (todo lo editable)
lib/internal-data.ts         # ★ datos confidenciales, "server-only"
lib/auth.ts                  # validación de credenciales (servidor)
components/chapters/Ch01…Ch10
components/three/            # HeroSculpture, ScaleBlocks, VenueScene, Safe3D (fallback sin WebGL)
components/PresentationProvider.tsx   # Lenis, modos, teclado, hash, fullscreen
public/images|logos|videos|models     # carpetas para tus recursos
```

## Cómo actualizar contenido (solo `data/site.ts`)

| Qué | Dónde |
|---|---|
| Fecha, ciudad, horario, textos clave | `event`, `founder` |
| Logotipos de marca, video/foto del hero | `brand` |
| Contacto (correo, WhatsApp, Instagram, Facebook, LinkedIn, TikTok, sitio, agenda, QR) | `contact` |
| Métricas históricas | `historicMetrics`; pon `validated: true` o `showHistoricMetricsAsValidated = true` al confirmarlas; `showHistoricMetrics = false` para ocultarlas |
| Metas 2027 | `editionGoals` |
| Fotos/videos por edición | `pastEditions[i].photos / video` |
| Galería a pantalla completa | `gallery` |
| Participaciones (Jalisco Tech Week…) | `specialParticipations` |
| Testimonios (solo reales) | `testimonials` (vacío = no se muestra) |
| Publicaciones Instagram/LinkedIn | `socialPosts` |
| Logotipos de aliados | `logos` con `group` y `authorized: true` |
| Sedes candidatas | `venues` (todo `null` = "Por definir") |
| Panelistas | `panelists`: cambia `status` a `"confirmado"` y llena `name`, `photo`, `role`, `company`, `industry`, `bio`, `social`. Habilita la ficha emergente |
| Programa público | `agenda` |
| Modalidades de colaboración | `collabOptions` |

### Logotipos y fotos: carga automática (no hay que registrarlos uno por uno)

`npm run dev` y `npm run build` ejecutan `scripts/sync-assets.mjs`, que lee las carpetas y genera `data/assets.generated.json`.

| Carpeta | Efecto |
|---|---|
| `public/logos/participants/` | Carrusel de logos del capítulo 3 ("han sido parte de Entre Cracks"). El contador se calcula solo |
| `public/logos/historical-partners/` | Grupo "Aliados históricos" (aparecen pestañas si hay más de un grupo) |
| `public/logos/confirmed-sponsors/` | Grupo "Aliados confirmados 2027" |
| `public/logos/brand/` | Logotipos de marca (Entre Cracks, 3ra edición, Demon Trail) |
| `public/images/events/first-edition/` y `second-edition/` | Fotos por edición, galería y fotos de los capítulos 2 y 8 |

- **Agregar un logo** = soltar el PNG/SVG en la carpeta. **Moverlo de grupo** = cambiarlo de carpeta. **Quitarlo** = borrarlo, o renombrarlo con `_` al inicio (se ignora).
- Nombre visible del logo: `public/logos/names.json` (`"archivo-sin-extension": "Nombre"`). Sin entrada, se deduce del nombre del archivo.
- Texto alternativo de las fotos: `public/images/events/captions.json`.
- Un logo en esas carpetas se muestra como autorizado: **coloca ahí solo los que tengas confirmados**.

### Reemplazar recursos
- **Fotos**: copia a `public/images/events/first-edition/`, `second-edition/`, `panelists/`, `venues/`, `testimonials/` y referencia `"/images/…"` en `data/site.ts`.
- **Logotipos**: `public/logos/historical-partners/` o `confirmed-sponsors/` (SVG/PNG con fondo transparente). Se muestran monocromáticos y recuperan color al pasar el cursor.
- **Video del hero**: `public/videos/hero.mp4` (≤ 8 MB, 1080p, sin audio, H.264) + `brand.heroVideo` y `brand.heroPoster`.
- **Modelos 3D**: la escena usa geometría procedural. Para sustituir por GLB, coloca el archivo en `public/models/` y usa `useGLTF("/models/archivo.glb")` de `@react-three/drei` en `HeroSculpture.tsx` (escultura) o `VenueScene.tsx` (zonas). Comprime con `gltf-transform` / Draco.

## Navegación

- **Modo exploración**: scroll libre con Lenis (se desactiva con `prefers-reduced-motion`). `J`/`K` o `1–9, 0` saltan de capítulo.
- **Modo presentación** (botón superior o tecla `P`): pantalla completa y snap suave por capítulo; `↑ ↓ ← → Espacio` avanzan; `Esc` sale.
- URL con ancla por capítulo: `/#panelistas`, `/#alianzas`, etc. Menú lateral, progreso, anterior/siguiente y botón de contacto permanente.
- Ninguna animación bloquea el scroll.

## Modo interno (real, en servidor)

`/interno` está protegido por **middleware con HTTP Basic** y vuelve a validar dentro de la página.
Los datos viven en `lib/internal-data.ts`, que importa `server-only`: si un componente cliente lo importa, el build falla. **No se incluye en el JS que recibe un visitante.**

- Define `INTERNAL_USER` e `INTERNAL_PASSWORD` para habilitarlo.
- Sin esas variables, `/interno` responde **404** (módulo deshabilitado).
- Incluye presupuesto, ingresos, punto de equilibrio, precios, tarifas, paquetes, prospectos, sedes, honorarios, calendario (dic 2026–jun 2027), producción, riesgos y tareas — todo en blanco/"por definir" hasta que lo llenes.
- Recomendado: contraseña larga y única; para equipos grandes migra a Auth.js / Clerk / Vercel Password Protection.

## Variables de entorno

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública (Open Graph) |
| `NEXT_PUBLIC_INDEXABLE` | `true` para permitir indexación (por defecto `noindex`) |
| `CONTACT_WEBHOOK_URL` | Destino JSON del formulario (Zapier, Make, n8n, Formspree, propio) |
| `CONTACT_WEBHOOK_SECRET` | Opcional, se envía como `Authorization: Bearer` |
| `INTERNAL_USER` / `INTERNAL_PASSWORD` | Habilitan `/interno` |

Sin `CONTACT_WEBHOOK_URL` el formulario informa que **no está conectado** y no simula envío. Carga JSON: `nombre, empresa, cargo, correo, modalidad, mensaje, consentimiento, source, at`. Incluye honeypot anti-spam.

## Despliegue en Vercel

1. Sube el repo a GitHub e impórtalo en Vercel (framework Next.js detectado; `vercel.json` incluido).
2. Agrega las variables de entorno en *Settings → Environment Variables*.
3. Deploy. Asigna dominio propio si lo deseas.

## Rendimiento y accesibilidad

- 3D con `dynamic import` (sin SSR), carga al acercarse al viewport, `frameloop="never"` fuera de pantalla, DPR limitado, geometrías procedurales e instanciadas.
- Fallbacks estáticos sin WebGL; `prefers-reduced-motion`; navegación por teclado; roles/aria en tabs y diálogos; imágenes con `alt` y `loading="lazy"`.
- **Branding:** tipografía Open Sans Bold (paquete local `@fontsource/open-sans`, sin depender de Google), texto blanco, logotipo solo tipográfico "ENTRE CRACKS" y acentos azules solo en elementos gráficos. Para cambiar de fuente, edita las variables `--font-*` en `app/globals.css` y los imports de `app/layout.tsx`.

## Pendiente de tu parte

Fotos/videos reales, logotipos autorizados, datos de contacto, nombres y características de las dos sedes, panelistas confirmados, cifras históricas validadas, precios y paquetes (en `/interno`), modelos GLB opcionales, y el backend/webhook del formulario.

## Rutas por perfil y panelistas

- `/` general · `/panelistas` · `/patrocinadores` · `/alianzas` · `/expositores`. Orden y capítulos de cada ruta en `data/profiles.ts`.
  El selector de perfil (arriba a la izquierda; en móvil, dentro del menú) conserva el capítulo actual y el modo presentación.
- Contenido para panelistas (título, beneficios, formato, hospitalidad, agenda, voces anteriores, CTA): `data/panelist-program.ts`.
  Los beneficios y la hospitalidad se muestran como sujetos a acuerdo; nada de honorarios en el código público.
- Voces anteriores: agrega entradas reales en `pastVoices` con `authorized: true`. Si no hay, se muestran solo fotos reales de las ediciones.
- Escenario 3D conceptual (`components/three/StageScene.tsx`): vista general, panelista y público; esquema 2D si no hay WebGL.

## Invitaciones privadas

1. `npm run invitacion -- "Nombre Apellido"` imprime el enlace `/invitacion/<token>` (token de 256 bits, no predecible) y el bloque JSON con **solo el hash**.
2. Pega el bloque en la variable `INVITATIONS_JSON` (arreglo; recomendado, no va a git) y completa trayectoria, mensaje, razones y conversación con información real.
3. Validación en servidor (`lib/invitations.ts`, `server-only`), comparación en tiempo constante, 404 idéntico para token inválido, inexistente o vencido (`expiresAt`).
4. Sin indexación: `noindex` en metadatos, `X-Robots-Tag`, `Cache-Control: no-store`, `robots.txt` y sin listado público.
5. La foto solo aparece con `photoAuthorized: true`. No hay honorarios ni datos de negociación en el esquema de invitación.
