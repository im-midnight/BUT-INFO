// =====================================================================
// PLAN DU SITE : à lancer après avoir ajouté ou renommé une page
//
//   node outils/plan-du-site.mjs
//
// À partir des tableaux `matieres` et `pages` de assets/js/script.js, il réécrit :
//   1. sitemap.xml                 toutes les pages indexables, pour Google
//   2. pages/site/plan.html        le plan du site : un lien vers chaque page
//   3. la liste des matières dans index.html (la copie lue par Google avant le JS)
//
// Aucune dépendance : Node 18 ou plus suffit. Les pages avec
// <meta name="robots" content="noindex"> sont laissées de côté.
// La date de chaque page (lastmod) est celle de son dernier commit git.
// =====================================================================

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const RACINE = fileURLToPath(new URL("..", import.meta.url)); // marche aussi sous Windows
const URL_SITE = "https://butinfo-iutnantes.vercel.app/";
const lire = (f) => readFileSync(join(RACINE, f), "utf8");
const ecrire = (f, texte) => writeFileSync(join(RACINE, f), texte);
const aujourdhui = new Date().toISOString().slice(0, 10);

// ── 1. Données : on exécute script.js avec un faux `document` ─────────
const bac = { document: { addEventListener() {} } };
vm.runInNewContext(lire("assets/js/script.js") + "\n;this.M = matieres; this.P = pages;", bac);
const matieres = bac.M;
const pages = bac.P;

// ── Outils ────────────────────────────────────────────────────────────
const echapper = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const urlDe = (lien) => URL_SITE + (lien === "index.html" ? "" : encodeURI(lien));
const indexable = (lien) => existsSync(join(RACINE, lien)) && !/<meta name="robots" content="[^"]*noindex/.test(lire(lien));

function toutesLesPagesHtml(dossier = RACINE) {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (nom.startsWith(".") || nom === "node_modules" || nom === "outils") return [];
    if (statSync(chemin).isDirectory()) return toutesLesPagesHtml(chemin);
    return nom.endsWith(".html") ? [relative(RACINE, chemin).split(sep).join("/")] : [];
  });
}

// Date du dernier commit du fichier, sinon celle du sitemap actuel, sinon aujourd'hui
const anciennesDates = Object.fromEntries(
  [...(existsSync(join(RACINE, "sitemap.xml")) ? lire("sitemap.xml") : "").matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)]
    .map(([, loc, date]) => [decodeURI(loc), date])
);
function dateDe(lien) {
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs", "--", lien], { cwd: RACINE, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    if (d) return d;
  } catch { /* pas de git : on garde la date connue */ }
  return anciennesDates[decodeURI(urlDe(lien))] || aujourdhui;
}

// ── 2. Ordre des pages : accueil, puis chaque matière et ses pages ────
const ordre = ["index.html", "pages/site/plan.html"];
for (const m of matieres) {
  ordre.push(m.lien);
  pages.filter((p) => p.matiere === m.id).forEach((p) => ordre.push(p.lien));
}
// Pages indexables qui ne sont dans aucun tableau (pages du site, oublis…)
const horsTableaux = toutesLesPagesHtml().filter(
  (f) => !ordre.includes(f) && f !== "404.html" && !/^google[0-9a-f]+\.html$/.test(f)
);
const aIndexer = [...new Set([...ordre, ...horsTableaux])].filter((l) => l === "pages/site/plan.html" || indexable(l));

const manquantes = [...matieres.map((m) => m.lien), ...pages.map((p) => p.lien)].filter((l) => !existsSync(join(RACINE, l)));
if (manquantes.length) console.warn("⚠ Pages de script.js introuvables :\n  " + manquantes.join("\n  "));
const oubliees = horsTableaux.filter((l) => indexable(l) && !l.startsWith("pages/site/"));
if (oubliees.length) console.warn("⚠ Pages qui ne sont pas dans script.js (ni recherche, ni fil d'Ariane) :\n  " + oubliees.join("\n  "));

// ── 3. Plan du site (pages/site/plan.html) ────────────────────────────
function listeMatiere(m) {
  const sesPages = pages.filter((p) => p.matiere === m.id && existsSync(join(RACINE, p.lien)));
  const connues = new Set(sesPages.map((p) => p.lien));
  // Une page dont le parent n'existe pas est rangée au premier niveau
  const parentDe = (p) => (p.parent && connues.has(p.parent) ? p.parent : "");
  const enfants = (parent) => sesPages.filter((p) => parentDe(p) === parent);
  const lien = (p) => `<a href="../../${encodeURI(p.lien)}">${echapper(p.titre)}</a>`;
  const branche = (parent, retrait) => {
    const liste = enfants(parent);
    if (!liste.length) return "";
    const items = liste.map((p) => {
      const sous = p.sommaire ? branche(p.lien, retrait + "  ") : "";
      return `${retrait}  <li>${lien(p)}${sous ? "\n" + sous + retrait + "  " : ""}</li>\n`;
    }).join("");
    return `${retrait}<ul>\n${items}${retrait}</ul>\n`;
  };
  return branche("", "      ");
}

