// =====================================================================
// EDITEUR-PYTHON.JS : zone d'entraînement des pages « À connaître » (R309)
//
// Chaque <section class="entrainement"> de la page devient un petit
// éditeur façon VS Code : coloration, numéros de ligne, indentation
// automatique, raccourcis, puis un terminal qui affiche le résultat.
// Le Python tourne dans assets/js/python-worker.js (Pyodide), chargé
// seulement quand on commence à écrire ou qu'on clique sur « Exécuter ».
//
// Dans le HTML de la section :
//   data-id="r309-ex1"          clé de sauvegarde dans le navigateur
//   data-fichier="exercice1.py" nom affiché dans l'onglet
//   <script type="text/x-python" class="depart">  code de départ
//   <script type="text/x-python" class="tests">   tests de « Vérifier » (facultatif)
//   <pre class="solution">       (facultatif) corrigé à copier dans l'éditeur
// =====================================================================

(() => {
  const INDENT = "    ";
  const PAIRES = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
  const FERMANTS = new Set([")", "]", "}"]);
  const CLE = "butinfo-entrainement:";
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const ctrl = (e) => (mac ? e.metaKey : e.ctrlKey);

  // ── Python : un seul worker pour toute la page ─────────────────────
  const urlWorker = new URL("python-worker.js", document.currentScript.src).href;
  let worker = null;
  let pret = false;
  let ecouteurs = new Set();

  function obtenirWorker() {
    if (!worker) {
      worker = new Worker(urlWorker);
      pret = false;
      worker.onmessage = ({ data }) => {
        if (data.type === "pret") pret = true;
        ecouteurs.forEach((f) => f(data));
      };
      worker.onerror = (e) => {
        e.preventDefault();
        ecouteurs.forEach((f) => f({ type: "echec", message: e.message || "le worker n'a pas démarré" }));
      };
    }
    return worker;
  }

  function couperWorker() {
    if (worker) worker.terminate();
    worker = null;
    pret = false;
  }

  function precharger() {
    if (!worker) obtenirWorker().postMessage({ precharger: true });
  }

  // ── Coloration (même découpage que les blocs de code du site) ──────
  const echapper = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function colorer(texte) {
    const decouper = typeof ButInfo !== "undefined" && ButInfo.decouper; // site.js, chargé avant
    if (!decouper) return echapper(texte);
    let html = "";
    let pos = 0;
    for (const [a, b, classe] of decouper(texte, "python")) {
      html += echapper(texte.slice(pos, a)) + `<span class="${classe}">${echapper(texte.slice(a, b))}</span>`;
      pos = b;
    }
    return html + echapper(texte.slice(pos));
  }

  // ── Aide sur les erreurs les plus courantes ───────────────────────
  const AIDES_ERREURS = [
    [/IndentationError|TabError/, "Les lignes d'un même bloc doivent avoir le même décalage (4 espaces). Utilise Tab et Maj+Tab pour décaler."],
    [/SyntaxError.*(expected ':'|':' expected)/, "Il manque les deux-points « : » à la fin d'une ligne def, if, for, while ou else."],
    [/SyntaxError.*(never closed|unmatched|was not closed)/, "Une parenthèse, un crochet ou un guillemet n'est pas refermé."],
    [/SyntaxError/, "Python n'arrive pas à lire la ligne indiquée : regarde les parenthèses, les deux-points et l'orthographe des mots-clés."],
    [/NameError/, "Ce nom n'existe pas encore : faute de frappe, variable utilisée avant d'être créée, ou fonction pas encore écrite."],
    [/NoneType/, "Une valeur vaut None : souvent une fonction qui ne fait pas de return (ou qui contient encore pass)."],
    [/TypeError.*(str|int).*(str|int)|can only concatenate/, "Tu mélanges du texte et des nombres : convertis avec int(…) ou str(…)."],
    [/TypeError/, "Une opération reçoit un type qu'elle ne sait pas gérer : vérifie le type de chaque valeur avec print(type(x))."],
    [/IndexError/, "Tu lis une case qui n'existe pas : pour une liste de longueur n, les indices vont de 0 à n − 1."],
    [/KeyError/, "Cette clé n'est pas dans le dictionnaire : vérifie avec « if cle in dico » avant de la lire."],
    [/ZeroDivisionError/, "Division ou modulo par 0 : regarde la valeur du diviseur avant le calcul."],
    [/RecursionError/, "La fonction s'appelle elle-même sans fin : il manque un cas d'arrêt."],
    [/EOFError|input\(\)/, "input() ne marche pas ici : écris directement la valeur dans le code."],
    [/ValueError/, "La valeur n'a pas la bonne forme pour cette opération (par exemple int(\"abc\"))."],
  ];

  function aideErreur(message) {
    const trouve = AIDES_ERREURS.find(([motif]) => motif.test(message));
    return trouve ? trouve[1] : "";
  }

  // ── Un éditeur par section ─────────────────────────────────────────
  document.querySelectorAll(".entrainement").forEach((section, numero) => {
    const depart = (section.querySelector(".depart")?.textContent || "").replace(/^\n/, "").replace(/\s+$/, "") + "\n";
    const tests = section.querySelector(".tests")?.textContent || null;
    const solution = section.querySelector(".solution");
    const suivant = section.dataset.suivant || "";
    const cle = CLE + (section.dataset.id || location.pathname);
    const idAide = `aide-clavier-${numero + 1}`;

    const lire = () => {
      try { return localStorage.getItem(cle); } catch { return null; }
    };
    const garder = (texte) => {
      try {
        if (texte === depart) localStorage.removeItem(cle);
        else localStorage.setItem(cle, texte);
        return true;
      } catch { return false; }
    };

    const ide = document.createElement("div");
    ide.className = "ide";
    ide.innerHTML = `
      <div class="ide__onglets">
        <span class="ide__onglet"><span class="ide__icone" aria-hidden="true">py</span><span class="ide__fichier"></span><span class="ide__modifie" hidden aria-hidden="true">●</span></span>
        <span class="ide__sauve" aria-live="polite"></span>
      </div>
      <div class="ide__corps">
        <div class="ide__numeros" aria-hidden="true"></div>
        <div class="ide__zone">
          <div class="ide__ligne" aria-hidden="true"></div>
          <div class="ide__couleurs" aria-hidden="true"></div>
          <textarea class="ide__saisie" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"
            aria-label="Ton code Python" aria-describedby="${idAide}"></textarea>
        </div>
      </div>
      <div class="ide__statut">
        <span class="ide__position">Ln 1, Col 1</span>
        <span>Espaces : 4</span>
        <span>Python 3</span>
      </div>`;
    ide.querySelector(".ide__fichier").textContent = section.dataset.fichier || "exercice.py";

    const actions = document.createElement("div");
    actions.className = "ide__actions";
    actions.innerHTML = `
      <button type="button" class="ide__btn ide__btn--principal" data-action="executer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg><span>Exécuter</span></button>
      ${tests ? `<button type="button" class="ide__btn ide__btn--verifier" data-action="verifier">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Vérifier ma réponse</span></button>` : ""}
      <button type="button" class="ide__btn ide__btn--arreter" data-action="arreter" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/></svg><span>Arrêter</span></button>
      <button type="button" class="ide__btn" data-action="reinitialiser">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4.5H9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Réinitialiser</span></button>
      ${solution ? `<button type="button" class="ide__btn" data-action="solution">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>Mettre le corrigé</span></button>` : ""}
      <span class="ide__raccourci">${mac ? "⌘" : "Ctrl"} + Entrée pour exécuter</span>`;

    const terminal = document.createElement("div");
    terminal.className = "ide__terminal";
    terminal.innerHTML = `
      <div class="ide__terminal-titre"><span>Terminal</span>
        <button type="button" class="ide__effacer" data-action="effacer">Effacer</button></div>
      <div class="ide__sortie" role="log" aria-live="polite" tabindex="0" aria-label="Résultat de ton code"></div>
      <div class="ide__resultats" aria-live="polite" hidden></div>`;

    const aideClavier = document.createElement("details");
    aideClavier.className = "ide__aide";
    aideClavier.id = idAide;
    aideClavier.innerHTML = `
      <summary>Raccourcis de l'éditeur</summary>
      <ul>
        <li><kbd>Tab</kbd> / <kbd>Maj</kbd> + <kbd>Tab</kbd> : décaler la ligne (ou les lignes sélectionnées) de 4 espaces</li>
        <li><kbd>Entrée</kbd> : garde le décalage, et l'augmente après un « : »</li>
        <li><kbd>${mac ? "⌘" : "Ctrl"}</kbd> + <kbd>Entrée</kbd> : exécuter${tests ? `, et avec <kbd>Maj</kbd> en plus : vérifier` : ""}</li>
        <li><kbd>${mac ? "⌘" : "Ctrl"}</kbd> + <kbd>/</kbd> : mettre en commentaire ou l'enlever</li>
        <li><kbd>Alt</kbd> + <kbd>↑</kbd> / <kbd>↓</kbd> : monter ou descendre la ligne</li>
        <li><kbd>${mac ? "⌘" : "Ctrl"}</kbd> + <kbd>Z</kbd> : annuler, même après « Réinitialiser »</li>
        <li><kbd>Échap</kbd> puis <kbd>Tab</kbd> : sortir de l'éditeur au clavier</li>
      </ul>
      <p>Ton code est gardé dans ce navigateur : tu le retrouves en revenant sur la page.</p>`;

    const place = section.querySelector(".ide-place") || section;
    place.append(ide, actions, terminal, aideClavier);
    section.querySelector(".sans-js")?.remove();

    const saisie = ide.querySelector(".ide__saisie");
    const couleurs = ide.querySelector(".ide__couleurs");
    const numeros = ide.querySelector(".ide__numeros");
    const ligneActive = ide.querySelector(".ide__ligne");
    const position = ide.querySelector(".ide__position");
    const modifie = ide.querySelector(".ide__modifie");
    const sauve = ide.querySelector(".ide__sauve");
    const sortieEl = terminal.querySelector(".ide__sortie");
    const resultatsEl = terminal.querySelector(".ide__resultats");
    const bouton = (nom) => actions.querySelector(`[data-action="${nom}"]`);

    saisie.value = lire() ?? depart;

    // ── Affichage ────────────────────────────────────────────────────
    let nbLignes = 0;
    function rendre() {
      const texte = saisie.value;
      couleurs.innerHTML = colorer(texte) + "\n ";
      const n = texte.split("\n").length;
      if (n !== nbLignes) {
        nbLignes = n;
        numeros.textContent = Array.from({ length: n }, (_, i) => i + 1).join("\n");
        ajusterHauteur();
      }
      modifie.hidden = texte === depart;
      curseur();
    }

    function ajusterHauteur() {
      const style = getComputedStyle(saisie);
      const hl = parseFloat(style.lineHeight) || 20;
      const pad = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      const voulu = Math.max(12, Math.min(nbLignes + 2, 32)) * hl + pad;
      ide.style.setProperty("--hauteur", `${Math.round(voulu)}px`);
    }

    function curseur() {
      const avant = saisie.value.slice(0, saisie.selectionStart);
      const ligne = avant.split("\n").length;
      const col = avant.length - avant.lastIndexOf("\n");
      position.textContent = `Ln ${ligne}, Col ${col}`;
      ide.style.setProperty("--ligne", ligne - 1);
      const actif = numeros.dataset.actif;
      if (actif !== String(ligne)) numeros.dataset.actif = ligne;
      synchroniser();
    }

    function synchroniser() {
      couleurs.style.transform = `translate(${-saisie.scrollLeft}px, ${-saisie.scrollTop}px)`;
      ligneActive.style.transform = `translateY(${-saisie.scrollTop}px)`;
      numeros.scrollTop = saisie.scrollTop;
    }

    let minuteur = null;
    function enregistrerPlusTard() {
      clearTimeout(minuteur);
      minuteur = setTimeout(() => {
        sauve.textContent = garder(saisie.value) && saisie.value !== depart ? "Enregistré dans ton navigateur" : "";
      }, 500);
    }

    saisie.addEventListener("input", () => {
      rendre();
      enregistrerPlusTard();
      precharger();
    });
    saisie.addEventListener("scroll", synchroniser);
    saisie.addEventListener("click", curseur);
    saisie.addEventListener("keyup", curseur);
    saisie.addEventListener("focus", () => ide.classList.add("ide--focus"));
    saisie.addEventListener("blur", () => ide.classList.remove("ide--focus"));
    document.addEventListener("selectionchange", () => {
      if (document.activeElement === saisie) curseur();
    });

    // ── Édition (en gardant l'historique Ctrl+Z du navigateur) ───────
    function remplacer(debut, fin, texte, selDebut, selFin) {
      saisie.focus();
      saisie.setSelectionRange(debut, fin);
      let ok = false;
      try { ok = document.execCommand("insertText", false, texte); } catch { ok = false; }
      if (!ok || saisie.value.slice(debut, debut + texte.length) !== texte) {
        saisie.setRangeText(texte, debut, fin, "end");
        saisie.dispatchEvent(new Event("input"));
      }
      const a = selDebut ?? debut + texte.length;
      saisie.setSelectionRange(a, selFin ?? a);
    }

    // Lignes touchées par la sélection : [début de la 1re ligne, fin de la dernière]
    function lignesSelection() {
      const v = saisie.value;
      const s = saisie.selectionStart;
      let e = saisie.selectionEnd;
      if (e > s && v[e - 1] === "\n") e--;
      const debut = v.lastIndexOf("\n", s - 1) + 1;
      let fin = v.indexOf("\n", e);
      if (fin === -1) fin = v.length;
      return [debut, fin];
    }

    function decaler(sens) {
      const v = saisie.value;
      const s = saisie.selectionStart;
      const e = saisie.selectionEnd;
      const [debut, fin] = lignesSelection();
      const lignes = v.slice(debut, fin).split("\n");
      let gainPremiere = 0;
      let total = 0;
      const nouvelles = lignes.map((l, i) => {
        let r;
        if (sens > 0) r = l.trim() === "" && lignes.length > 1 ? l : INDENT + l;
        else r = l.replace(/^ {1,4}/, "");
        if (i === 0) gainPremiere = r.length - l.length;
        total += r.length - l.length;
        return r;
      });
      remplacer(debut, fin, nouvelles.join("\n"),
        Math.max(debut, s + gainPremiere), Math.max(debut, e + total));
    }

    function commenter() {
      const v = saisie.value;
      const [debut, fin] = lignesSelection();
      const lignes = v.slice(debut, fin).split("\n");
      const pleines = lignes.filter((l) => l.trim());
      const tousCommentes = pleines.length && pleines.every((l) => /^\s*#/.test(l));
      const marge = Math.min(...pleines.map((l) => l.match(/^ */)[0].length), Infinity);
      const nouvelles = lignes.map((l) => {
        if (!l.trim()) return l;
        if (tousCommentes) return l.replace(/^(\s*)# ?/, "$1");
        return l.slice(0, marge) + "# " + l.slice(marge);
      });
      const texte = nouvelles.join("\n");
      remplacer(debut, fin, texte, debut, debut + texte.length);
    }

    function deplacerLigne(sens) {
      const v = saisie.value;
      const [debut, fin] = lignesSelection();
      const s = saisie.selectionStart;
      const e = saisie.selectionEnd;
      const bloc = v.slice(debut, fin);
      if (sens < 0) {
        if (debut === 0) return;
        const avant = v.lastIndexOf("\n", debut - 2) + 1;
        const voisine = v.slice(avant, debut - 1);
        remplacer(avant, fin, bloc + "\n" + voisine, s - voisine.length - 1, e - voisine.length - 1);
      } else {
        if (fin >= v.length) return;
        let apres = v.indexOf("\n", fin + 1);
        if (apres === -1) apres = v.length;
        const voisine = v.slice(fin + 1, apres);
        remplacer(debut, apres, voisine + "\n" + bloc, s + voisine.length + 1, e + voisine.length + 1);
      }
    }

    let sortieTab = false;
    saisie.addEventListener("keydown", (e) => {
      const v = saisie.value;
      const s = saisie.selectionStart;
      const fin = saisie.selectionEnd;
      const suivantCar = v[fin] || "";
      const precedent = v[s - 1] || "";

      if (e.key === "Escape") { sortieTab = true; return; }
      if (e.key === "Tab" && sortieTab) { sortieTab = false; return; } // laisse partir le focus
      sortieTab = false;

      if (ctrl(e) && e.key === "Enter") {
        e.preventDefault();
        lancer(e.shiftKey && tests ? "verifier" : "executer");
        return;
      }
      if (ctrl(e) && (e.key === "/" || e.code === "Slash")) { e.preventDefault(); commenter(); return; }
      if (ctrl(e) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        sauve.textContent = garder(v) ? "Enregistré dans ton navigateur" : "Impossible d'enregistrer ici";
        return;
      }
      if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
        e.preventDefault();
        deplacerLigne(e.key === "ArrowUp" ? -1 : 1);
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Tab") {
        e.preventDefault();
        if (e.shiftKey) decaler(-1);
        else if (s !== fin && v.slice(s, fin).includes("\n")) decaler(1);
        else {
          const col = s - (v.lastIndexOf("\n", s - 1) + 1);
          remplacer(s, fin, " ".repeat(4 - (col % 4)));
        }
        return;
      }

      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const debutLigne = v.lastIndexOf("\n", s - 1) + 1;
        const ligne = v.slice(debutLigne, s);
        let marge = ligne.match(/^ */)[0];
        const code = ligne.replace(/#.*$/, "").trimEnd();
        if (/:$/.test(code)) marge += INDENT;
        else if (/^\s*(return|pass|break|continue|raise)\b/.test(ligne)) marge = marge.slice(0, Math.max(0, marge.length - 4));
        if (FERMANTS.has(suivantCar) && PAIRES[precedent] === suivantCar && precedent !== '"' && precedent !== "'") {
          const interieur = marge + INDENT;
          remplacer(s, fin, "\n" + interieur + "\n" + marge, s + 1 + interieur.length);
        } else {
          remplacer(s, fin, "\n" + marge);
        }
        return;
      }

      if (e.key === "Backspace" && s === fin && s > 0) {
        const debutLigne = v.lastIndexOf("\n", s - 1) + 1;
        const avant = v.slice(debutLigne, s);
        if (avant.length && /^ +$/.test(avant)) {
          e.preventDefault();
          const retire = avant.length % 4 || 4;
          remplacer(s - retire, s, "");
          return;
        }
        if (PAIRES[precedent] && PAIRES[precedent] === suivantCar) {
          e.preventDefault();
          remplacer(s - 1, s + 1, "");
          return;
        }
      }

      // Refermer tout seul ( [ { " ' et sauter par-dessus le caractère fermant
      if (e.key.length === 1) {
        const guillemet = e.key === '"' || e.key === "'";
        if (s === fin && suivantCar === e.key && (FERMANTS.has(e.key) || (guillemet && precedent !== "\\"))) {
          e.preventDefault();
          saisie.setSelectionRange(s + 1, s + 1);
          curseur();
          return;
        }
        const ferme = PAIRES[e.key];
        if (ferme) {
          if (s !== fin) {
            e.preventDefault();
            const choix = v.slice(s, fin);
            remplacer(s, fin, e.key + choix + ferme, s + 1, s + 1 + choix.length);
            return;
          }
          const libreApres = !suivantCar || /[\s)\]}:,]/.test(suivantCar);
          if (libreApres && (!guillemet || !/[\w"']/.test(precedent))) {
            e.preventDefault();
            remplacer(s, fin, e.key + ferme, s + 1);
          }
        }
      }
    });

    // ── Terminal ─────────────────────────────────────────────────────
    function ecrire(texte, classe) {
      const span = document.createElement("span");
      if (classe) span.className = classe;
      span.textContent = texte;
      sortieEl.append(span);
      sortieEl.scrollTop = sortieEl.scrollHeight;
      return span;
    }

    function effacer() {
      sortieEl.textContent = "";
      resultatsEl.hidden = true;
      resultatsEl.textContent = "";
    }

    function afficherResultats(resultats) {
      const bons = resultats.filter((r) => r.ok).length;
      const tout = bons === resultats.length;
      resultatsEl.hidden = false;
      resultatsEl.innerHTML = "";
      const bilan = document.createElement("p");
      bilan.className = "ide__bilan " + (tout ? "ide__bilan--ok" : "ide__bilan--ko");
      bilan.textContent = tout
        ? `Tout est bon : ${bons} test${bons > 1 ? "s" : ""} sur ${resultats.length} réussi${bons > 1 ? "s" : ""}.`
        : `${bons} test${bons > 1 ? "s" : ""} réussi${bons > 1 ? "s" : ""} sur ${resultats.length}. Regarde ceux en rouge.`;
      resultatsEl.append(bilan);
      const ul = document.createElement("ul");
      resultats.forEach((r) => {
        const li = document.createElement("li");
        li.className = r.ok ? "ok" : "ko";
        li.innerHTML = `<span class="ide__marque" aria-hidden="true">${r.ok ? "✓" : "✗"}</span><span class="visuellement-cache">${r.ok ? "Réussi : " : "Raté : "}</span>`;
        const desc = document.createElement("span");
        desc.textContent = r.desc;
        li.append(desc);
        if (r.detail) {
          const d = document.createElement("small");
          d.textContent = r.detail;
          li.append(d);
        }
        ul.append(li);
      });
      resultatsEl.append(ul);
      if (tout && suivant) {
        const p = document.createElement("p");
        p.className = "ide__suite";
        p.innerHTML = `Bien joué. <a href="${suivant}">Exercice suivant →</a>`;
        resultatsEl.append(p);
      }
    }

    // ── Exécution ────────────────────────────────────────────────────
    let enCours = null;
    let idLancement = 0;

    function etat(occupe) {
      bouton("executer").disabled = occupe;
      if (bouton("verifier")) bouton("verifier").disabled = occupe;
      bouton("arreter").hidden = !occupe;
      ide.classList.toggle("ide--occupe", occupe);
    }

    function terminer() {
      if (!enCours) return;
      clearInterval(enCours.chrono);
      ecouteurs.delete(enCours.ecoute);
      enCours = null;
      etat(false);
    }

    function lancer(mode) {
      if (enCours) return;
      effacer();
      const id = ++idLancement;
      const avecTests = mode === "verifier" && tests;
      let attente = null;
      if (!pret) attente = ecrire("Chargement de Python… La première fois, il y a environ 10 Mo à télécharger : compte quelques secondes.\n", "ide__info");
      let rienAffiche = true;
      const debut = Date.now();

      const ecoute = (m) => {
        if (m.type === "pret" && attente) {
          attente.textContent = "Python est prêt.\n";
          attente = null;
        }
        if (m.type === "echec") {
          if (attente) attente.remove();
          ecrire(`Python n'a pas pu se charger (${m.message}).\nVérifie ta connexion, ou un bloqueur qui couperait cdn.jsdelivr.net, puis réessaie.\n`, "ide__erreur");
          couperWorker();
          terminer();
        }
        if (m.id !== id) return;
        if (m.type === "sortie") {
          rienAffiche = false;
          ecrire(m.texte, m.erreur ? "ide__erreur" : "");
        }
        if (m.type === "fin") {
          if (attente) { attente.remove(); attente = null; }
          if (m.erreur) {
            ecrire(m.erreur + "\n", "ide__erreur");
            const aide = aideErreur(m.erreur);
            if (aide) ecrire("Astuce : " + aide + "\n", "ide__astuce");
          } else if (rienAffiche && !avecTests) {
            ecrire("Ton code s'est exécuté sans rien afficher. Ajoute des print(…) pour voir tes résultats.\n", "ide__info");
          }
          if (avecTests && m.resultats) afficherResultats(m.resultats);
          if (avecTests && !m.resultats && m.erreur) ecrire("Corrige d'abord cette erreur, puis vérifie à nouveau.\n", "ide__info");
          const duree = ((Date.now() - debut) / 1000).toFixed(1).replace(".", ",");
          ecrire(`\nTerminé en ${duree} s\n`, "ide__fin");
          terminer();
        }
      };

      ecouteurs.add(ecoute);
      enCours = { ecoute, chrono: null };
      etat(true);
      enCours.chrono = setInterval(() => {
        const s = Math.round((Date.now() - debut) / 1000);
        if (pret && s === 8) ecrire(`Ton code tourne depuis ${s} s. Boucle infinie ? Clique sur « Arrêter ».\n`, "ide__astuce");
      }, 1000);
      obtenirWorker().postMessage({ id, code: saisie.value, tests: avecTests ? tests : null });
    }

    function arreter() {
      if (!enCours) return;
      couperWorker();
      ecrire("\nArrêté. Python se relancera au prochain clic sur « Exécuter ».\n", "ide__astuce");
      terminer();
    }

    // ── Boutons ──────────────────────────────────────────────────────
    let confirmation = null;
    function reinitialiser() {
      const b = bouton("reinitialiser");
      if (saisie.value === depart) return;
      if (!confirmation) {
        b.querySelector("span").textContent = "Sûr ? Clique encore";
        b.classList.add("ide__btn--attention");
        confirmation = setTimeout(() => {
          b.querySelector("span").textContent = "Réinitialiser";
          b.classList.remove("ide__btn--attention");
          confirmation = null;
        }, 4000);
        return;
      }
      clearTimeout(confirmation);
      confirmation = null;
      b.querySelector("span").textContent = "Réinitialiser";
      b.classList.remove("ide__btn--attention");
      remplacer(0, saisie.value.length, depart, 0, 0);
      saisie.scrollTop = 0;
      effacer();
      ecrire(`Code de départ remis. ${mac ? "⌘" : "Ctrl"} + Z pour revenir en arrière.\n`, "ide__info");
    }

    function mettreSolution() {
      const texte = solution.textContent.replace(/\s+$/, "") + "\n";
      if (saisie.value === texte) return;
      remplacer(0, saisie.value.length, texte, 0, 0);
      saisie.scrollTop = 0;
      effacer();
      ecrire(`Corrigé copié dans l'éditeur. ${mac ? "⌘" : "Ctrl"} + Z pour retrouver ton code.\n`, "ide__info");
    }

    actions.addEventListener("click", (e) => {
      const b = e.target.closest("[data-action]");
      if (!b) return;
      const action = b.dataset.action;
      if (action === "executer" || action === "verifier") lancer(action);
      if (action === "arreter") arreter();
      if (action === "reinitialiser") reinitialiser();
      if (action === "solution") mettreSolution();
    });
    actions.addEventListener("pointerenter", precharger, { once: true });
    terminal.querySelector("[data-action='effacer']").addEventListener("click", effacer);

    rendre();
    if (lire() !== null) sauve.textContent = "Ton code a été retrouvé";
  });

  // « Cacher le corrigé » : masque la partie corrigé en haut de la page
  document.querySelectorAll("[data-cacher-corrige]").forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", () => {
      const cache = document.body.classList.toggle("corrige-cache");
      b.setAttribute("aria-pressed", String(cache));
      b.textContent = cache ? "Réafficher le corrigé" : "Cacher le corrigé pour m'entraîner";
    });
  });
})();
