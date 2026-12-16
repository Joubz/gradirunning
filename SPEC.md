# SPEC — Site de téléchargement de GradiRunning (v1)

Document de référence pour le développement du site (Claude Code). Le site est une page de présentation qui permet de télécharger l'APK Android de GradiRunning. Code et commentaires en anglais, textes du site en français et en anglais. Cette SPEC décrit le site tel qu'il doit être : toute évolution du code la met à jour dans le même commit.

Rédigée le 06/12/2026. Les points marqués **(à valider)** attendent l'accord de Nathan avant d'être codés.

## 0. Contexte

- **App** : GradiRunning, minuteur d'intervalles pour la course à pied, Android 8 et plus (minSdk 26). Version actuelle 6.0. Code dans un dépôt privé (organisation GradiGang), non publié.
- **Ce dépôt** : `joubz/gradirunning`, public. Il contient **le site et les Releases** (l'APK). Jamais le code de l'app.
- **Hébergement** : GitHub Pages, branche `main`, dossier racine. URL : `https://joubz.github.io/gradirunning/`.
- **Public** : coureurs, du débutant au confirmé, qui arrivent par un lien partagé (amis, réseaux). Ils sont presque tous sur téléphone : **le site est pensé mobile d'abord**.
- **Objectif unique** : comprendre l'app en 30 secondes, puis la télécharger et l'installer sans se bloquer.

## 1. Téléchargement et version

- Le bouton de téléchargement pointe vers le lien permanent de la dernière Release :
  `https://github.com/joubz/gradirunning/releases/latest/download/gradirunning.apk`
  Ce lien ne change jamais : le site n'est pas modifié à chaque nouvelle version.
- Sous le bouton, une ligne d'infos : « Version 6.0 · 4 déc. 2026 · 12 Mo · Android 8 et plus ».
  - Version, date et taille viennent de l'API publique GitHub (`https://api.github.com/repos/joubz/gradirunning/releases/latest` : `tag_name` sans le « v », `published_at`, `size` de l'asset `gradirunning.apk`), appelée une fois au chargement, sans token.
  - Si l'appel échoue (hors ligne, quota de l'API dépassé), la ligne devient « Dernière version · Android 8 et plus ». Aucune erreur affichée.
  - La place de la ligne est réservée dès le départ, pour que la page ne bouge pas quand les infos arrivent (CLS nul).
  - Date au format de la langue de la page (`Intl.DateTimeFormat`), taille arrondie au Mo.
  - Mise en œuvre (étape 4) : `assets/js/release.js` remplace seulement le `<span data-release>` (« Dernière version » par défaut) ; « · Android 8 et plus » reste écrit dans le HTML. Taille en Mo de 10⁶ octets, unité formatée par `Intl.NumberFormat` (« Mo » en français, « MB » en anglais). Espaces insécables dans chaque partie : la ligne ne se coupe qu'aux « · ».
- Un lien secondaire, discret : « Toutes les versions » vers `https://github.com/joubz/gradirunning/releases`.
- Pas de bouton Play Store, pas de QR code en v1.

## 2. Langues

Comme dans l'app : **français et anglais**, avec un drapeau pour passer de l'un à l'autre.

- **Deux pages, deux adresses** (recommandation de Google pour un site multilingue) :
  - français : `/gradirunning/` (`index.html`) ;
  - anglais : `/gradirunning/en/` (`en/index.html`).
- Chaque page déclare sa langue (`<html lang="fr">`, `<html lang="en">`) et l'autre version avec des balises `hreflang` (`fr`, `en`, et `x-default` vers le français).
- **Drapeau** en haut à droite, comme dans les Paramètres de l'app : il montre la langue actuelle (🇫🇷 sur la page française, 🇬🇧 sur la page anglaise). Un tap ouvre l'autre page, au même endroit de la page (même ancre si on est sur une section).
  - C'est un lien, nommé pour les lecteurs d'écran : « Langue : français, toucher pour passer en anglais » / « Language: English, tap to switch to French ».
  - Les drapeaux sont des emojis : rien à charger.
  - Les sections ont les mêmes ancres (en anglais) sur les deux pages : `#preview`, `#features`, `#plans`, `#privacy`, `#install`, `#faq`, `#download`.
  - Garder l'ancre demande quelques lignes de JavaScript (décision du 06/12/2026) : au tap, le lien du drapeau reprend l'ancre actuelle de l'URL. Sans JavaScript, le drapeau ouvre le haut de l'autre page.
  - Mise en œuvre (étape 5) : un seul attribut sur le lien, `onclick="this.hash = location.hash"`, pas de fichier JS en plus.
