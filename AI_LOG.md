# AI_LOG

Outil utilisé : assistant d’IA générative intégré à VS Code.

## Entrée 1 — Navigation principale et menu mobile (`components/Header.tsx`)

### 1. Spécification (reconstituée après coup)

- **Objectif** : accéder aux trois sections (Équipes, Matchs, Joueurs) depuis toutes les pages, en sachant où l'on se trouve.
- **Comportement responsive** :
  - Petit écran : logo + bouton « Menu » ; les liens s'affichent en colonne sous l'en-tête à l'ouverture.
  - Moyen écran : les trois liens sont visibles en ligne, le bouton disparaît.
  - Grand écran : idem, contenu centré sur 1152px maximum.
  - Justification des seuils : à 768px, le logo et les trois liens tiennent sur une ligne sans se chevaucher.
- **Contraintes** : vrai `<button>` avec `aria-expanded` et `aria-controls`, fermeture avec Échap, cibles tactiles de 44px, lien actif signalé par `aria-current`. Seul ce composant doit être client.
- **Critères d'acceptation** : menu utilisable au clavier et au toucher, `npm run build` sans erreur.

### 2. Prompt

> Réalise ce projet, je veux une API sur la NBA. Je veux quelque chose de relativement simple sans que ça paraisse IA. Ne fait pas de code compliqué

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Bouton `<button aria-expanded aria-controls>` | Conservé | Accessible au clavier et annoncé par les lecteurs d'écran |
| Lien actif calculé avec `usePathname()` | Corrigé | Le build échouait sur `/equipes/[id]` : avec Cache Components, l'URL n'est connue qu'à la requête. Remplacé par `useSelectedLayoutSegment()` dans un sous-composant entouré de `<Suspense>`, dont le fallback affiche les mêmes liens sans état actif |
| Lien actif signalé par `aria-current="page"`, aussi utilisé pour le style | Conservé | L'information ne repose pas uniquement sur la couleur |
| Fermeture du menu avec Échap | Corrigé | Le focus était perdu avec le lien masqué ; il revient maintenant sur le bouton « Menu » |
| Fermeture du menu au clic sur un lien | Conservé | Sinon le menu reste ouvert après la navigation côté client |

### 4. Vérification

- [x] Testé de 320px à 1920px : aucun défilement horizontal (tests automatisés dans Chrome)
- [x] Testé au clavier (Tab, Entrée, Échap, touches simulées dans Chrome)
- [x] Testé avec un texte agrandi à 200 % : pas de débordement
- [x] `npm run build` sans erreur

## Entrée 2 — Couche de service (`lib/nba.ts`)

### 1. Spécification (reconstituée après coup)

- **Objectif** : regrouper tous les appels à balldontlie dans des fonctions typées ; les pages ne connaissent pas les URL.
- **Comportement responsive** : sans objet.
- **Contraintes** : clé lue côté serveur uniquement (`BALLDONTLIE_API_KEY`, sans `NEXT_PUBLIC_`), aucun `any`, quota de 5 requêtes par minute à respecter, mêmes signatures que les fonctions simulées pour ne pas toucher aux pages lors du branchement.
- **Critères d'acceptation** : les pages fonctionnent avec et sans clé ; une clé invalide ou un quota dépassé affichent un message compréhensible.

### 2. Prompt

> Même prompt que l'entrée 1.

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Paramètres construits avec `URLSearchParams` | Conservé | Encodage correct des valeurs (espaces, crochets de `team_ids[]`) |
| `"use cache"` sur toutes les fonctions | Corrigé | Sur Vercel, le cache en mémoire était perdu entre deux visites : 8 visites de la même page donnaient 5 succès puis 3 erreurs de quota. Remplacé par `"use cache: remote"` pour les pages rendues à la requête |
| `cacheLife` différent par fonction | Conservé | `weeks` pour les équipes (stables), `minutes` pour les scores, `days` pour les joueurs : limite les appels face au quota |
| Message d'erreur détaillé affiché dans `error.tsx` via `error.message` | Corrigé | En production, Next.js masque le message des erreurs serveur : `error.tsx` affiche désormais un texte fixe, le détail reste dans les logs |
| Recherche directe de « LeBron James » | Corrigé | L'API cherche dans le prénom **ou** le nom : on envoie le dernier mot puis on filtre sur le nom complet |
| Recherche limitée à 25 résultats avant le filtre sur le nom complet | Corrigé | Un joueur au nom courant pouvait manquer : on demande 100 résultats, on filtre, puis on en garde 25 |
| Composant d'erreur nommé `Error` | Corrigé | Il masquait la classe globale `Error` et cassait `instanceof Error` (erreur TypeScript) ; renommé `ErrorPage` |
| Filtre des équipes `id <= 30` | Conservé | `/teams` renvoie aussi d'anciennes franchises ; les 30 actuelles ont les id 1 à 30 |

### 4. Vérification

- [x] Lancement avec une clé invalide : message « Clé d'API refusée » dans les logs serveur, page d'erreur affichée
- [x] Lancement sans clé : données simulées
- [x] Lancement avec une vraie clé : les 4 endpoints répondent, types conformes aux réponses
- [x] Clé absente du JavaScript envoyé au navigateur
- [x] `npm run build` et `npm run lint` sans erreur

## Entrée 3 — Page des matchs (`app/matchs/page.tsx`)

### 1. Spécification (reconstituée après coup)

