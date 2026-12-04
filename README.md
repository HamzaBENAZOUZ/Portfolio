# hamza-benazouz.com

Site portfolio statique (HTML + CSS + un peu de JS), bilingue FR/EN, thème clair/sombre.

- `index.html` : contenu (chaque texte existe en `<span class="fr">` et `<span class="en">`)
- `style.css` : styles
- `cv/` : CV en PDF (FR et EN), noms de fichiers stables
- `assets/` : portrait, image de partage, favicon
- `CNAME` : domaine personnalisé pour GitHub Pages

## Publication sur GitHub Pages

1. Pousser le contenu de ce dossier à la racine du dépôt (branche `main`).
2. Settings, Pages : Source "Deploy from a branch", branche `main`, dossier `/ (root)`.
3. Domaine personnalisé : `hamza-benazouz.com` (déjà indiqué dans `CNAME`). Chez le registrar, enregistrements A vers 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, et CNAME `www` vers `<utilisateur>.github.io`.
4. Activer "Enforce HTTPS".

## Mise à jour du CV

Remplacer `cv/CV_Hamza-Ben-Azouz_FR.pdf` et `cv/CV_Hamza-Ben-Azouz_EN.pdf` en gardant les mêmes noms.