- Ligne d'infos en anglais : repli « Latest version · Android 8 and later » ; `release.js` donne par exemple « Version 6.0 · Dec 6, 2026 · 10 MB ».
- **Pas de redirection automatique** selon la langue du navigateur (Google la déconseille : elle empêche d'indexer l'autre version). **(à valider)** Option : sur la page française, si le navigateur est en anglais, un petit bandeau « This page is also available in English » avec un lien, fermable. Non prévu par défaut.
- Les textes anglais sont la traduction fidèle des textes français du §4, au même ton (tutoiement → « you », phrases courtes). Termes de l'app repris de son `values-en/strings.xml` : « Session », « Block », « Circuit », « Pace », « Training plan », « Glossary »…

## 3. Charte graphique

Reprise de l'app (SPEC de l'app, §5).

### 3.1 Couleurs

| Rôle | Valeur |
|---|---|
| Fond de page | `#0E0E0E` |
| Jaune (accent) | `#F6BE00` |
| Texte principal | `#EEEEEC` (blanc cassé) |
| Texte secondaire | gris clair (≈ `#A8A8A4`, contraste ≥ 4,5:1 sur le fond) |
| Surfaces (cartes, encadrés) | gris très foncés (≈ `#1A1A1A`, bordure `#2A2A2A`) |

