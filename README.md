# Cuidarte, sin extremos

Una web de prueba para una marca personal de nutrición, bienestar y autocuidado. Está hecha con Next.js, TypeScript y Tailwind CSS: un conjunto sencillo, rápido y muy compatible con Vercel.

## Antes de empezar

Instala **Node.js 20 o superior** desde [nodejs.org](https://nodejs.org/). Después, cierra y abre de nuevo la terminal.

## Probar la web en tu computadora

Desde la carpeta del proyecto, ejecuta:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador. Para crear una versión de producción y comprobar que todo está correcto:

```bash
npm run build
```

## Personalizarla

El contenido principal está en `app/page.tsx`. Busca `[TU NOMBRE]` y reemplázalo por tu nombre. Ahí también puedes modificar textos, artículos de ejemplo y enlaces a redes sociales.

Los colores y tipografías están definidos en `tailwind.config.ts` y `app/globals.css`.

> Por ahora el formulario de newsletter es visual: todavía no guarda correos. Cuando estés lista, se puede conectar a una plataforma como Mailchimp, Kit o Brevo.

## Subir a GitHub

1. Crea un repositorio nuevo y vacío en GitHub, por ejemplo `cuidarte-sin-extremos`.
2. En esta carpeta abre una terminal y ejecuta los siguientes comandos (cambia la URL por la de tu repositorio):

```bash
git init
git add .
git commit -m "Primera versión de la web"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/cuidarte-sin-extremos.git
git push -u origin main
```

## Desplegar en Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Selecciona **Add New → Project** y elige el repositorio que acabas de subir.
3. Vercel detectará Next.js automáticamente. Haz clic en **Deploy**.

Cada vez que hagas cambios, repite `git add .`, crea un nuevo commit y ejecuta `git push`. Vercel publicará la actualización automáticamente.
