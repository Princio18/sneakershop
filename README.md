# Sneaker Shop — Landing page

Landing page React (Vite + TypeScript + CSS Modules) avec un slideshow de 4 sneakers, animations CSS, parallaxe, curseur personnalisé, musique de fond et images optimisées AVIF/WebP.

## Accessibilité et performances

- Contrastes blanc/surface vérifiés (WCAG AA) via `npm run check:contrast`.
- Navigation clavier, lien d'évitement, `main#content`, région carrousel et annonces `aria-live`.
- `prefers-reduced-motion` : flottement, parallaxe et curseur désactivés, transitions réduites, cycle ralenti.
- Images responsive `<picture>` (AVIF, WebP, PNG de secours), preload de la première image et audio en `preload="none"`.
- SEO : meta description, canonical, Open Graph, Twitter Card et JSON-LD Organization.

## Installation

```bash
npm install
npm run dev
```

## Scripts

| Commande                  | Rôle                               |
| ------------------------- | ---------------------------------- |
| `npm run dev`             | Serveur de développement Vite      |
| `npm run build`           | Typecheck (`tsc --noEmit`) + build |
| `npm run preview`         | Prévisualisation du build          |
| `npm run typecheck`       | Vérification TypeScript            |
| `npm run lint`            | ESLint                             |
| `npm run format`          | Prettier (écriture)                |
| `npm test`                | Tests unitaires (Vitest + RTL)     |
| `npm run test:e2e`        | Tests end-to-end (Playwright)      |
| `npm run check:contrast`  | Vérifie les contrastes WCAG AA     |
| `npm run optimize:images` | Génère AVIF/WebP/PNG + OG image    |

## Pages

Les liens de la navbar utilisent React Router :

| Lien        | Route        |
| ----------- | ------------ |
| `ALL CATG.` | `/category`  |
| `MEN`       | `/men`       |
| `WOMEN`     | `/women`     |
| `KIDS`      | `/kids`      |
| `CUSTOMIZE` | `/customize` |

Les pages catégories sont des placeholders simples (titre + retour à l'accueil). Le logo mène à `/`.

## Arborescence

```
src/
  components/           # Navbar, Hero, Background, Watermark, Stripes,
                        # ShoeStage, ProductInfo, ColorDots, CompanyInfo,
                        # PlayPauseButton, CategoryPage, SlideCounter,
                        # CustomCursor
  config.ts             # TIMING, FX, largeurs d'images et marque
  data/shoes.ts         # Les 4 slides (nom, description, image, couleurs)
  data/navigation.ts    # Liens de navigation et routes associées
  data/images.manifest.json # Dimensions des images générées
  hooks/                # Slideshow, parallaxe, navbar au scroll
  styles/variables.css  # Polices, variables globales, reset, focus, skip link
  assets/originals/     # PNG sources des chaussures
  assets/logo/          # logo_of_entreprise.png
  assets/noise.svg      # Grain du hero
public/images/          # AVIF/WebP/PNG générés, logo WebP, OG image
public/og-image.jpg     # Image Open Graph
public/audio/song.mp3   # Musique jouée via PLAY
scripts/                # Contraste et optimisation des images
```

## Remplacer les assets

- **Chaussures** : dépose les PNG (fond transparent) dans `src/assets/originals/` puis lance `npm run optimize:images`. Les noms attendus sont `Jordan1_Blue.png`, `Jordan1_Red.png`, `Jordan1_Green.png` et `Jordan1_Yellow.png`.
- **Logo** : remplace `src/assets/logo/logo_of_entreprise.png` (hauteur affichée ≈ 28 px, largeur auto) puis relance `npm run optimize:images` pour le WebP et l'OG image.
- **Musique** : remplace `public/audio/song.mp3`.

## Ajuster les animations

Toutes les durées et valeurs d'effets sont centralisées dans `src/config.ts` :

```ts
TIMING = {
  CYCLE_MS: 8000,
  BG_LEAD_MS: 900,
  BG_FADE_MS: 1800,
  SHOE_EXIT_MS: 900,
  SHOE_ENTER_MS: 1100,
  TEXT_FADE_MS: 500,
  STRIPE_STAGGER_MS: 60,
};

FX = {
  FLOAT_PERIOD_S: 4,
  FLOAT_AMP: 'clamp(6px, 0.9vh, 8px)',
  PARALLAX_TAU_S: 0.2,
  CURSOR_TAU_S: 0.08,
  GRAIN_OPACITY: 0.03,
  NAV_SCROLL_THRESHOLD_PX: 24,
  ENABLE_CUSTOM_CURSOR: true,
  ENABLE_REFLECTION: false,
};
```
