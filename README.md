# hamza-benazouz.com

Site portfolio statique (HTML + CSS + un peu de JS), bilingue FR/EN, thème clair/sombre.

- `index.html` (FR) et `en/index.html` (EN) : pages d'accueil, une vraie page par langue
- `accompagnement-*/`, `analyse-de-risques-iso-27005/`, `securite-ia-ai-act-iso-42001/`, `tprm-risques-fournisseurs/` : pages de prestation (SEO)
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

## Bandeau clients (logos)

Le bandeau « Ils m'ont fait confiance » est dans `index.html` et `en/index.html` (section `class="clients"`). Il affiche les noms en texte. Pour passer aux logos, déposer les fichiers dans `assets/logos/` et remplacer chaque `<span class="client">NOM</span>` par `<img src="assets/logos/nom.svg" alt="NOM">` (dans `en/`, chemin `../assets/logos/`). Penser à modifier les deux listes de chaque page (la seconde est le doublon qui permet le défilement continu).

## Référencement

Après la mise en ligne sur le domaine : déclarer le site dans Google Search Console et soumettre `https://hamza-benazouz.com/sitemap.xml`.
