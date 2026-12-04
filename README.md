# Aziz Express — Carte de visite NFC

Page web statique (HTML + CSS uniquement, sans JavaScript ni serveur) ouverte depuis la carte NFC d'Aziz Express.

## Contenu
- Accueil aux couleurs du logo, avec boutons WhatsApp et Appeler
- Engagements : Rapide · Sûr · Fiable
- Contact : téléphone, WhatsApp, e-mail, Instagram, Facebook, localisation, portrait du responsable
- Bouton « Enregistrer le contact » : télécharge le fichier `aziz-express.vcf`
- Services (liens vers WhatsApp avec un message pré-rempli)
- Zone de service (carte Google Maps intégrée)
- Questions fréquentes
- Barre fixe sur mobile : Appeler · Contact · WhatsApp

## Coordonnées
| | |
|---|---|
| Téléphone | 06 70 90 81 07 |
| WhatsApp | +212 6 70 90 81 07 |
| E-mail | azizbouhaddane5@gmail.com |
| Instagram | https://www.instagram.com/express.aziz/ |
| Facebook | `https://www.facebook.com/` (provisoire) |

## ⚠️ Avant la mise en ligne
1. **Domaine** — remplacer `https://VOTRE-DOMAINE.ma/` partout (`index.html`, `aziz-express.vcf`, `robots.txt`, `sitemap.xml`) :
   ```bash
   grep -rl "VOTRE-DOMAINE.ma" . | xargs sed -i 's#https://VOTRE-DOMAINE.ma/#https://www.votre-vrai-domaine.ma/#g'
   ```
2. **Facebook** — remplacer `https://www.facebook.com/` dans `index.html` (3 liens) par l'adresse de la page :
   ```bash
   sed -i 's#https://www.facebook.com/"#https://www.facebook.com/NOM-DE-LA-PAGE"#g' index.html
   ```
3. **Changer une coordonnée** — la modifier dans `index.html` **et** dans `aziz-express.vcf`.

## Mise en ligne
Téléverser le dossier sur n'importe quel hébergement statique en HTTPS (Netlify, Vercel, GitHub Pages, serveur Apache). Aucune installation, aucune compilation.
Pour tester en local : ouvrir `index.html` dans un navigateur.

## Fichiers
```
index.html          la page
styles.css          identité visuelle et mise en page
aziz-express.vcf    fiche contact à enregistrer
site.webmanifest    icône sur l'écran d'accueil
robots.txt, sitemap.xml, .htaccess
assets/             logos, fourgon, portrait, icônes, image de partage
```

## Remarques
- Le fourgon affiche `azizexpress@delivery.com` (marquage du véhicule sur la photo) ; le site utilise `azizbouhaddane5@gmail.com`.
- La carte est centrée sur Oujda (pas d'adresse exacte).
