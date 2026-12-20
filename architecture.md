# Architecture — Diery Fast Food

## Produit et direction visuelle
Site vitrine français de restauration rapide, raconté comme un film de marque en cinq chapitres : « Le burger qui met tout le monde d’accord », « Du goût. Du caractère. », « Une envie, une bouchée. », « Faites une pause gourmande. » et « On se régale ? ». Le design importé est la direction approuvée et reste inchangé : ambiance sombre et cinématographique, détails chaleureux, typographies Fraunces et Plus Jakarta Sans, images et vidéo fournies.

Principes conservés :
- préserver les compositions, textes, couleurs, médias et comportements de l'export;
- conserver les transitions pilotées par le défilement et les contrôles adaptés à la préférence de mouvement réduit;
- maintenir une expérience responsive et une navigation directe vers les sections;
- ne pas ajouter de composants de marque ou de visuels externes sans nécessité.

## Structure technique
- React 19 + TypeScript avec Vite 8.
- Tailwind CSS 4 via le plugin Vite, avec les styles du projet conservés.
- Application client monopage, servie comme contenu statique; aucun serveur applicatif ou base de données n'est requis.
- `src/App.tsx` assemble le site; `src/components/` contient les éléments de navigation, les sections éditoriales, le panneau d'information et l'expérience vidéo; `src/data/chapters.ts` contient le contenu des chapitres.
- Les médias d'origine restent dans `src/assets/images/` et `public/`. Le plugin Vite du projet copie aussi les images source destinées aux URL directes vers `dist/`.
- La compilation standard sert la racine `/`; le workflow GitHub Pages définit la base du dépôt `/Diery-fast-food/` lors de sa compilation dédiée.

## Exécution et publication
- Développement local : `pnpm dev` (port 3000).
- Vérification TypeScript : `pnpm lint`.
- Production : `pnpm build`, sortie `dist/`.
- GitHub Actions construit et déploie le site sur GitHub Pages depuis `main`.
- Aucun appel Gemini n'est effectué par le code d'application inspecté. Aucun fichier de secrets n'est requis pour ce site statique.
