# CLAUDE.md — Site GradiRunning

Page de présentation et de téléchargement de l'app Android GradiRunning, hébergée sur GitHub Pages (`https://joubz.github.io/gradirunning/`). Site statique : HTML, CSS et un tout petit JavaScript.

## Source de vérité

- **`SPEC.md` décrit le site tel qu'il doit être.** Lis-le avant toute tâche.
- **Toute évolution du code met à jour `SPEC.md` dans le même commit.** Code et SPEC ne doivent jamais diverger.
- Si la SPEC est ambiguë, incomplète ou contradictoire : **pose la question avant de coder**, ne devine pas. Une fois la réponse obtenue, inscris la décision dans `SPEC.md`.
- Les points marqués **(à valider)** dans la SPEC ne se codent pas avant mon accord.
- Ne rien ajouter qui ne soit pas dans la SPEC (pas de section, d'animation ou de bibliothèque « bonus »). Les idées se proposent, puis vont dans la SPEC après accord.
- Les textes du site (§4 de la SPEC) sont définitifs : les reprendre mot pour mot, sans les réécrire.

## Façon de travailler

- Avancer **une étape à la fois**, dans l'ordre du §7 de la SPEC. Ne pas anticiper les étapes suivantes.
- À la fin de chaque étape :
  1. vérifier qu'aucun chemin ne commence par `/` (le site est servi dans `/gradirunning/`) et que la console du navigateur n'affiche aucune erreur ;
  2. résumer ce qui a été fait ;
  3. lister ce que je dois **vérifier moi-même** (dans le navigateur, en mode mobile, et sur mon téléphone une fois en ligne).

## Git

- Travailler **uniquement sur la branche `site-v1`**. **Ne jamais commiter sur `main`** : chaque push sur `main` met le site en ligne.
- **Commit après chaque étape terminée.**
- **Ne jamais push sans que je le demande.**
- Messages de commit en anglais, courts, à l'impératif (ex. : `Add French page structure`).
- **Ne jamais commiter d'APK**, ni aucun fichier de l'app Android : l'APK est uniquement dans les Releases GitHub.
- Ne jamais créer, modifier ou supprimer une Release : c'est moi qui les publie.

## Règles du code

- **Code, noms de classes et commentaires en anglais.** Textes du site en français (`index.html`) et en anglais (`en/index.html`).
- **Pas de framework, pas de bibliothèque, pas d'étape de build, pas de `package.json`, pas de `node_modules`.**
- **Aucune requête vers un autre site** que l'API GitHub (version) et le lien de téléchargement : pas de Google Fonts, pas de CDN, pas d'analytics, pas de cookies, pas de `localStorage`.
- La page doit marcher **sans JavaScript**.
- Couleurs uniquement en variables CSS en tête de `style.css` (§3.1). **Règle du jaune** (§3.2) : un seul bouton en jaune plein par écran.
- **Tous les chemins relatifs** (§5.2).
- Typographie française : espaces insécables (§3.3).
- Accessibilité et performance selon les cibles du §5.4 : elles priment sur un effet visuel.

## Skills

Installés dans ce dépôt (`.claude/skills/`) ou en plugins. Rôle de chacun :

| Skill | Quand l'utiliser |
|---|---|
| `caveman` | Style de tes réponses dans le chat (voir plus bas). |
| `ponytail` | En permanence : la solution la plus simple qui respecte la SPEC, le moins de code possible. Ne jamais l'utiliser pour retirer une exigence de la SPEC (accessibilité, SEO, langues). |
| `impeccable` | Mise en forme (étape 2) et critique du design (étape 7), **dans le cadre de la charte du §3** : il ne change ni les couleurs, ni la règle du jaune, ni les textes. |
| `frontend-design` | Direction visuelle à l'étape 2, en complément d'`impeccable`. En cas de désaccord entre les deux, la charte du §3 tranche, puis `impeccable`. |
| `web-quality-audit` (et les skills `performance`, `core-web-vitals`, `accessibility`, `seo`, `best-practices` du même pack) | Normes Google (Lighthouse, Core Web Vitals) : à l'étape 7, et à chaque fois qu'une étape touche aux performances, à l'accessibilité ou au SEO. |
| `graphify` | Seulement si je le demande. Le site est trop petit pour en avoir besoin. |

## Style des réponses : mode caveman

Réponds-moi en **mode caveman** pendant toute la session (skill `caveman`, s'il est installé ; sinon applique ces règles) :

- La réponse d'abord, puis la raison, puis l'étape suivante. Pas de politesses, pas d'annonce de ce que tu vas faire, pas de récapitulatif final.
- Phrases courtes, mots simples, en **français**. Ne jamais supprimer une négation (« ne pas », « jamais », « seulement »).
- Code, commandes, chemins, chiffres et messages d'erreur : **recopiés à l'identique**.
- Pendant une suite d'actions : une ligne au début, une ligne par changement de phase, une ligne de résultat.

Repasse en **phrases complètes et normales** pour :
- les **questions** que tu me poses et les choix que tu me proposes ;
- les avertissements et les actions irréversibles ;
- la liste de ce que je dois **vérifier moi-même** à la fin d'une étape ;
- tout ce qui est écrit dans des fichiers : **HTML, CSS, JS, commentaires, commits, `SPEC.md`, README, pull requests**. Ces textes restent rédigés normalement.

Si je dis « stop caveman » ou « mode normal », reprends un style normal.

## Voir le site en local

- Ouvrir `index.html` dans le navigateur (double-clic), ou avec l'extension Live Server de VS Code.
- Tester en largeur téléphone : outils de développement de Chrome (F12), mode appareil, 360 × 740.
- Lighthouse : outils de développement de Chrome → onglet Lighthouse, mode Mobile. Les scores définitifs se mesurent sur la version en ligne.
