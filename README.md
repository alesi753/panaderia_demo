# Panadería La Espiga (sitio de ejemplo)

Landing para una panadería de barrio **ficticia** de Bahía Blanca: muestra precios, horarios y ubicación, y recibe pedidos por WhatsApp o por formulario. Es una demo de portfolio.

![Portada del sitio](docs/captura.png)

[Video de la demo](https://youtu.be/VPqGmmFnzzA)

## Qué hace

- Botón "Pedir por WhatsApp" con el mensaje ya escrito, también por producto.
- Lista de precios agrupada por categoría, desde `data/productos.json`.
- Cartel "Abierto" / "Cerrado" calculado con la hora de Argentina.
- Mapa de OpenStreetMap, sin clave de API.
- Formulario de pedidos validado en el navegador y en el servidor, con campo trampa contra bots, límite de envíos por IP y aviso por mail.
- Metadatos, imagen para compartir, datos de negocio local, sitemap y robots para buscadores.

## Tecnologías

Next.js (App Router), React, TypeScript, Tailwind CSS, Zod, Resend y Vitest.

## Requisitos

- Node.js 22.12 o más nuevo, con npm.
- Git.
- Opcional: cuenta de [Resend](https://resend.com) para que el formulario mande mails.
- Opcional: cuenta de [Vercel](https://vercel.com) para publicarlo.

## Instalación y uso local

1. Bajar el proyecto:

   ```bash
   git clone https://github.com/alesi753/panaderia_demo.git
   cd panaderia_demo
   ```

2. Instalar las dependencias:

   ```bash
   npm ci
   ```

3. Crear el archivo de variables. En Windows (PowerShell):

   ```powershell
   Copy-Item .env.example .env.local
   notepad .env.local
   ```

   En Linux y macOS:

   ```bash
   cp .env.example .env.local
   nano .env.local
   ```

4. Arrancar:

   ```bash
   npm run dev
   ```

5. Abrir http://localhost:3000.

El sitio funciona con todas las variables vacías. Solo el envío del formulario necesita Resend.

## Variables de entorno

Ninguna es obligatoria para verlo en tu máquina.

| Variable | Para qué | De dónde sale | Si falta |
|---|---|---|---|
| `RESEND_API_KEY` | Clave para mandar mails | https://resend.com/api-keys | El formulario avisa que se pida por WhatsApp |
| `CONTACT_EMAIL` | Quién recibe los pedidos | Tu mail | Igual que arriba |
| `RESEND_FROM` | Remitente propio | Un dominio verificado en Resend | Usa `onboarding@resend.dev` |
| `NEXT_PUBLIC_WHATSAPP` | Número que recibe los mensajes: código de país, solo dígitos | El WhatsApp del negocio | WhatsApp deja elegir el contacto |
| `NEXT_PUBLIC_CONTACT_URL` | Link "Contactame" del pie (`https://` o `mailto:`) | Tu perfil o mail | No se muestra |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio | Tu dominio | Usa la que informa Vercel |
| `NEXT_PUBLIC_VIDEO_URL` | Video de la automatización (`https://`) | Donde esté subido | Se oculta el botón |
| `NEXT_PUBLIC_REPO_URL` | Repo de la automatización (`https://`) | GitHub | Se oculta el botón |

Las `NEXT_PUBLIC_*` se ven en el navegador: nunca pongas una clave en ellas.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo, con recarga al guardar |
| `npm run build` | Compila para producción |
| `npm start` | Sirve lo compilado (antes correr `npm run build`) |
| `npm test` | Corre los tests |
| `npm run typecheck` | Revisa los tipos de TypeScript |

## Estructura del proyecto

```
app/            páginas, estilos, SEO y la API de pedidos (api/pedido)
components/     lista de precios, cartel de horario y formulario
data/           datos del negocio y productos, editables
lib/            horarios, validación, límite de envíos, links y fotos
public/fotos/   fotos del sitio
tests/          tests de la API, los horarios y la validación
docs/           captura para este README
```

## Cambiar el contenido

- **Precios y productos:** `data/productos.json` (nombre, descripción, categoría, precio y unidad).
- **Datos y horarios:** `data/negocio.json`. Los horarios van como `[["07:00","13:00"]]`; `[]` es cerrado.
- **Fotos:** reemplazá los archivos de `public/fotos` y actualizá el texto alternativo y los créditos en `lib/fotos.ts`. Una categoría nueva sin foto se muestra solo con la lista.

Si un dato queda mal escrito, el build falla y en Vercel sigue publicada la versión anterior.

## Deploy en Vercel

1. En Vercel: **Add New → Project** e importar el repo. Detecta Next.js solo.
2. Antes de **Deploy**, cargar las variables en **Environment Variables**.
3. Tocar **Deploy**.

Si cambiás una variable `NEXT_PUBLIC_*`, hacé **Redeploy**: se fijan al compilar.

El plan Hobby de Vercel es para uso personal o no comercial: sirve para la demo, no para el sitio de un cliente que paga.

## Problemas comunes

| Qué pasa | Por qué | Qué hacer |
|---|---|---|
| El formulario responde "El envío por mail no está configurado" | Falta `RESEND_API_KEY` o `CONTACT_EMAIL` | Completarlas en `.env.local` y volver a arrancar |
| Resend no entrega el mail | El remitente de prueba solo entrega a la dirección de tu cuenta | Poner esa en `CONTACT_EMAIL` o verificar un dominio |
| El build falla después de editar `data/` | Un precio u horario no cumple el formato | Leer el mensaje del build: dice qué campo está mal |
| Aparece un `AGENTS.md` en la raíz | Lo genera Next.js al trabajar en local | No subirlo si no lo usás |

## Límites de la demo

- El límite de envíos vive en la memoria de cada instancia: frena abusos casuales, no un ataque. Para un cliente real, usar un almacén compartido.
- No tiene base de datos: cada pedido es solo un mail.

## Créditos, autor y licencia

- Diseño y desarrollo: Alejo Simos.
- Fotos de muestra: [Unsplash](https://unsplash.com/license). Los autores están en el pie del sitio y en `lib/fotos.ts`.
- Licencia: TODO: falta elegir una. Sin archivo `LICENSE`, el código queda con todos los derechos reservados.
