# Parquet

> Les équipes, les résultats et les joueurs NBA, en français et lisibles sur téléphone.

**Application en ligne :** https://parquet-api-basket-ball-nba-bourt-t.vercel.app

**Auteur :** Théo Bourt ([@Theo-Bourt](https://github.com/Theo-Bourt)), EPSI

## Présentation

- **Objet :** consulter l'actualité sportive de la NBA à partir de l'API publique [balldontlie](https://www.balldontlie.io).
- **Finalité :** retrouver en quelques secondes les scores d'une nuit de match, la forme récente d'une équipe ou la fiche d'un joueur. Les horaires sont convertis à l'heure de Paris, les tailles et poids en mètres et kilos.
- **Public visé :** les fans français de NBA, qui suivent les matchs (joués la nuit pour l'Europe) surtout depuis leur téléphone, le matin.

**Parcours principal :** l'utilisateur ouvre « Matchs », voit les scores de la nuit, touche une équipe et arrive sur sa page avec ses derniers résultats et ses prochains matchs.

## Stack technique

- Next.js 16 (App Router), TypeScript
- Framework CSS : **Tailwind CSS v4**. Justification : les classes responsive (`sm:`, `md:`, `lg:`) se lisent directement dans le JSX, ce qui rend les changements de mise en page faciles à suivre, et seul le CSS réellement utilisé est généré (pas de JavaScript ajouté, contrairement aux composants Bootstrap).
- Données : `fetch()` côté serveur, mise en cache avec `"use cache"` (accueil), `"use cache: remote"` (pages rendues à la requête) et `cacheLife()`

## Lancement du projet

1. Créer un compte gratuit sur https://app.balldontlie.io et copier la clé d'API
2. Copier `.env.example` en `.env.local` et renseigner `BALLDONTLIE_API_KEY`
3. `npm install`
4. `npm run dev`, puis ouvrir http://localhost:3000

Sans clé, l'application fonctionne sur les données simulées de `lib/mock.ts`.

Avec une clé, `npm run build` appelle `/teams` pour générer l'accueil. Si le quota est atteint à ce moment-là, la copie locale des 30 équipes est utilisée, pour que le build n'échoue pas.

## Architecture

| Route | Contenu |
| --- | --- |
| `/` | Les 30 équipes, classées par conférence et par division |
| `/equipes/[id]` | Fiche d'une équipe : bilan, derniers résultats (3 semaines), matchs à venir (10 jours) |
| `/matchs?date=AAAA-MM-JJ` | Matchs d'une journée, navigation jour par jour ou par calendrier |
| `/joueurs?q=nom` | Recherche de joueurs (formulaire GET, fonctionne sans JavaScript) |
| `/joueurs?cursor=25` | Tous les joueurs, actifs et retraités, 25 par page |

- `app/` : pages, `loading.tsx` (états de chargement), `error.tsx` (erreurs d'API), `not-found.tsx`
- `components/` : `Header` (composant client, pour le menu mobile), `Intro` (composant client, vidéo d'ouverture), `GameCard`, `PlayerList`, `TeamBadge`, `Loading`
- `lib/nba.ts` : couche de service, seule à connaître les URL de l'API
- `lib/types.ts` : types des réponses de l'API
- `lib/format.ts` : dates, fuseaux horaires, conversions d'unités
- `lib/mock.ts` : données simulées

## API

Toutes les requêtes passent par le serveur (la clé n'est jamais envoyée au navigateur). Le quota gratuit est de 5 requêtes par minute, d'où la mise en cache. Le cache distant (`"use cache: remote"`) est partagé entre les instances de Vercel : avec le cache en mémoire, chaque visite rappelait l'API.

| Endpoint | Usage | Cache | Documentation |
| --- | --- | --- | --- |
| `GET /v1/teams` | Liste des équipes (accueil) | `weeks` | [Teams](https://docs.balldontlie.io) |
| `GET /v1/teams/{id}` | En-tête de la page équipe | `weeks` | [Team](https://docs.balldontlie.io) |
| `GET /v1/games` | Matchs d'un jour (`dates[]`) et d'une équipe (`team_ids[]`, `start_date`, `end_date`) | `minutes` | [Games](https://docs.balldontlie.io) |
| `GET /v1/players` | Recherche de joueurs (`search`) et liste paginée (`cursor`) | `days` | [Players](https://docs.balldontlie.io) |

## Responsive

Conception mobile-first : les styles de base visent un écran de 320px, les préfixes ajoutent des colonnes quand la place le permet.

| Point de rupture | Changement de mise en page | Justification |
| --- | --- | --- |
| < 640px | Une seule colonne partout, menu replié derrière un bouton « Menu », date au-dessus des boutons Veille / Lendemain | Une carte de match a besoin d'environ 300px pour afficher le nom complet des deux équipes et le score sur une ligne |
| `sm` 640px | Divisions sur 2 colonnes, joueurs en cartes sur 2 colonnes, barre de dates sur une seule ligne | Deux listes de ~300px tiennent côte à côte |
| `md` 768px | Menu affiché en entier ; matchs sur 2 colonnes ; joueurs en **tableau** | Les 3 liens tiennent dans l'en-tête ; un tableau à 5 colonnes reste lisible sans défilement horizontal |
| `lg` 1024px | Divisions sur 3 colonnes (une conférence par ligne) ; page équipe en 2 colonnes (résultats / à venir) ; colonnes « Pays » et « Draft » ajoutées au tableau | Les 3 divisions d'une conférence se comparent d'un coup d'œil |
| `xl` 1280px | Matchs sur 3 colonnes | Une soirée compte souvent 6 à 12 matchs : 3 colonnes évitent un long défilement |
| Intro, `lg` 1024px | Vidéo plein écran avec titre par-dessus, puis titre et vidéo côte à côte | La vidéo est verticale : en plein écran sur ordinateur, elle serait floue et très recadrée |

Le contenu est limité à 1152px de large (`max-w-6xl`) pour garder des lignes lisibles sur grand écran.

## Captures d'écran

| Mobile | Tablette | Desktop |
| --- | --- | --- |
| ![Page Matchs sur mobile](docs/mobile.png) | ![Recherche de joueurs sur tablette](docs/tablette.png) | ![Page des Lakers sur desktop](docs/desktop.png) |

## Audits

Mesurés sur la version déployée le 20/12/2026. Lighthouse : mode mobile. EcoIndex : estimation calculée avec la formule EcoIndex (taille du DOM, nombre de requêtes, poids transféré), en 1920 × 1080.

| Page | Lighthouse (perf. / access. / bonnes pratiques / SEO) | EcoIndex |
| --- | --- | --- |
| `/` (avec la vidéo d’intro) | 100 / 100 / 100 / 100 | 70 (C) |
| `/matchs` | 99 / 100 / 100 / 100 | 80 (B) |
| `/equipes/14` | 99 / 100 / 100 / 89 | 81 (A) |
| `/joueurs?q=curry` | 100 / 100 / 100 / 100 | 82 (A) |

## Logos, vidéo et fond

La vidéo d'introduction a été exportée depuis un design Canva. Elle est compressée en deux tailles (`public/intro/`) : une pour mobile, une pour les écrans plus larges. Elle n'est téléchargée que si elle est jouée.

La photo d'arène affichée en fond de page a été fournie par l'auteur du projet. Elle est agrandie, assombrie à 65 % pour garder le texte lisible, et convertie en WebP de 1600 × 900 (64 Ko, `public/fond.webp`).

L'API ne fournit pas de logos. Ceux des 30 équipes viennent du site de la NBA et ont été convertis en WebP (239 Ko au total, dans `public/logos/`). Ils restent la propriété de la NBA et des équipes, et sont utilisés ici dans un cadre scolaire, sans but commercial.

## Accessibilité

- Lien d'évitement « Aller au contenu », focus visible sur tous les éléments
- Menu mobile : vrai `<button>` avec `aria-expanded`, fermeture par Échap avec retour du focus sur le bouton, cibles de 44px minimum
- Lien actif signalé par `aria-current="page"`
- Tableau des joueurs avec en-têtes `<th scope>`, statistiques mobiles en liste de définitions
- Contraste de l'orange (#c2410c) sur blanc : 5,2:1
- Intro : `<dialog>` natif, jouée une fois par visite, bouton « Passer » et touche Échap
- Intro et animation du chargement désactivées si `prefers-reduced-motion`
