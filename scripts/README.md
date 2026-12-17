# Composiciones del perfil

Las portadas combinan capturas reales con tipografía y marcos HTML/CSS, con el fondo oscuro y el color de acento de la landing de cada app: tres móviles por proyecto y, en Portfolio Tracker, dos ventanas de escritorio (`layout: "desktop"`). No recrean la interfaz mediante IA. `projects/screens` contiene las capturas de origen y `projects/icons` los iconos actuales de cada app. El mismo script genera `banner.jpg` (cabecera del perfil), `social/social.jpg` (imagen social de portfolio.raclos.es) y `social/linkedin-banner.jpg` (fondo del perfil de LinkedIn, 1584 × 396 a escala 1,6).

Con Node.js y Chromium de Playwright instalados:

```bash
npm install --no-save --package-lock=false @playwright/test
npx playwright install chromium
node scripts/render-showcase.mjs
```

Si Playwright está instalado en otro proyecto, `PLAYWRIGHT_PACKAGE_JSON` puede apuntar a su `package.json`. El render requiere acceso a Google Fonts y comprueba que Anton e Inter estén cargadas antes de generar JPEG de 2560 × 1280. Los textos y pantallas de cada composición se definen en el script.

Para actualizar: regenera primero las capturas desde cada aplicación, sustituye las fuentes de `projects/screens`, ejecuta el render y copia cada portada a `docs/screenshots/hero.jpg` de su repositorio. Revisa el resultado visual y las afirmaciones del texto antes de publicarlo. Todas las capturas salen de la demo pública de cada app (`/demo`), con sus datos y fotos de ejemplo, en un móvil de 402 × 874 a escala 3 (Portfolio Tracker, también en escritorio a 1440 × 900).
