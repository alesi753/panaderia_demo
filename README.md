# Panadería La Espiga (sitio de ejemplo)

Landing para un negocio de barrio **ficticio** de Bahía Blanca. Demo de portfolio.

## Qué hace

- Botón "Pedir por WhatsApp" con mensaje ya escrito, también por producto.
- Productos y precios desde `data/productos.json`, agrupados por categoría. Las fotos están en `public/fotos` y se asignan en `lib/fotos.ts`.
- Cartel "Abierto" / "Cerrado" calculado con la hora de Argentina.
- Mapa de OpenStreetMap, sin clave de API.
- Formulario de pedidos validado con Zod (navegador y servidor), campo trampa contra bots, límite de envíos por IP y mail con Resend.
- SEO: metadatos, imagen para compartir, datos de negocio local, sitemap y robots.

Stack: Next.js (App Router), TypeScript, Tailwind CSS, Zod, Resend y Vitest.

## Correrlo en tu máquina

Necesitás Node.js 22.12 o más nuevo (LTS). Los comandos van dentro de esta carpeta.

Windows (PowerShell):

```powershell
npm ci
Copy-Item .env.example .env.local
notepad .env.local
npm run dev
```

Linux y macOS:

```bash
npm ci
cp .env.example .env.local
nano .env.local
npm run dev
```

Abrí http://localhost:3000.

Comprobaciones:

```bash
npm test
npm run typecheck
npm run build
```

## Variables de entorno

| Variable | Para qué | Si falta |
|---|---|---|
| `RESEND_API_KEY` | Clave de Resend | El formulario avisa que se pida por WhatsApp |
| `CONTACT_EMAIL` | Quién recibe los pedidos | Igual que arriba |
| `RESEND_FROM` | Remitente propio (con dominio verificado) | Usa `onboarding@resend.dev` |
| `NEXT_PUBLIC_WHATSAPP` | Número con código de país, solo dígitos | WhatsApp deja elegir el contacto |
| `NEXT_PUBLIC_CONTACT_URL` | Tu link en el cartel de demo (`https://` o `mailto:`) | No se muestra "Contactame" |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio | Usa la que informa Vercel |
| `NEXT_PUBLIC_VIDEO_URL` | Video de la automatización (`https://`) | Se oculta el botón |
| `NEXT_PUBLIC_REPO_URL` | Repo de la automatización (`https://`) | Se oculta el botón |

Las `NEXT_PUBLIC_*` se ven en el navegador y se fijan al compilar: si las cambiás en Vercel, hacé **Redeploy**. Nunca pongas una clave en una de ellas.

Con el remitente de prueba, Resend solo entrega a la dirección de tu propia cuenta: poné esa en `CONTACT_EMAIL`.

## Publicar en Vercel

1. Creá un repo vacío en GitHub (sin README) y subí esta carpeta, que ya trae el historial de commits:
   ```powershell
   git remote add origin https://github.com/alesi753/panaderia_demo.git
   git push -u origin main
   ```
2. En Vercel: **Add New → Project** e importá el repo. Detecta Next.js solo.
3. Antes de **Deploy**, cargá las variables en **Environment Variables**.
4. Elegí un nombre de proyecto prolijo, por ejemplo `panaderia-demo-alejo`.

El plan Hobby de Vercel es para uso personal o no comercial: sirve para la demo, no para el sitio de un cliente que paga.

## Cambiar precios y horarios

- `data/productos.json`: nombre, descripción, categoría, precio y unidad.
- `data/negocio.json`: nombre, frase, dirección, coordenadas y horarios (`[["07:00","13:00"]]`; `[]` es cerrado).

Se pueden editar desde la web de GitHub. Si un dato queda mal escrito, el build falla y sigue publicada la versión anterior.

## Límites de la demo

- El límite de envíos vive en la memoria de cada instancia: frena abusos casuales, no un ataque. Para un cliente real, usar un almacén compartido.
- No tiene base de datos: cada pedido es solo un mail.
