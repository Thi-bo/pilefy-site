// Réglages du site. Modifiez ces valeurs puis relancez `npm run build`.
export const site = {
  // Adresse publique du site (sans / final). Pour un nom de domaine :
  // 'https://pilefy.app'. Pour GitHub Pages : 'https://<compte>.github.io/<repo>'.
  url: process.env.SITE_URL || 'https://thi-bo.github.io/pilefy-site',
  // Lien Google Play. Laisser vide tant que l'app n'est pas publiée.
  playStoreUrl: '',
  // Lien de téléchargement direct de l'APK (ex. page Releases GitHub).
  apkUrl: 'https://github.com/Thi-bo/pilefy-site/releases/latest/download/Pilefy.apk',
  // Taille affichée sous le bouton.
  apkSize: 48, // en Mo
  // Adresse de contact affichée dans la politique de confidentialité.
  contactEmail: '',
  version: '1.0.0',
}
