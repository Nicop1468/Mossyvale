# Mossyvale — Les Gardiens de la Vallée

Jeu : https://nicop1468.github.io/Mossyvale/

| Fichier | Contenu |
| --- | --- |
| `index.html` | Page, écran de connexion et petits styles |
| `jeu/monde.js` | Le jeu : monde 3D, créatures, combats, quêtes, menus |
| `jeu/compte.js` | Connexion, sauvegarde en ligne, amis, visites, mises à jour |
| `jeu/garderobe.js` | Apparence du héros, tenues et chapeaux |
| `jeu/histoire.js` | L’histoire des quatre sceaux : Sacha, Églantine et Mossy |
| `jeu/oeuf3d.js` | Coquilles peintes et éclosion animée |
| `style/creatures.webp` | Les 55 portraits peints des créatures |
| `jeu/tour.js` | La tour de l’horizon et son classement |
| `jeu/oeufs.js` | Nids, nurserie, couveuse et éclosion |
| `jeu/compagnon.js` | Vie avec le compagnon : trouvailles, jeux, monture |
| `jeu/lumiere.js` | Rendu final : ombres douces, halo, couleurs, préparation au démarrage |
| `jeu/fusion.js` | Décor fixe fusionné, pour la fluidité |
| `jeu/nature.js` | Sol détaillé et herbe dense |
| `jeu/sons.js` | Musiques, cris et jingles |
| `jeu/illustrations.js` | Images de paysage intégrées |
| `style/theme.css` | Thème principal, polices et portraits |
| `jeu/film.js` | Ouverture filmée et plans de la vidéo de présentation |
| `jeu/avis.js` | Bouton « Donner mon avis » (table `mossyvale_avis`) |
| `.github/workflows/publier.yml` | Vérifie le jeu à chaque mise à jour, puis le publie sur GitHub Pages et itch.io |
| `jeu/langue.js` | Choix de la langue et traduction des textes à l’affichage |
| `jeu/anglais.js` | Tous les textes anglais. **Tout nouveau texte français doit y être ajouté** |
| `outils/textes.cjs` | Signale les textes sans version anglaise (`npm i acorn`, puis `node outils/textes.cjs`) |
| `outils/syntaxe.cjs` | Signale les scripts cassés (`node outils/syntaxe.cjs`). Avec `textes.cjs`, bloque la publication en cas d’erreur |
| `lib/` | Three.js et Supabase |
| `outils/preparer.py` | À lancer avant chaque envoi : numéro de version et empreintes des fichiers |