- Thème sombre uniquement (comme l'app), `color-scheme: dark`, `theme-color` `#0E0E0E`.
- Les couleurs sont des variables CSS en tête de `style.css`, et nulle part ailleurs.

### 3.2 Règle du jaune

Comme dans l'app (décision du 21/11/2026) : le jaune doit signaler quelque chose, il n'est pas décoratif.

- **Une seule action en jaune plein par écran** : le bouton « Télécharger l'APK » (texte noir `#0E0E0E` sur jaune). Le bouton répété en bas de page est en contour jaune, pas en jaune plein.
- Jaune aussi pour : les icônes des fonctionnalités, les numéros des étapes d'installation, le soulignement de « RUNNING » dans le logo, le contour au focus clavier.
- **Pas de jaune** pour : les titres de section, les paragraphes, les liens secondaires (« Toutes les versions », GitHub), le pied de page.

### 3.3 Typographie

- Police système, sans police web à télécharger : `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (Roboto sur Android, comme l'app). Le logo graffiti suffit comme marque.
- Tailles fluides (`clamp()`), corps de texte 16 px minimum sur mobile, interligne 1,5.
- **Typographie française** : espace insécable (`&nbsp;` ou fine `&#8239;`) avant « : », « ? », « ! », « ; », dans « 5 km », « 10 semaines », « 7:50 /km », et entre guillemets « ».

### 3.4 Logo et images

Toutes les images sont **déjà prêtes** (préparées le 06/12/2026 à partir de `logo_gradirunning.png`, `logo_icon_gradigang_running.png` et des captures de Nathan), livrées dans `assets-gradirunning.zip` avec la bonne arborescence. Claude Code les utilise telles quelles, sans les régénérer.

- Décision du 06/12/2026 : les fichiers sont placés directement à leur chemin final (`assets/img/…` et `favicon.ico` à la racine) avec `git mv`, sans modifier leur contenu. Le zip et le dossier `assets-gradirunning/` ne restent pas dans le dépôt.

| Fichier | Contenu | Usage |
|---|---|---|
| `assets/img/logo-full.webp` (320 px), `logo-full@2x.webp` (640 px) | Logo complet, mur noir rendu transparent, recadré (ratio 1226 × 1056) | Hero |
| `assets/img/icon-64.webp`, `icon-64@2x.webp` | Icône ronde, coins transparents | En-tête (affichée en 32 px) |
| `assets/img/icon-32.png`, `favicon.ico` (racine, 16/32/48 px) | Icône ronde | Onglet du navigateur |
| `assets/img/icon-180.png` | Icône ronde | `apple-touch-icon` |
| `assets/img/icon-192.png`, `icon-512.png` | Icône ronde | Icône de partage, données structurées |
| `assets/img/og-image.png` (1200 × 630) | Logo complet sur fond `#0E0E0E` | Aperçu du lien partagé (WhatsApp, Messenger…) |
| `assets/img/screenshots/*.webp` | Captures recadrées (§4.3) | Section Aperçu |

- **Pas de logo de marque tierce** : la virgule Nike de la chaussure de l'icône source est effacée dans toutes les versions web (comme dans l'icône de l'app, SPEC de l'app §5). Ne jamais réutiliser `logo_icon_gradigang_running.png` brut sur le site.
- WebP seulement pour les images de la page (tous les navigateurs actuels le lisent) ; PNG uniquement là où c'est attendu (favicon, `apple-touch-icon`, `og-image`).
- Pas d'outil de build : pour changer une image, remplacer le fichier par un autre de même nom et de mêmes dimensions.
- Étape 7 (06/12/2026, accord de Nathan) : `logo-full@2x.webp` réencodé en WebP avec perte (qualité 50, alpha 70), mêmes nom et dimensions (640 × 551), 176 Ko → 88 Ko, sans différence visible. LCP mobile mesuré en local : 2,8 s → 2,3 s.
- Chaque image a `width` et `height` dans le HTML (pas de saut de mise en page) et un texte `alt` dans la langue de la page.
- Icônes des fonctionnalités : icônes Material Symbols (les mêmes familles que l'app) **en SVG intégré dans le HTML**, pas de police d'icônes.
  - Choix (décision du 06/12/2026) : SVG officiels Material Symbols **Rounded**, non remplis, taille 24 (dépôt `google/material-design-icons`, dossier `symbols/web/`), copiés une fois dans le HTML. Bouton : `download`. Fonctionnalités, dans l'ordre : `lock`, `record_voice_over`, `vibration`, `music_note`, `repeat`, `event`.
  - L'icône de l'en-tête a un `alt` vide : le nom « GradiRunning » est écrit juste à côté.

### 3.5 Ton

- Tutoiement, phrases courtes, mots simples, comme l'app et son Lexique.
- On explique le vocabulaire de coureur (« allure », « fractionné ») au lieu de le supposer connu.
- Honnête : on dit ce que l'app ne fait pas (§4.6).

## 4. Contenu de la page

Une seule page qui défile, sections dans cet ordre. Les textes ci-dessous sont les textes **définitifs en français** ; Claude Code les reprend tels quels (en ajoutant les espaces insécables du §3.3).

### 4.1 En-tête

- À gauche : l'icône ronde (32 px) et « GradiRunning ».
- À droite : le drapeau de langue (§2).
- Fixe en haut au défilement, fond `#0E0E0E` légèrement transparent, hauteur 56 px. Pas de menu.

### 4.2 Hero (premier écran)

- Logo complet (largeur max 320 px sur mobile).
- Titre (h1) : **« Ton coach d'intervalles, téléphone en poche. »**
- Sous-titre : « Prépare tes séances de fractionné, lance-les, range ton téléphone : GradiRunning t'annonce chaque bloc à la voix, même écran verrouillé. »
- Bouton jaune plein : **« Télécharger l'APK »** (icône de téléchargement), puis la ligne d'infos du §1.
- Trois mentions sous le bouton : « Gratuit » · « Sans compte » · « 100 % hors ligne ». Décision de l'étape 7 (06/12/2026) : en texte gris simple séparé par des « · », sans fond ni bordure, pour ne pas ressembler à des boutons.
- Le bouton et la ligne d'infos sont visibles sans défiler sur un téléphone de 360 × 740 px.
- Mise en forme (étape 2) : contenu centré ; logo affiché à 260 px de large sur mobile et 320 px sur bureau, pour tenir dans le premier écran ; sous les mentions, deux liens gris discrets : « Comment installer » (vers `#install`, ajouté à l'étape 7 le 06/12/2026 pour rapprocher l'aide du bouton ; en anglais « How to install ») · « Toutes les versions » ; la ligne d'infos réserve deux lignes sur mobile (une sur bureau).

### 4.3 Aperçu (captures d'écran)

- Titre (h2) : « Aperçu »
- Captures fournies par Nathan le 06/12/2026 (OnePlus 13R, 1080 × 2376), déjà recadrées sans la barre d'état ni la barre de gestes, converties en WebP en deux tailles (`nom.webp` en 360 px et `nom@2x.webp` en 720 px de large, pour `srcset` 1x / 2x), dans `assets/img/screenshots/` :

| Ordre | Fichier | Écran | Légende |
|---|---|---|---|
| 1 | `seances.webp` | Liste des séances | « Tes séances, prêtes à lancer. » |
| 2 | `course.webp` | Écran de course (Course rapide, répétition 2 / 5) | « Un seul grand chiffre, lisible d'un coup d'œil. » |
| 3 | `programme.webp` | Les 3 modes de programme | « Débutant, nouvel objectif ou amélioration de temps. » |
| 4 | `apercu-allures.webp` | Aperçu du plan, allures | « Tes allures calculées pour ton objectif. » |
| 5 | `apercu-semaine.webp` | Aperçu du plan, une semaine | « Un plan semaine par semaine, jusqu'au jour J. » |
| 6 | `calendrier.webp` | Calendrier | « Tes séances réalisées et à venir. » |

- `nouveau-programme.webp` (formulaire) et `course-preparation.webp` (écran de course sur le bloc Préparation) sont fournis mais **non utilisés** en v1 : six captures suffisent.
- Mobile : défilement horizontal avec accroche (`scroll-snap`), une capture et un morceau de la suivante visibles pour montrer qu'on peut glisser (capture à 72 % de la largeur, étape 7), légende sous chaque capture. Bureau : 3 par ligne.
- Captures dans un cadre arrondi façon téléphone (CSS seulement, pas d'image de téléphone). `loading="lazy"` sur toutes, `alt` = la légende.
- La page anglaise reprend les captures françaises en v1. Captures en anglais plus tard **(à valider)**.

### 4.4 Fonctionnalités

- Titre (h2) : « Pensé pour courir, pas pour regarder ton écran »
- 6 fonctionnalités (icône jaune, titre, une phrase). Étape 7 : en lignes simples séparées par des traits fins, sans fond de carte ; les cartes sont gardées pour les 3 programmes du §4.5 :
  1. **Écran verrouillé** — « La séance continue téléphone en poche, écran éteint. »
  2. **Annonces vocales** — « Chaque bloc est annoncé : son nom, sa durée, l'allure à tenir et la répétition. »
  3. **Bips et vibrations** — « 3 bips avant chaque changement, et une vibration pour le sentir sans écouteurs. »
  4. **Ta musique continue** — « Spotify baisse le temps d'une annonce, puis revient. »
  5. **Blocs et circuits** — « Construis n'importe quelle séance : échauffement, 10 × (1 min vite / 1 min marche), retour au calme. »
  6. **Historique et calendrier** — « Retrouve chaque séance réalisée, jour par jour. »
- Mobile : une colonne. Bureau : grille de 3 × 2.

### 4.5 Programmes d'entraînement

- Titre (h2) : « Un programme pour chaque objectif »
- Introduction : « Choisis ton objectif, tes jours disponibles : l'app génère ton plan, avec les allures à tenir. »
- 3 cartes, reprises des cartes de l'onglet Programme de l'app :
  - **Débutant** — « Tu n'as jamais couru ? En 10 semaines, tu cours ton premier 5 km sans t'arrêter. »
  - **Nouvel objectif** — « Une distance que tu n'as jamais courue, comme un semi. On part de ton temps sur la distance d'avant. »
  - **Amélioration de temps** — « Tu connais ton temps sur une distance et tu veux l'améliorer. »
- Ligne neutre sous les cartes : « Les plans sont indicatifs. En cas de douleur, allège ou fais une pause. »

### 4.6 Ce que l'app ne fait pas (et ta vie privée)

- Titre (h2) : « Simple, et respectueuse »
- Deux colonnes sur bureau, une sur mobile :
  - **Tes données restent sur ton téléphone** — « Pas de compte, pas de serveur, pas de pub, pas de statistiques. L'app n'a même pas l'autorisation d'accéder à Internet. »
  - **Elle complète ta montre** — « Pas de GPS, pas de distance, pas de fréquence cardiaque : ta montre ou Strava s'en chargent. GradiRunning s'occupe du rythme de ta séance. »

### 4.7 Installer l'app

- Titre (h2) : « Installer en 3 étapes »
- Étapes numérotées (numéro en jaune, en grand) :
  1. **Télécharge l'APK** — « Touche « Télécharger l'APK ». Ton navigateur peut prévenir que ce type de fichier peut être dangereux : c'est normal pour une app installée hors du Play Store, choisis « Télécharger quand même ». »
  2. **Ouvre le fichier** — « Ouvre gradirunning.apk depuis la notification ou tes Téléchargements. La première fois, Android te demande d'autoriser ton navigateur à installer des apps : active l'option, puis reviens. Si Play Protect affiche un avertissement, choisis « Installer quand même ». »
  3. **Règle la batterie** — « Pour que la séance ne soit jamais coupée écran verrouillé : dans les infos de l'app, Batterie → « Ne pas optimiser » ou « Sans restriction », et autorise l'activité en arrière-plan. C'est surtout important sur OnePlus, Xiaomi, Samsung et Huawei. »
- Encadré « Mettre à jour » : « Télécharge simplement la nouvelle version ici et installe-la par-dessus : tes séances et ton historique sont gardés. »

### 4.8 Questions fréquentes

- Titre (h2) : « Questions fréquentes »
- Éléments repliables (`<details>` / `<summary>`, sans JavaScript) :
  - **Pourquoi l'app n'est pas sur le Play Store ?** — « C'est un projet perso, gratuit. La publication sur le Play Store viendra peut-être plus tard. En attendant, l'APK est signé et publié sur GitHub, toujours avec la même clé. »
  - **Et sur iPhone ?** — « Pas pour l'instant : GradiRunning est une app Android. »
  - **Est-ce que je perds mes séances en mettant à jour ?** — « Non. Une nouvelle version s'installe par-dessus l'ancienne et garde tout. Seule la désinstallation efface tes données. »
  - **L'app est en anglais ?** — « Oui : elle suit la langue de ton téléphone, et tu peux changer avec le drapeau dans les Paramètres. »

### 4.9 Rappel de téléchargement et pied de page

- Avant le pied de page, un rappel : « Prêt à courir ? » et le bouton **« Télécharger l'APK »** en contour jaune (pas en plein, §3.2).
- Pied de page, en gris clair : « GradiRunning · fait par Nathan Joubert » (« Nathan Joubert » est un lien vers son profil LinkedIn `https://www.linkedin.com/in/nathan-joubert-4b9612132/`, modifié le 07/12/2026) · lien « Code source et versions sur GitHub » (vers le dépôt) · « Aucun cookie, aucun suivi. »
- Ajout du 16/12/2026 : sous « fait par Nathan Joubert », une ligne de trois liens : « LinkedIn » (`https://fr.linkedin.com/in/nathan-joubert-4b9612132`) · « GitHub » (`https://github.com/Joubz`) · « Portfolio Gradiverse » (`https://gradigang-solutions.github.io/Gradiverse/`). En anglais : « LinkedIn · GitHub · Gradiverse portfolio ».
- Ajout validé le 06/12/2026, comme l'écran Avis de l'app v7 : dans le pied de page, une ligne « Ton avis » avec deux liens :
  - « Signaler un bug » → `mailto:FEEDBACK_EMAIL?subject=[GradiRunning]%20Bug%20(site)` ;
  - « Proposer une idée » → `FEEDBACK_FORM_URL` (nouvel onglet, `rel="noopener"`).
  - `FEEDBACK_EMAIL` et `FEEDBACK_FORM_URL` sont les mêmes que l'app (à fournir par Nathan). Tant qu'ils manquent, la ligne n'est pas affichée.
  - Reçus le 06/12/2026 : `FEEDBACK_EMAIL` = `gradirunning.app@gmail.com` ; `FEEDBACK_FORM_URL` = `https://docs.google.com/forms/d/e/1FAIpQLSdaKX2ofovxJ6dDL_C57LzL80FLq-S3whHJXIZesHAApiTIRg/viewform`. La ligne est affichée, entre le lien GitHub et « Aucun cookie, aucun suivi. ».
  - Version anglaise : « Your feedback » · « Report a bug » · « Suggest an idea ».
  - Les liens restent en gris (pas de jaune, §3.2), avec des zones tactiles de 48 px minimum (§5.4).

## 5. Exigences techniques

### 5.1 Stack

- HTML, CSS et un tout petit JavaScript, écrits à la main. **Pas de framework, pas de bibliothèque, pas d'étape de build, pas de `package.json`.**
- JavaScript limité à : l'appel à l'API GitHub du §1 (≈ 50 lignes, `defer`) et la reprise de l'ancre par le drapeau de langue (§2, quelques lignes). La page marche entièrement sans JavaScript (ligne d'infos alors « Dernière version · Android 8 et plus »).
- **Aucune requête vers un autre site** que l'API GitHub et le lien de téléchargement : pas de Google Fonts, pas de CDN, pas d'analytics, pas de cookies, pas de stockage local.

### 5.2 Chemins

- Le site est servi dans un sous-dossier (`/gradirunning/`) : **tous les liens et chemins sont relatifs** (`assets/css/style.css`, `../assets/…` depuis `en/`). Jamais de chemin commençant par `/`.
- Exception : les URL absolues obligatoires (balises `canonical`, `hreflang`, `og:image`, `og:url`, sitemap) utilisent `https://joubz.github.io/gradirunning/…`.
- Exception validée le 06/12/2026 : `404.html` contient `<base href="https://joubz.github.io/gradirunning/">`. GitHub Pages sert cette page pour toute adresse introuvable, à n'importe quelle profondeur ; la balise fait partir ses chemins relatifs de la racine du site. En local, la 404 s'affiche donc sans style tant que le site n'est pas en ligne.

### 5.3 Arborescence

```
/
├── index.html            # page française
├── en/index.html         # page anglaise
├── 404.html              # page introuvable (FR + EN, lien vers l'accueil)
├── assets/
│   ├── css/style.css
│   ├── js/release.js
│   └── img/              # logo, icônes, og-image, screenshots/
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── googlec8d94d44d8526384.html  # vérification Google Search Console (ne jamais supprimer)
├── .nojekyll             # GitHub Pages sert les fichiers tels quels
├── README.md             # présentation du dépôt + lien vers le site
├── SPEC.md
└── CLAUDE.md
```

- Aucun fichier APK dans le dépôt : l'APK est uniquement dans les Releases.
- Textes de `404.html` (validés le 06/12/2026) : « Page introuvable » · « Cette page n'existe pas. » · bouton en contour « Retour à l'accueil » ; puis en anglais « Page not found » · « This page does not exist. » · « Back to home » (vers `en/`). Balise `noindex`.

### 5.4 Qualité (normes Google à jour)

Cibles, mesurées sur la version en ligne, en mode mobile (Lighthouse dans Chrome, ou PageSpeed Insights) :

| Mesure | Cible |
|---|---|
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibilité | 100 |
| Lighthouse Bonnes pratiques | 100 |
| Lighthouse SEO | 100 |
| LCP | ≤ 2,5 s |
| CLS | ≤ 0,1 (viser 0) |
| INP | ≤ 200 ms |
| Poids total de la page | < 500 Ko au premier chargement |

- **Performance** : CSS en un seul fichier (ou critique en ligne si besoin), image du hero non différée et préchargée, autres images en `loading="lazy"`, WebP, tailles adaptées (`srcset` 1x / 2x).
- **Accessibilité (WCAG 2.2 AA)** : contrastes ≥ 4,5:1, une seule `h1`, titres dans l'ordre, liens et boutons nommés, focus clavier visible (contour jaune), zones tactiles ≥ 48 × 48 px, `prefers-reduced-motion` respecté (aucune animation sinon), page utilisable à 200 % de zoom.
- **SEO** : `<title>` et `<meta name="description">` par langue, `canonical`, `hreflang`, `robots.txt`, `sitemap.xml` (les deux pages), balises Open Graph et Twitter Card (titre, description, `og-image.png`), données structurées JSON-LD `SoftwareApplication` (nom, `operatingSystem: Android 8.0+`, `applicationCategory: HealthApplication`, `offers` à 0 €, `downloadUrl`).
- Mise en œuvre (étape 6) : Open Graph avec `og:locale` (`fr_FR` / `en_GB`) et dimensions de l'image ; JSON-LD avec `image` = `icon-512.png`, `inLanguage` et `url` de la page. Attention : un `robots.txt` placé dans `/gradirunning/` n'est pas lu par les moteurs (ils ne lisent que celui de la racine du domaine). Le sitemap doit donc être déclaré à la main dans Google Search Console. Propriété de type « Préfixe de l'URL » (`https://joubz.github.io/gradirunning/`), vérifiée par le fichier HTML `googlec8d94d44d8526384.html` à la racine (fourni par Google, décision du 06/12/2026) : ne jamais le supprimer, sinon la vérification est perdue.
- **Bonnes pratiques** : HTTPS (fourni par GitHub Pages), aucune erreur dans la console, `<meta name="viewport">`, `rel="noopener"` sur les liens externes.

### 5.5 Textes de référence

| | Français | Anglais |
|---|---|---|
| `<title>` | GradiRunning — minuteur d'intervalles pour la course à pied (Android) | GradiRunning — interval timer for running (Android) |
| description | App Android gratuite pour tes séances de fractionné : annonces vocales, bips et vibrations, écran verrouillé, sans compte et hors ligne. | Free Android app for your interval runs: voice announcements, beeps and vibrations, works with the screen locked, no account, fully offline. |

## 6. Hors périmètre v1

- Nom de domaine perso, Play Store, QR code, version iPhone.
- Page de notes de version (les Releases GitHub suffisent).
- Captures animées ou vidéo de démo.
- Formulaire de contact, newsletter, statistiques de visite.

## 7. Étapes de développement

Une étape à la fois, sur la branche `site-v1`, fusionnée dans `main` par pull request. À la fin de chaque étape : résumé, puis ce que Nathan doit vérifier lui-même (sur son téléphone si besoin).

1. **Structure et page française** : arborescence du §5.3, `index.html` avec tout le contenu du §4 en HTML sémantique, sans style. Vérifier dans le navigateur que tout se lit dans l'ordre.
   - Périmètre (décision du 06/12/2026) : `index.html`, `assets/css/style.css` et `assets/js/release.js` (vides), images déplacées dans `assets/img/` et `favicon.ico` à la racine. Les autres fichiers du §5.3 (`en/`, `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`) sont créés à leur étape (5 et 6).
2. **Styles** : `style.css` selon le §3, mobile d'abord, puis bureau (≥ 900 px). Utiliser les skills `impeccable` et `frontend-design` pour la mise en forme, dans le respect strict de la charte (§3).
3. **Images** : intégrer les images déjà prêtes (§3.4) avec `width`, `height`, `srcset` et `alt` ; vérifier qu'aucune ne déforme la mise en page.
   - Décision du 06/12/2026 : cette étape ajoute aussi les icônes SVG intégrées du §3.4 (icône de téléchargement du bouton du hero et 6 icônes des Fonctionnalités).
4. **Version et téléchargement** : `release.js` (§1), lien de téléchargement, repli sans JavaScript.
5. **Page anglaise** : `en/index.html`, drapeau et `hreflang` (§2).
6. **SEO et fichiers annexes** : métadonnées, JSON-LD, `robots.txt`, `sitemap.xml`, `404.html`, `.nojekyll`, `README.md` (§5.4).
7. **Audit** : skill `web-quality-audit` (Lighthouse, Core Web Vitals, accessibilité, SEO) puis critique `impeccable` ; corriger tout ce qui s'écarte des cibles du §5.4.
8. **Mise en ligne** : fusion dans `main`, activation de GitHub Pages par Nathan, puis vérification sur son téléphone : page FR et EN, drapeau, téléchargement, installation complète, aperçu du lien partagé dans une messagerie, Lighthouse en ligne.

## 8. Points à valider

- Bandeau « This page is also available in English » sur la page française (§2) : oui / non.
- Captures en anglais pour la page anglaise (§4.3) : oui / plus tard.
- Relecture par Nathan des textes anglais de `en/index.html` (traduction faite à l'étape 5, termes de l'app à confirmer avec son `values-en/strings.xml`).

Validé le 06/12/2026 : les textes du §4 (titre du hero compris) sont définitifs. Tout changement de texte passera par une mise à jour de cette SPEC.
