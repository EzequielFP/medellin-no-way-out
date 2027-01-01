# Medellín: No Way Out

![Un sobreviviente de chaqueta roja bajo el viaducto del Metro](img/compartir.jpg)

**El virus bajó con la niebla. Queda un solo Metro por salir.**

Juego de acción y supervivencia para Android, en siete barrios de Medellín hechos con el mapa real de la ciudad. Se juega sin internet, sin anuncios y sin crear una cuenta. Para mayores de 16.

### [Abrir la página del juego](https://medellin-no-way-out.ejferrop.workers.dev/)

El juego está en prueba en Google Play y cualquiera puede entrar, con la misma cuenta de Google en los dos pasos:

1. [Unirse al grupo de probadores](https://groups.google.com/g/medellin-no-way-out).
2. [Aceptar la prueba](https://play.google.com/apps/testing/co.nowayout.medellin) e instalarlo.

## Qué hay en este repositorio

Solo la página web. El código del juego no está aquí. No usa librerías ni hay que compilarla.

- `index.html`, `estilo.css`, `pagina.js`: la página.
- `privacidad.html`: la política de privacidad del juego.
- `pagina.js` empieza con `PRUEBA`, `GRUPO` y `PLAY`: los enlaces de los botones.
- `wrangler.jsonc` y `.assetsignore`: le dicen a Cloudflare qué publicar.

Cada cambio que llega a `main` lo publica Cloudflare solo.

## Créditos

Ciudad: GeoMedellín, Distrito Especial de Ciencia, Tecnología e Innovación de Medellín, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), con cambios. Calles y lugares: © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Fachadas del centro: fotos de gjbustamo (Mapillary), modificadas, CC BY-SA 4.0. Las ilustraciones y los videos de los barrios se hicieron con ayuda de inteligencia artificial.

Es un proyecto independiente, sin relación con la Alcaldía de Medellín ni con el Metro.
