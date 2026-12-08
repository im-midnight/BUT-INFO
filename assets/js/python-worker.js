// =====================================================================
// PYTHON-WORKER.JS : exécute le Python des pages d'entraînement
//
// Lancé par assets/js/editeur-python.js, seulement au premier clic sur
// « Exécuter » ou « Vérifier ». Il télécharge Pyodide (Python compilé en
// WebAssembly) depuis cdn.jsdelivr.net, le même CDN que MathJax, puis le
// navigateur le garde en cache.
//
// Le code tourne dans ce worker, pas dans la page : une boucle infinie ne
// bloque pas le site, et le bouton « Arrêter » coupe simplement le worker.
//
// Messages reçus  : { id, code, tests }      (tests : code Python ou null)
//                    { precharger: true }   (charge Python sans rien lancer)
// Messages envoyés : { type: "pret" }
//                    { type: "sortie", id, texte, erreur }
//                    { type: "fin", id, erreur, resultats }
//                    { type: "echec", message }
// =====================================================================

const VERSION_PYODIDE = "0.29.3";
const BASE = `https://cdn.jsdelivr.net/pyodide/v${VERSION_PYODIDE}/full/`;
const LIMITE_SORTIE = 200000; // caractères affichés au plus par exécution

// Code Python chargé une fois : lance le code de l'élève, formate les
// erreurs en français avec les numéros de ligne de SON code, puis
// passe les tests de l'exercice.
const HARNAIS = String.raw`
import json, linecache, sys, traceback

_NOM = "<ton code>"

def _formater(e):
    if isinstance(e, SyntaxError) and e.filename == _NOM:
        texte = f"Ligne {e.lineno} : {type(e).__name__} : {e.msg}"
        if e.text and e.text.strip():
            texte += "\n    " + e.text.strip()
        return texte
    lignes = []
    for f in traceback.extract_tb(e.__traceback__):
        if f.filename != _NOM:
            continue
        ou = "le programme" if f.name == "<module>" else f.name + "()"
        lignes.append(f"Ligne {f.lineno}, dans {ou} :\n    {(f.line or '').strip()}")
    lignes.append(f"{type(e).__name__} : {e}")
    return "\n".join(lignes)

_RES = []

def _ajouter(desc, ok, detail=""):
    _RES.append({"desc": desc, "ok": bool(ok), "detail": detail})

def egal(desc, calcul, attendu):
    try:
        obtenu = calcul()
    except NameError as e:
        _ajouter(desc, False, f"{e} : vérifie le nom de ta fonction")
        return
    except Exception as e:
        detail = f"erreur pendant le test : {type(e).__name__} : {e}"
        if "NoneType" in str(e):
            detail += " (ta fonction renvoie None : il manque un return ?)"
        _ajouter(desc, False, detail)
        return
    if obtenu == attendu:
        _ajouter(desc, True)
    else:
        detail = f"attendu {attendu!r}, obtenu {obtenu!r}"
        if len(detail) > 400:
            detail = detail[:400] + "…"
        _ajouter(desc, False, detail)

def _lancer(src, tests):
    _RES.clear()
    linecache.cache[_NOM] = (len(src), None, src.splitlines(True), _NOM)
    ns = {"__name__": "__main__"}
    erreur = None
    try:
        exec(compile(src, _NOM, "exec"), ns)
    except SystemExit:
        pass
    except BaseException as e:
        erreur = _formater(e)
    resultats = None
    if tests is not None and erreur is None:
        ns["egal"] = egal
        try:
            exec(compile(tests, "<tests>", "exec"), ns)
        except BaseException as e:
            _ajouter("les tests n'ont pas pu se lancer", False, f"{type(e).__name__} : {e}")
        resultats = list(_RES)
    sys.stdout.flush()
    sys.stderr.flush()
    return json.dumps({"erreur": erreur, "resultats": resultats})
`;

let chargement = null;
let idCourant = 0;
let envoye = 0;

function sortie(texte, erreur) {
  if (envoye > LIMITE_SORTIE) return;
  envoye += texte.length + 1;
  if (envoye > LIMITE_SORTIE) {
    postMessage({ type: "sortie", id: idCourant, texte: "… (sortie trop longue, la suite n'est pas affichée)\n", erreur: true });
    return;
  }
  postMessage({ type: "sortie", id: idCourant, texte: texte + "\n", erreur });
}

function charger() {
  if (!chargement) {
    chargement = (async () => {
      importScripts(BASE + "pyodide.js");
      const py = await loadPyodide({ indexURL: BASE });
      py.setStdout({ batched: (t) => sortie(t, false) });
      py.setStderr({ batched: (t) => sortie(t, true) });
      try {
        py.setStdin({ error: true }); // input() lève une erreur au lieu de bloquer
      } catch { /* anciennes versions : on garde le comportement par défaut */ }
      py.runPython(HARNAIS);
      postMessage({ type: "pret" });
      return py;
    })().catch((e) => {
      chargement = null;
      throw e;
    });
  }
  return chargement;
}

onmessage = async ({ data }) => {
  // Préchargement : la page charge Python dès qu'on commence à écrire
  if (data.precharger) {
    charger().catch((e) => postMessage({ type: "echec", message: String((e && e.message) || e) }));
    return;
  }
  let py;
  try {
    py = await charger();
  } catch (e) {
    postMessage({ type: "echec", message: String((e && e.message) || e) });
    return;
  }
  idCourant = data.id;
  envoye = 0;
  const lancer = py.globals.get("_lancer");
  try {
    const res = JSON.parse(lancer(data.code, data.tests ?? null));
    postMessage({ type: "fin", id: data.id, erreur: res.erreur, resultats: res.resultats });
  } catch (e) {
    postMessage({ type: "fin", id: data.id, erreur: String((e && e.message) || e), resultats: null });
  } finally {
    lancer.destroy();
  }
};

