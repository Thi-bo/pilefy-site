# Site de Pilefy

Landing page de l'application Pilefy (scanner et outils PDF hors ligne).
React 18 + Vite, pages pré-générées en HTML statique pour le référencement.

## Pages

| URL | Contenu |
| --- | --- |
| `/` | Accueil (français) |
| `/en/` | Accueil (anglais) |
| `/confidentialite/` | Politique de confidentialité (à coller dans la Play Console) |
| `/en/privacy/` | Privacy policy |

## Commandes

```bash
npm install
npm run dev       # développement
npm run build     # génère dist/ : 4 pages HTML, sitemap.xml, robots.txt, 404.html
npm run preview   # sert dist/ en local
```

## Réglages

Tout est dans `site.config.js` :

- `url` : adresse publique du site (canonical, Open Graph, sitemap).
- `playStoreUrl` : lien Google Play. Vide, le bouton affiche « Bientôt sur Google Play ».
- `apkUrl` : lien de téléchargement direct de l'APK (bouton masqué si vide).
- `contactEmail` : adresse affichée dans la politique de confidentialité.

Les textes sont dans `src/content/fr.js` et `src/content/en.js`.

## SEO inclus

Titre et description par page, canonical, `hreflang` fr/en, Open Graph et
Twitter Card (image 1200×630), données structurées JSON-LD
(`SoftwareApplication`, `FAQPage`, `WebSite`), sitemap avec alternatives de
langue, robots.txt, manifest, favicons, contenu lisible sans JavaScript.

## Déploiement

**GitHub Pages** : le workflow `.github/workflows/deploy.yml` publie à chaque
push sur `main`. Dans le dépôt : Settings › Pages › Source : « GitHub Actions ».
Si le dépôt ne s'appelle pas `pilefy-site`, adaptez `url` dans `site.config.js`.

**Nom de domaine** : mettez `url: 'https://votre-domaine'` puis ajoutez un
fichier `public/CNAME` contenant le domaine.

**Vercel / Netlify** : commande `npm run build`, dossier `dist`, variable
d'environnement `SITE_URL=https://votre-domaine`.
