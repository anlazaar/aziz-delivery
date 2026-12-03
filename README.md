# Aziz Express — Carte NFC

Site vitrine responsive en français, conçu pour être ouvert depuis une carte NFC.

## Fonctionnalités
- Identité visuelle Aziz Express : logo, bleu nuit `#112139` et bleu `#2c67b1`
- Portrait du responsable et photo du véhicule
- Appel direct au `06 70 90 81 07`
- E-mail direct à `azizexpress@gmail.com`
- Carte interactive Leaflet + OpenStreetMap centrée sur Oujda
- Lien d'itinéraire Google Maps
- Téléchargement de la fiche contact au format vCard (`.vcf`)
- Mise en page adaptée aux mobiles, tablettes et ordinateurs

## Lancer le site en local
Aucune compilation n'est nécessaire. Ouvrir `index.html` dans un navigateur, ou lancer :

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Mise en ligne
Téléverser tout le dossier sur un hébergement statique (Netlify, Vercel, GitHub Pages ou votre serveur). Conserver le dossier `assets` à côté de `index.html`.

## Avant publication
- Le marqueur cartographique est placé au centre d'Oujda, car seule la ville a été fournie. Ce n'est pas une adresse de bureau vérifiée. Remplacer les coordonnées dans `script.js` si l'adresse exacte est communiquée.
- La carte Leaflet, les tuiles OpenStreetMap et les polices web nécessitent une connexion Internet.
- Vérifier que le portrait peut être publié et utilisé sur le site.

## Technologies
HTML, CSS, JavaScript, Leaflet et OpenStreetMap.