const sections = matieres.map((m) => {
  const [, code = "", nom = m.titre] = m.titre.match(/^(R\d+)\s*-\s*(.*)$/) || [];
  const liste = listeMatiere(m);
  return `    <section class="loi-card">
      <h2><a href="../../${encodeURI(m.lien)}">${echapper(code)} - ${echapper(nom)}</a></h2>
      <p>${echapper(m.description)}</p>
${liste || "      <p>Pas encore de page pour cette matière.</p>\n"}    </section>`;
}).join("\n\n");

const descriptionPlan = "Toutes les pages du site BUT Info Nantes, matière par matière : cours, TD et TP de 2e année du BUT Informatique de l'IUT de Nantes.";
const plan = `<!DOCTYPE html>
<html lang="fr">
<head>
  <!-- Page générée par outils/plan-du-site.mjs : ne pas la modifier à la main. -->
  <script defer src="https://cloud.umami.is/script.js" data-website-id="3f672217-240f-4800-ab25-eefe876d87b1"></script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Plan du site | BUT Info Nantes</title>
  <meta name="description" content="${descriptionPlan}">
  <link rel="canonical" href="${URL_SITE}pages/site/plan.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="BUT INFO2">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:title" content="Plan du site">
  <meta property="og:description" content="${descriptionPlan}">
  <meta property="og:url" content="${URL_SITE}pages/site/plan.html">
  <meta property="og:image" content="${URL_SITE}assets/img/partage.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#2563eb">
  <link rel="icon" href="../../assets/img/favicon.ico" sizes="48x48">
  <link rel="icon" href="../../assets/img/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../../assets/img/apple-touch-icon.png">
  <link rel="manifest" href="../../assets/site.webmanifest">

  <link rel="stylesheet" href="../../assets/css/themes.css">
  <link rel="stylesheet" href="../../assets/css/style.css">
  <script>
    // Thème posé tout de suite pour éviter un flash de couleur ; le reste de site.js est en defer.
    // Clé et valeurs par défaut : les mêmes que DEFAUT dans assets/js/site.js.
    (function () { var r = { theme: "bleu", mode: "clair", hc: false, syntaxe: true }; try { Object.assign(r, JSON.parse(localStorage.getItem("butinfo-reglages") || "{}")); } catch (e) {} var h = document.documentElement; h.dataset.theme = r.theme; h.dataset.mode = r.mode; h.dataset.syntaxe = r.syntaxe ? "on" : "off"; if (r.hc) h.dataset.hc = "on"; })();
  </script>
  <script src="../../assets/js/site.js" defer></script>
  <script src="../../assets/js/script.js" defer></script>
  <style>
    .plan ul { margin: 0.4rem 0 0; }
    .plan ul ul { margin-top: 0.3rem; }
    .plan h2 a { color: inherit; text-decoration: none; }
    .plan h2 a:hover { text-decoration: underline; }
  </style>
  <script type="application/ld+json">
  {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "BUT INFO2", "item": "${URL_SITE}"}, {"@type": "ListItem", "position": 2, "name": "Plan du site", "item": "${URL_SITE}pages/site/plan.html"}]}
  </script>
</head>
<body>

  <h1>Plan du site</h1>
  <p class="consigne">Toutes les pages du site, matière par matière. Pour chercher une notion précise, utilise la recherche de l'<a href="../../index.html">accueil</a>.</p>

  <div class="plan">
${sections}
  </div>

</body>
</html>
`;
ecrire("pages/site/plan.html", plan);

// ── 4. Sitemap ────────────────────────────────────────────────────────
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  aIndexer.map((l) => `  <url><loc>${echapper(urlDe(l))}</loc><lastmod>${l === "pages/site/plan.html" ? aujourdhui : dateDe(l)}</lastmod></url>\n`).join("") +
  `</urlset>\n`;
ecrire("sitemap.xml", sitemap);

// ── 5. Liste des matières dans index.html (copie pour Google) ─────────
const cartes = matieres.map((m) => {
  const [, code = "", nom = m.titre] = m.titre.match(/^(R\d+)\s*-\s*(.*)$/) || [];
  const n = pages.filter((p) => p.matiere === m.id && !p.sommaire).length;
  return `      <li><a class="${n ? "carte" : "carte carte--vide"}" id="matiere-${m.id}" href="${encodeURI(m.lien)}"><span class="carte__code">${echapper(code)}</span><h2 class="carte__titre">${echapper(nom)}</h2><p class="carte__texte">${echapper(m.description)}</p><span class="carte__compte">${n ? `${n} page${n > 1 ? "s" : ""}` : ""}</span></a></li>`;
}).join("\n");
const accueil = lire("index.html");
const nouvelAccueil = accueil.replace(/(<ul class="grille" id="liste-matieres">\n)[\s\S]*?(\n    <\/ul>)/, `$1${cartes}$2`);
if (nouvelAccueil === accueil && !accueil.includes(cartes)) console.warn("⚠ Liste des matières introuvable dans index.html");
ecrire("index.html", nouvelAccueil);

console.log(`✓ ${aIndexer.length} pages dans sitemap.xml, plan du site et accueil mis à jour.`);
