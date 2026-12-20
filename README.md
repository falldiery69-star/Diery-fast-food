# Diery Fast Food

Site vitrine en français de Diery Fast Food, construit avec React, TypeScript et Vite. L’expérience d’origine est conservée, avec ses cinq chapitres et ses médias.

## Développement

Prérequis : Node.js 22 et pnpm 11.

```bash
pnpm install
pnpm dev
```

Vérifications et compilation :

```bash
pnpm lint
pnpm build
```

## Publication

Le workflow GitHub Actions `.github/workflows/pages.yml` construit le site puis le publie sur GitHub Pages à chaque mise à jour de `main`. Dans les paramètres du dépôt, GitHub Pages doit utiliser **GitHub Actions** comme source de publication.