- **Objectif** : voir les matchs d'une journée et passer facilement d'un jour à l'autre.
- **Comportement responsive** :
  - Petit écran : date en haut sur toute la largeur, boutons « Veille » / « Lendemain » côte à côte en dessous, une carte de match par ligne.
  - Moyen écran : barre de dates sur une ligne, cartes sur 2 colonnes.
  - Grand écran : cartes sur 3 colonnes à partir de 1280px.
  - Justification des seuils : une carte a besoin d'environ 300px pour le nom complet des équipes et le score.
- **Contraintes** : date dans l'URL (`?date=`) pour pouvoir partager et revenir en arrière, formulaire GET sans JavaScript, heures converties pour Paris, état « aucun match ».
- **Critères d'acceptation** : pas de défilement horizontal à 320px, date invalide dans l'URL ignorée.

### 2. Prompt

> Même prompt que l'entrée 1.

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Date du jour calculée avec `new Date()` directement dans la page | Corrigé | Erreur Next.js « unstable value `new Date()` while prerendering » : la date aurait été figée au build. Ajout de `await io()` avant la lecture |
| Date « du jour » au fuseau de New York | Conservé | Les matchs NBA sont datés à l'heure américaine : à 8 h à Paris, les matchs de la nuit sont ceux de la veille à New York |
| Heure de Paris affichée à côté de la date américaine | Corrigé | Un match du 21 décembre à New York se joue le 22 à 4 h à Paris : le jour est maintenant converti avec l'heure |
| Barre « Veille / date / Lendemain » sur une ligne avec retour à la ligne automatique | Corrigé | À 360px, la date se retrouvait entre les deux boutons empilés. Une première correction avec `order` a été rejetée : l'ordre du clavier ne suivait plus l'ordre affiché (Cours, 5.4). Version finale sans `order` : la date, puis les deux boutons |

### 4. Vérification

- [x] Testé de 320px à 1920px : aucun défilement horizontal (tests automatisés dans Chrome)
- [x] Testé au clavier (touches simulées dans Chrome) : l'ordre du focus suit l'ordre affiché
- [x] Testé avec un texte agrandi à 200 % : pas de débordement
- [x] `npm run build` sans erreur
- Autres : date invalide (`?date=abc`) → retour à la date du jour

## Entrée 4 — Intro, logos et liste des joueurs

### 1. Spécification (reconstituée après coup)

- **Objectif** : donner une identité au site à l'ouverture, rendre les équipes reconnaissables et permettre de parcourir tous les joueurs.
- **Comportement responsive** : vidéo plein écran sur mobile et tablette, vidéo et titre côte à côte à partir de 1024px.
- **Contraintes** : image nette, poids faible, intro toujours contournable, respect de `prefers-reduced-motion`.
- **Critères d'acceptation** : jouée une seule fois par visite, fermeture avec Échap ou « Passer », aucun logo manquant.

### 2. Prompt

> Fait au mieux pour récupérer tous les logos des équipes et tous les joueurs. J'aimerais aussi cette introduction en 4k sur le site lorsqu'on l'ouvre [lien vers une vidéo Pinterest]

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Reprendre la vidéo Pinterest | Rejeté | Œuvre d'un autre auteur, et définition insuffisante pour la 4K. Remplacée d'abord par une animation SVG, puis par une autre vidéo, exportée depuis un design Canva |
| Vidéo en plein écran sur tous les supports | Corrigé | Vidéo verticale de 1044 × 1982 : sur ordinateur, elle occupe une moitié d'écran, à côté du titre, pour rester nette |
| Vidéo chargée avec la page | Corrigé | `preload="none"` et deux tailles de fichier : elle n'est téléchargée que si elle est jouée |
| Intro dans un `<dialog>` ouvert avec `showModal()` | Conservé | Échap et blocage du reste de la page gérés par le navigateur |
| Logos SVG d'origine | Corrigé | Convertis en WebP de 144px et servis depuis le site : 239 Ko pour les 30 |
| Liste des seuls joueurs actifs | Rejeté | Endpoint payant : la liste contient aussi les joueurs retraités, ce qui est indiqué sur la page |

### 4. Vérification

- [x] Testé de 320px à 1920px
- [x] Testé au clavier (Échap, bouton « Passer »)
- [x] Intro non jouée si les animations sont réduites
- [x] `npm run build` sans erreur

## Entrée 5 — Photo d'arène en fond de page

### 1. Spécification (reconstituée après coup)

- **Objectif** : afficher une photo d'arène derrière tout le site.
- **Comportement responsive** : la photo couvre l'écran et reste fixe pendant le défilement, de 320px à 1920px.
- **Contraintes** : texte lisible partout (contraste d'au moins 4,5:1), image légère malgré une source de 612 × 344.
- **Critères d'acceptation** : aucun débordement horizontal, liens et focus clavier visibles sur le fond sombre.

### 2. Prompt

> mets ça en arrière plan du site. Adapte la qualité et la résolution de l'image si il faut [image d'une arène de basket]

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Photo agrandie en 1600 × 900, légèrement lissée, en WebP | Conservé | 64 Ko ; le flou de l'agrandissement est masqué par l'assombrissement |
| `background-attachment: fixed` | Rejeté | Mal géré par Safari sur iPhone : un pseudo-élément `position: fixed` à la place |
| Liens orange sur le fond | Corrigé | Contraste mesuré à 2,65:1 au pire endroit : liens blancs soulignés |
| Logo sombre directement sur le fond (page équipe) | Corrigé | Le logo des Nets disparaissait : fond blanc derrière le grand logo |

### 4. Vérification

- [x] Captures des 5 pages en mobile et ordinateur
- [x] Aucun débordement à 320px et 390px
- [x] `npm run build` et `npm run lint` sans erreur
