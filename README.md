# Aziz Express — Carte NFC (version optimisée)

Site vitrine responsive en français, conçu pour être ouvert depuis une carte NFC.
Contenu et coordonnées identiques à la version précédente (06 70 90 81 07, azizbouhaddane5@gmail.com, Oujda).

## ⚠️ À faire avant la mise en ligne

Remplacer **`https://VOTRE-DOMAINE.ma/`** par l'adresse réelle du site dans ces fichiers :
`index.html` (balise canonical, Open Graph, données structurées), `robots.txt` et `sitemap.xml`.

```bash
grep -rl "VOTRE-DOMAINE.ma" . | xargs sed -i 's#https://VOTRE-DOMAINE.ma/#https://www.votre-vrai-domaine.ma/#g'
```

Ensuite :

1. Déclarer le site dans **Google Search Console** et y envoyer `sitemap.xml`.
2. Créer ou revendiquer la fiche **Google Business Profile** « Aziz Express » à Oujda, avec le même nom, téléphone et e-mail que sur le site (c'est le levier n° 1 pour le référencement local).
3. Tester les données structurées sur https://search.google.com/test/rich-results.

## Améliorations SEO

- Titre et méta-description ciblant « livraison Oujda », H1 contenant la ville
- Balise canonical, robots, sitemap.xml, robots.txt
- Open Graph / Twitter : aperçu avec image lors des partages WhatsApp, Facebook…
- Données structurées `LocalBusiness` (nom, téléphone, e-mail, ville, zone desservie) et `FAQPage`
- Section FAQ et pied de page avec nom, téléphone, e-mail et ville (cohérence NAP)
- Favicon, icône Apple, manifeste web
- Hiérarchie de titres propre (un seul H1, H2 par section)

## Améliorations performance

- Photo du fourgon : 4,2 Mo → 19–47 Ko (WebP, tailles adaptées à l'écran)
- Logos et portrait redimensionnés en WebP
- Image principale préchargée, dimensions fixées (pas de décalage à l'affichage)
- Carte Leaflet chargée seulement quand on s'en approche
- Polices chargées une seule fois (doublon `@import` supprimé), script en `defer`

## Améliorations UX / UI

- Texte à 16 px minimum (avant : 7 à 12 px), contrastes conformes WCAG AA
- Boutons et liens de 44 px minimum pour le doigt
- Barre d'actions fixe sur mobile : Appeler · E-mail · Contact
- Bouton « Partager » (sur les téléphones compatibles)
- Navigation clavier : lien d'évitement, contours de focus visibles
- Respect du réglage « réduire les animations »
- Fiche vCard corrigée (champ adresse au bon format, lien du site ajouté)

## Lancer le site en local

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Mise en ligne

Téléverser tout le dossier sur un hébergement statique (Netlify, Vercel, GitHub Pages ou serveur Apache — le fichier `.htaccess` active alors la compression et le cache).

## Remarques

- Le marqueur de la carte est placé au centre d'Oujda (seule la ville a été fournie). Remplacer `CENTRE_OUJDA` dans `script.js` et `geo` dans `index.html` si l'adresse exacte est communiquée.
- Le fourgon affiche l'e-mail `azizexpress@delivery.com`, alors que le site utilise `azizbouhaddane5@gmail.com` : vérifier lequel est le bon.
- Vérifier que le portrait peut être publié.

## Technologies

HTML, CSS, JavaScript, Leaflet et OpenStreetMap.
