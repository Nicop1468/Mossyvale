# Mossyvale — Les Gardiens de la Vallée

Jeu : https://nicop1468.github.io/Mossyvale/

| Fichier | Contenu |
| --- | --- |
| `index.html` | Page, écran d’accueil et de connexion, styles de l’interface |
| `jeu/monde.js` | Le jeu : monde 3D, créatures, combats, quêtes, menus |
| `jeu/compte.js` | Partie sans compte, connexion, sauvegarde en ligne, amis, visites, mises à jour, mesure anonyme |
| `jeu/heros.js` | Le héros : corps d’un seul tenant, articulations, visage, coiffures, tenues, chapeaux et étoffes |
| `jeu/garderobe.js` | Apparence du héros, tenues et chapeaux |
| `jeu/histoire.js` | L’histoire des quatre sceaux : Sacha, Églantine et Mossy |
| `jeu/livre2.js` | Le deuxième livre, la berceuse de la mer : Houle, Corentin et les quatre vers |
| `jeu/cocon.js` | Cocons de soie en volume et capture animée : lancer, fermeture, suspense, réussite, évasion (aspect dans `style/cocon.css`) |
| `jeu/oeuf3d.js` | Coquilles peintes et éclosion animée |
| `style/creatures.webp` | Les 55 portraits peints des créatures |
| `style/vignettes.webp` | Les mêmes portraits en petit format |
| `style/accueil.webp` | Image de l’écran d’accueil (`style/accueilen.webp` en anglais) |
| `jeu/tour.js` | La tour de l’horizon et son classement |
| `jeu/passe.js` | Pass quotidien : le chemin de la semaine et une ouverture animée par jour (cadeaux dans `monde.js`, aspect dans `style/passe.css`) |
| `jeu/oeufs.js` | Nids, nurserie, couveuse et éclosion |
| `jeu/compagnon.js` | Vie avec le compagnon : trouvailles, jeux, monture |
| `jeu/habitants.js` | Habitants vivants : saluts, bulles et discussions |
| `jeu/decouverte.js` | Nouveautés présentées une par une, au rythme de l’aventure |
| `jeu/mine.js` | La carrière des lucioles : terre et roche arrondies à creuser, pelle et pioche, minerais, souvenirs enfouis, constructions et atelier |
| `jeu/wagonnet.js` | La descente et la remontée de la mine en wagonnet |
| `jeu/photo.js` | Studio photo : poses, filtres, cadres, zoom, flou et heure |
| `jeu/carte.js` | Minimap et grande carte en relief |
| `jeu/camera.js` | Caméra automatique : suivi, distance, murs contournés et fenêtre ronde quand le héros est caché |
| `jeu/lumiere.js` | Rendu final : ombres douces, halo, couleurs, préparation au démarrage |
| `jeu/arbres.js` | Place de chaque arbre : aucun feuillage ne rentre dans celui d’un voisin |
| `jeu/lampadaires.js` | Lampadaires en fonte du village et des chemins, allumés à la tombée du jour |
| `jeu/details.js` | Objets de la carte en détail : portes, maisons du port, coffres, palmiers, colonnes, cristaux, montagnes, bûches, jardin, nuages |
| `jeu/ornements.js` | Petites choses vues de près : fleurs à pétales, touffes, fougères, rochers taillés, blé, nénuphars, cageots de fruits, stores, rideaux, lierre, moulin, parasols, ponton et tables du café |
| `jeu/flammes.js` | Toutes les flammes du jeu : feux de camp, brasiers, torches, cheminée, bougies |
| `jeu/roche.js` | Matière de la pierre : fissures, strates, grain, lichen et mousse, calculés dans le shader ; partagée par tous les rochers, galets, falaises, montagnes et cadres de portail |
| `jeu/buttes.js` | Rochers en amas derrière les quatre sanctuaires, la grotte de jade et le donjon des racines, pyramide du temple, grès du port et des ruines |
| `jeu/portails.js` | Portes et passages : cadres sculptés, éveil à l’approche, et l’image qui s’efface d’un lieu à l’autre |
| `jeu/arenes.js` | Terrains de combat : le sol, la végétation, les objets et la vie de chaque lieu |
| `jeu/sanctuaires.js` | Les quatre sanctuaires : murs, voûte, plates-bandes, instruments, coffres et passages des seize salles |
| `jeu/recif.js` | Au large : l’entrée du récif, ses quatre salles, l’intérieur du phare et les épaves |
| `jeu/voyages.js` | Voyages : les galeries derrière chaque porte, les battants, le trajet du héros (marche, glissade, barque, escaliers), la sortie, le départ en mer, et l’entrée automatique quand le héros franchit une porte |
| `jeu/epreuves.js` | Épreuves qui ouvrent les donjons : lueurs à raccompagner, flamme à porter, crabes à rattraper, pas du soleil, trois racines |
| `jeu/lampes.js` | Trois vraies lampes, placées sur les flammes les plus proches |
| `jeu/fusion.js` | Décor fixe fusionné, pour la fluidité |
| `jeu/creatures.js` | Les 55 créatures : corps, signes distinctifs et matière de chaque pièce, forme évoluée, démarche, gestes et expressions |
| `jeu/animaux.js` | Animaux de la vallée, de la ferme et du rivage : corps, robes, squelette, démarche et habitudes |
| `jeu/pelage.js` | Matières des créatures : fourrure en couches, laine, plumes, écailles, peau, feuilles, nageoires, cristal, flammes, regard |
| `jeu/nature.js` | Sol détaillé et herbe dense. L’herbe ne pousse que là où le sol, photographié d’en haut, est vert : jamais sur un chemin, des dalles, le blé ou le sable |
| `jeu/onde.js` | L’aspect de l’eau : couleurs, vagues, ciel reflété et écume, les mêmes pour le grand large, la mer de Port Corail, le lac, l’étang et la rivière |
| `jeu/eau.js` | Mer animée, embruns de la cascade, poissons sauteurs, fontaine de la place et puits |
| `jeu/iles.js` | Modèles des îles du large : arches, récifs, sols, pontons, maisons, phare, étal, igloo, volcan, temple, champignons, vaisseau pirate, grand arbre, moulin, falaises, squelette de baleine |
| `jeu/large.js` | Le grand large : eau et reflets, ciel, voilier, douze îles lointaines, vie marine (dauphins, baleine, raies…) et carnet de voyage |
| `jeu/embarcadere.js` | L'embarcadère de Port Corail : baie ouverte, ponton, voilier amarré et départ en mer |
| `jeu/bords.js` | Bords de la vallée : pelouse arrondie au-dessus du vide (tracé dans `pelouses17`, `monde.js`) et chutes de la mer, avec leur écume et leur brume |
| `jeu/potager.js` | Grand potager devant la serre : douze planches (places dans `J133`, `monde.js`), larges allées, trois portes, plantes animées, gestes de culture et étapes de quête |
| `jeu/facades.js` | Arrière des maisons : fenêtres, colombages, lierre, bûches et outils |
| `jeu/interieurs.js` | Intérieurs : sols, papiers peints, lampes, soleil aux fenêtres et commerçants |
| `jeu/sons.js` | Musiques de chaque lieu, cris, jingles et console de mixage (volumes, écho, limiteur) |
| `jeu/bruits.js` | Bruitages : menus, pas, outils, combats par élément, portails et ambiance de chaque lieu |
| `jeu/illustrations.js` | Images de paysage intégrées |
| `jeu/pictos.js` | Icônes dessinées qui remplacent les emojis |
| `jeu/interface.js` | Interface sur PC : menu Échap, bouton Voyager, bloc en bas à gauche et barre commune aux cinq menus |
| `jeu/mobilier.js` | Bibliothèque d’objets détaillés (bois, tissu, vaisselle, nourriture, plantes, livres) |
| `jeu/salles.js` | Aménagement de chaque bâtiment, tableaux et rideaux |
| `jeu/meubles.js` | Catalogue de la maison : cuisine, lampes, vases, tableaux, étagères murales |
| `jeu/foyer.js` | Vivre chez soi : vue intérieure, décoration libre, repas, café, sommeil, entrée et sortie par la porte (aspect dans `style/foyer.css`) |
| `jeu/entrees.js` | Entrer dans la maison, les bâtiments, le hameau et Port Corail en avançant dans la porte, et en ressortir de même : vestibule visible, trajet guidé, caméra |
| `jeu/regard.js` | Première personne sur PC : la souris guide le regard sans cliquer, Tab rend le curseur |
| `style/interface.css` | Place et aspect de cette interface |
| `jeu/transitions.js` | Mouvement de l’interface sur PC : ouverture et fermeture des fenêtres, onglets, jauges, messages |
| `style/transitions.css` | Boutons souples et décor qui s’écarte |
| `style/theme.css` | Viseur et place de la jauge de faim |
| `jeu/film.js` | Ouverture filmée et plans de la vidéo de présentation |
| `jeu/inscription.js` | Créer son compte en pleine partie : proposition après le premier chapitre, rappels, formulaire et confirmation de l’adresse |
| `jeu/avis.js` | Bouton « Donner mon avis » (table `mossyvale_avis`), bouton « Soutenir le jeu » et tableau de bord du créateur |
| `.github/workflows/publier.yml` | Vérifie le jeu à chaque mise à jour, puis le publie sur GitHub Pages et itch.io |
| `jeu/langue.js` | Choix de la langue et traduction des textes à l’affichage |
| `jeu/anglais.js` | Tous les textes anglais. **Tout nouveau texte français doit y être ajouté** |
| `outils/textes.cjs` | Signale les textes sans version anglaise (`npm i acorn`, puis `node outils/textes.cjs`) |
| `serveur/` | Copie des tables, fonctions et droits de la base en ligne (voir `serveur/LISEZMOI.md`) |
| `outils/textes-techniques.txt` | Textes techniques, sans traduction, que `outils/textes.cjs` ignore |
| `outils/syntaxe.cjs` | Signale les scripts cassés (`node outils/syntaxe.cjs`). Avec `textes.cjs`, bloque la publication en cas d’erreur |
| `outils/essai.cjs` | Lance le vrai jeu dans Chrome et joue un moment : nouvelle partie, menus, intérieurs, combat, ascension de la tour, reprise (`npm i --no-save playwright-core`, puis `node outils/essai.cjs`). Une erreur bloque la publication |
| `lib/` | Three.js et Supabase |
| `outils/preparer.py` | À lancer avant chaque envoi : numéro de version et empreintes des fichiers |
