# Página de «Medellín: No Way Out»

Página web del juego. No usa librerías ni hay que compilarla.

- `index.html`, `estilo.css`, `pagina.js`: la página.
- `privacidad.html`: la política de privacidad que pide Google Play.
- `pagina.js` empieza con `PRUEBA` y `PLAY`: los enlaces que cambian el botón de descarga.
- `wrangler.jsonc` y `.assetsignore`: le dicen a Cloudflare qué publicar.

Cada cambio que llega a `main` lo publica Cloudflare solo.
