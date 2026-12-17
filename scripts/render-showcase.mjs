import { createRequire } from "node:module";
import { readFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const require = createRequire(
  process.env.PLAYWRIGHT_PACKAGE_JSON ??
    new URL("../package.json", import.meta.url),
);
const { chromium } = require("@playwright/test");
const root = new URL("../", import.meta.url);

// Colores de las landings actuales: fondo casi negro y un acento por app.
const projects = [
  {
    id: "ascension",
    icon: "ascension",
    name: "ASCENSION",
    label: "Ascension",
    accent: "#5ab6cc",
    title: "Deja de adivinar.<br><em>Empieza a progresar.</em>",
    description:
      "Entreno, comidas, peso y pasos en una sola app. Y un espacio de entrenador para seguir a cada alumno semana a semana.",
    tags: ["Spring Boot", "PostgreSQL", "Passkeys", "Gemini", "IndexedDB", "PWA"],
    url: "ASCENSION.RACLOS.ES",
    screens: ["ascension-dashboard", "ascension-coach", "ascension-workout"],
  },
  {
    id: "loopdeck",
    icon: "loopdeck",
    name: "LOOPDECK",
    label: "LoopDeck",
    accent: "#48b4c4",
    title: "Deja de empollar.<br><em>Empieza a recordar.</em>",
    description:
      "Flashcards, apuntes y tests. Cada tarjeta vuelve justo antes de que la olvides, con repetición espaciada FSRS-5 y tutor con IA.",
    tags: ["Spring Boot", "PostgreSQL", "FSRS-5", "Gemini", "TypeScript", "PWA"],
    url: "LOOPDECK.RACLOS.ES",
    screens: ["loopdeck-decks", "loopdeck-hub", "loopdeck-study"],
  },
  {
    id: "porrapp",
    icon: "porrapp",
    name: "PORRAPP",
    label: "PorrApp",
    accent: "#f5b324",
    title: "Tu liga.<br>Tus reglas.<br><em>Cada jornada cuenta.</em>",
    description:
      "Porras de LaLiga, el Mundial y UFC, y ligas de póker con reloj de ciegas. Clasificaciones en directo y cuadros hasta la final.",
    tags: ["Spring Boot", "PostgreSQL", "WebSocket", "TypeScript", "PWA", "Docker"],
    url: "PORRAPP.APP",
    screens: ["porrapp-league", "porrapp-mundial", "porrapp-poker"],
  },
  {
    id: "portfolio-tracker",
    icon: "portfolio",
    name: "PORTFOLIO TRACKER",
    label: "Portfolio Tracker",
    accent: "#3ac8b4",
    title: "Ponle precio a<br><em>tus próximas compras.</em>",
    description:
      "Acciones, ETF y fondos con hasta tres precios de compra por valor. Gráficas de velas, cartera desde tus operaciones y renta con lotes FIFO.",
    tags: ["Spring Boot", "PostgreSQL", "TanStack Query", "FIFO", "Web Push", "PWA"],
    layout: "desktop",
    url: "CARTERA.RACLOS.ES",
    screens: ["portfolio-watchlist", "portfolio-chart"],
  },
];
const data = async (path) =>
  `data:image/png;base64,${(await readFile(new URL(path, root))).toString("base64")}`;
const screen = (name) => data(`projects/screens/${name}.png`);
const icon = (name) => data(`projects/icons/${name}.png`);

const fonts =
  '<link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">';
const style = `<style>
*{box-sizing:border-box}html,body{margin:0;overflow:hidden}
body{font-family:Inter,sans-serif;background:#0b0c0f;color:#f3f4f6}
.card{width:1600px;height:800px;position:relative;overflow:hidden;background:radial-gradient(ellipse 60% 70% at 78% 45%,color-mix(in oklch,var(--accent) 16%,transparent),transparent 70%),#0b0c0f}
.copy{position:absolute;left:76px;top:92px;width:640px}
.brand{display:flex;align-items:center;gap:18px;margin:0 0 34px}
.brand img{width:64px;height:64px;border-radius:15px;box-shadow:0 0 0 1px #ffffff26}
.brand p{margin:0;font-size:15px;font-weight:800;letter-spacing:3px;color:#9aa0aa}
.brand p b{display:block;font-family:Anton,sans-serif;font-weight:400;font-size:30px;letter-spacing:1px;color:#fff}
h1{font-family:Anton,sans-serif;font-size:66px;font-weight:400;line-height:1.1;text-transform:uppercase;margin:0 0 26px;color:#fff}
em{font-style:normal;color:var(--accent)}
.description{max-width:600px;font-size:23px;line-height:1.55;color:#b9bec8;margin:0 0 30px}
.tags{display:flex;gap:10px;flex-wrap:wrap;max-width:620px}
.tags span{padding:9px 16px;border:1px solid #ffffff2e;border-radius:28px;background:#ffffff0a;font-size:16px;font-weight:600;color:#e5e7eb}
.phones{position:absolute;left:770px;top:66px;width:790px;height:690px}
.phone{position:absolute;top:56px;width:280px;aspect-ratio:402/874;padding:8px;border-radius:40px;background:#000;box-shadow:0 0 0 1.5px #ffffff2e,0 40px 70px -20px #000}
.phone img{display:block;width:100%;height:100%;border-radius:32px;object-fit:cover;object-position:top}
.phone:nth-child(1){left:0;transform:rotate(-7deg);z-index:1}
.phone:nth-child(2){left:255px;top:0;z-index:3}
.phone:nth-child(3){left:510px;transform:rotate(7deg);z-index:2}
.windows{position:absolute;left:760px;top:70px;width:800px;height:680px}
.window{position:absolute;width:660px;aspect-ratio:16/10;padding:7px;border-radius:16px;background:#000;box-shadow:0 0 0 1.5px #ffffff2e,0 40px 70px -20px #000}
.window img{display:block;width:100%;height:100%;border-radius:10px;object-fit:cover;object-position:top left}
.window:nth-child(1){left:0;top:20px;z-index:1}
.window:nth-child(2){left:140px;top:260px;z-index:2}
.foot{position:absolute;left:78px;bottom:34px;margin:0;font-size:13px;font-weight:600;letter-spacing:1.5px;color:#8b919c}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-right:10px;vertical-align:1px}
/* Banner del perfil e imagen social: el lenguaje de portfolio.raclos.es (grafito y amarillo). */
.banner{--accent:#fbbf24;background:radial-gradient(ellipse 55% 75% at 82% 50%,#fbbf2424,transparent 70%),#14161b}
.banner .copy{top:110px;width:800px}
.eyebrow{margin:0 0 30px;font-size:18px;font-weight:800;letter-spacing:3px;color:var(--accent)}
.banner h1{font-size:80px;line-height:1.06}
.banner .description{font-size:25px;max-width:700px}
.apps{display:flex;gap:14px;flex-wrap:wrap}
.apps span{display:flex;align-items:center;gap:10px;padding:7px 16px 7px 7px;border-radius:14px;background:#ffffff0d;box-shadow:0 0 0 1px #ffffff21;font-size:17px;font-weight:700}
.apps img{width:34px;height:34px;border-radius:9px}
.fan{position:absolute;left:880px;top:90px;width:680px;height:640px}
.fan .phone{width:230px;top:40px}
.fan .phone:nth-child(1){left:0;top:90px;transform:rotate(-10deg);z-index:1}
.fan .phone:nth-child(2){left:150px;top:30px;transform:rotate(-3deg);z-index:2}
.fan .phone:nth-child(3){left:300px;top:20px;transform:rotate(4deg);z-index:3}
.fan .phone:nth-child(4){left:450px;top:80px;transform:rotate(11deg);z-index:4}
/* LinkedIn, 1584 × 396: la foto de perfil tapa el cuarto inferior izquierdo, así que el texto empieza más a la derecha. */
.li{--accent:#fbbf24;width:1584px;height:396px;position:relative;overflow:hidden;background:radial-gradient(ellipse 45% 110% at 85% 60%,#fbbf242e,transparent 70%),#14161b}
.li .copy{left:430px;top:54px;width:660px}
.li .eyebrow{margin:0 0 14px;font-size:14px;letter-spacing:2.6px}
.li h1{font-size:58px;line-height:1.02;margin:0 0 20px}
.li .apps{gap:9px}.li .apps span{font-size:13.5px;padding:5px 12px 5px 5px;border-radius:11px}.li .apps img{width:26px;height:26px;border-radius:7px}
.li .foot{left:430px;bottom:22px;font-size:12px}
.li .fan{left:1110px;top:30px;width:460px;height:400px}
.li .fan .phone{width:150px;padding:5px;border-radius:26px}
.li .fan .phone img{border-radius:21px}
.li .fan .phone:nth-child(1){left:0;top:72px}
.li .fan .phone:nth-child(2){left:98px;top:30px}
.li .fan .phone:nth-child(3){left:196px;top:18px}
.li .fan .phone:nth-child(4){left:294px;top:60px}
</style>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ deviceScaleFactor: 1.6, viewport: { width: 1600, height: 800 } });
  async function capture(html, paths, { width = 1600, height = 800 } = {}) {
    await page.setViewportSize({ width, height });
    await page.setContent(
      `<!doctype html><html lang="es"><head><meta charset="utf-8">${fonts}${style}</head><body>${html}</body></html>`,
    );
    await page.evaluate(async () => {
      await Promise.all(["64px Anton", "700 16px Inter", "400 16px Inter"].map((f) => document.fonts.load(f)));
      await document.fonts.ready;
      await Promise.all([...document.images].map((img) => img.decode()));
    });
    if (!(await page.evaluate(() => document.fonts.check("64px Anton") && document.fonts.check("700 16px Inter"))))
      throw new Error("Fonts not loaded");
    const overflow = await page
      .locator(".copy")
      .evaluate((el, h) => el.getBoundingClientRect().bottom > h - 45, height);
    if (overflow) throw new Error(`Copy overflows ${paths[0]}`);
    for (const path of paths) {
      await mkdir(new URL(".", new URL(path, root)), { recursive: true });
      await page.screenshot({ path: fileURLToPath(new URL(path, root)), type: "jpeg", quality: 90 });
      console.log(`Rendered ${path}`);
    }
  }
  for (const p of projects) {
    const images = await Promise.all(p.screens.map(screen));
    const desktop = p.layout === "desktop";
    await capture(
      `<main class="card" style="--accent:${p.accent}"><div class="copy"><div class="brand"><img src="${await icon(p.icon)}" alt=""><p><b>${p.name}</b>JAVA 21 + REACT 19</p></div><h1>${p.title}</h1><p class="description">${p.description}</p><div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div></div><div class="${desktop ? "windows" : "phones"}">${images.map((src) => `<div class="${desktop ? "window" : "phone"}"><img src="${src}" alt=""></div>`).join("")}</div><p class="foot"><span class="dot"></span>RACLOSDEV · ${p.url} · DEMO SIN REGISTRO</p></main>`,
      [`projects/${p.id}.jpg`],
    );
  }
  const chips = (
    await Promise.all(projects.map(async (p) => `<span><img src="${await icon(p.icon)}" alt="">${p.label}</span>`))
  ).join("");
  const fan = (
    await Promise.all(
      ["ascension-coach", "porrapp-mundial", "loopdeck-decks", "portfolio-mobile"].map(
        async (s) => `<div class="phone"><img src="${await screen(s)}" alt=""></div>`,
      ),
    )
  ).join("");
  // Banner del perfil de GitHub; la misma imagen sirve de imagen social (og:image) del portfolio.
  await capture(
    `<main class="card banner"><div class="copy"><p class="eyebrow">CARLOS SANZ TOMERO · BACKEND SOFTWARE ENGINEER</p><h1>Diseño sistemas.<br><em>Construyo productos.</em></h1><p class="description">Java y Spring Boot. Cuatro apps en producción que puedes probar sin registro, con el código abierto.</p><div class="apps">${chips}</div></div><div class="fan">${fan}</div><p class="foot"><span class="dot"></span>PORTFOLIO.RACLOS.ES · JAVA · SPRING BOOT · POSTGRESQL · REACT</p></main>`,
    ["banner.jpg", "social/social.jpg"],
  );
  // Fondo del perfil de LinkedIn.
  await capture(
    `<main class="li"><div class="copy"><p class="eyebrow">CARLOS SANZ TOMERO · BACKEND SOFTWARE ENGINEER</p><h1>Backend con Java<br><em>y Spring Boot.</em></h1><div class="apps">${chips}</div></div><div class="fan">${fan}</div><p class="foot"><span class="dot"></span>4 APPS EN PRODUCCIÓN · DEMO SIN REGISTRO · PORTFOLIO.RACLOS.ES</p></main>`,
    ["social/linkedin-banner.jpg"],
    { width: 1584, height: 396 },
  );
} finally {
  await browser.close();
}
