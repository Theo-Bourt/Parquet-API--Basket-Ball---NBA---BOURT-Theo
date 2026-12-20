# AI_LOG – Suivi d’utilisation de l’IA

Projet : site NBA simple (Next.js + API balldontlie)  
Objectif global : garder le contrôle sur le code, utiliser l’IA uniquement en soutien ponctuel.

---

## Entrée 1 — Navigation principale et menu mobile (`components/Header.tsx`)

### 1. Ce que j’ai demandé à l’IA
Aide pour structurer un header accessible avec menu mobile responsive.  
Contraintes que j’ai données :
- vrai `<button>` avec `aria-expanded` / `aria-controls`
- fermeture à Échap
- cibles tactiles ≥ 44 px
- lien actif avec `aria-current`
- seul ce composant en client

### 2. Ce que l’IA a proposé / ce que j’ai gardé ou modifié

| Élément | Décision | Commentaire |
|---------|----------|-------------|
| Bouton avec `aria-expanded` + `aria-controls` | Conservé | Conforme à ce que j’avais demandé |
| Lien actif avec `usePathname()` | Corrigé par moi | Ne fonctionnait pas correctement avec Cache Components sur les routes dynamiques. Remplacé par `useSelectedLayoutSegment()` + `<Suspense>` |
| Fermeture du menu à Échap | Ajusté | Le focus se perdait ; j’ai corrigé pour qu’il revienne sur le bouton Menu |
| Fermeture au clic sur un lien | Conservé | Comportement logique en navigation client |

### 3. Vérifications (faites de mon côté)
- Testé de 320 px à 1920 px
- Navigation clavier complète
- Texte à 200 %
- `npm run build` OK

---

## Entrée 2 — Couche de service (`lib/nba.ts`)

### 1. Ce que j’ai demandé à l’IA
Aide pour factoriser les appels à balldontlie dans des fonctions typées, avec :
- clé uniquement côté serveur
- aucun `any`
- gestion correcte du quota
- signatures compatibles avec les anciennes fonctions simulées

### 2. Ce que l’IA a proposé / ce que j’ai gardé ou modifié

| Élément | Décision | Commentaire |
|---------|----------|-------------|
| `URLSearchParams` | Conservé | Bon choix pour l’encodage |
| `"use cache"` classique | Corrigé | Problème de quota sur Vercel. Passé à `"use cache: remote"` |
| `cacheLife` différent selon les données | Conservé | Cohérent avec la stabilité des données |
| Recherche joueur | Corrigé | L’IA proposait une recherche trop limitée. J’ai augmenté à 100 résultats + filtre sur le nom complet |
| Message d’erreur détaillé | Ajusté | En production Next masque les messages. J’ai mis un texte fixe côté utilisateur |
| Nom du composant d’erreur | Corrigé | Conflit avec la classe globale `Error` |

### 3. Vérifications
- Clé invalide / absente / valide testées
- Clé absente du JS client
- `build` + `lint` OK

---

## Entrée 3 — Page des matchs (`app/matchs/page.tsx`)

### 1. Ce que j’ai demandé à l’IA
Aide sur la structure de la page matchs avec navigation par date (URL `?date=`), responsive, et conversion d’heure Paris.

### 2. Ce que l’IA a proposé / ce que j’ai gardé ou modifié

| Élément | Décision | Commentaire |
|---------|----------|-------------|
| `new Date()` direct dans la page | Corrigé | Erreur de prerender. Ajout de `await io()` |
| Date au fuseau New York | Conservé | Logique pour les matchs NBA |
| Affichage heure Paris | Ajusté | Conversion jour + heure corrigée |
| Disposition « Veille / date / Lendemain » | Corrigé | Version avec `order` rejetée (ordre clavier incohérent). Version finale sans `order` |

### 3. Vérifications
- Responsive 320 → 1920 px
- Ordre de focus clavier
- Date invalide gérée
- `build` OK

---

## Entrée 4 — Intro, logos et liste des joueurs

### 1. Ce que j’ai demandé à l’IA
- Aide pour récupérer / optimiser les logos des 30 équipes
- Suggestion pour une intro vidéo légère et contournable
- Structure de la page joueurs

### 2. Ce que l’IA a proposé / ce que j’ai gardé ou modifié

| Élément | Décision | Commentaire |
|---------|----------|-------------|
| Vidéo d’origine proposée | Rejetée | Problème de droits + qualité insuffisante. Remplacée par une autre source |
| Vidéo plein écran partout | Ajusté | Sur desktop : vidéo + titre côte à côte pour rester nette |
| Chargement de la vidéo | Amélioré | `preload="none"` + deux tailles |
| Intro en `<dialog>` | Conservé | Bon comportement natif (Échap, focus) |
| Logos | Optimisés | Convertis en WebP 144 px (239 Ko total) |
| Liste joueurs actifs uniquement | Rejeté | Endpoint payant → liste complète + mention claire |

### 3. Vérifications
- Responsive + clavier
- `prefers-reduced-motion` respecté
- `build` OK

---

## Entrée 5 — Photo d’arène en fond

### 1. Ce que j’ai demandé à l’IA
Aide pour intégrer une photo d’arène en fond fixe, avec bon contraste et poids raisonnable.

### 2. Ce que l’IA a proposé / ce que j’ai gardé ou modifié

| Élément | Décision | Commentaire |
|---------|----------|-------------|
| Image agrandie + WebP | Conservé | 64 Ko, qualité acceptable |
| `background-attachment: fixed` | Rejeté | Problème Safari iPhone → pseudo-élément `position: fixed` |
| Couleur des liens | Corrigé | Contraste insuffisant → liens blancs soulignés |
| Logo sur fond sombre (page équipe) | Corrigé | Ajout d’un fond blanc derrière le grand logo |

### 3. Vérifications
- Captures mobile + desktop
- Pas de débordement
- Contraste et focus clavier OK
- `build` + `lint` OK