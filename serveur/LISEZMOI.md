# Le serveur de Mossyvale

Copie de la structure de la base Supabase : tables, fonctions et droits d’accès. Aucune donnée de joueur ni aucun secret ici.
Ces fichiers sont une sauvegarde : les modifier ne change pas le jeu en ligne. Copie faite le 29 décembre 2026.

| Fichier | Contenu |
| --- | --- |
| `01-tables.sql` | Les tables |
| `02-fonctions-privees.sql` | Tableau de bord, alertes, amis, visites, duels, échanges |
| `03-fonctions-publiques.sql` | Les fonctions que le jeu appelle |
| `04-acces.sql` | Qui a le droit de faire quoi, et les déclencheurs |
| `05-sauvegarde.sql` | L’accès en lecture seule de la sauvegarde de nuit |

## Ce que le jeu utilise

| Appel dans `jeu/` | Sert à | Tables touchées |
| --- | --- | --- |
| table `mossyvale_saves` | Partie en ligne | elle-même, puis `mossyvale_history` |
| table `mossyvale_history` | Copies de secours | elle-même, en lecture |
| `valley_post` | Amis et lettres | `people`, `links`, `letters` |
| `valley_presence`, `valley_live32`, `valley_walk` | Voir ses amis dans la vallée | `trail`, `people`, `letters` |
| `valley_sea82` | Voir ses amis dans l’archipel | `sea82`, `trail` |
| `valley_home33` | Visites de maison | `visits33` |
| `valley_duel36` | Duels | `duels36` |
| `valley_club64` | Colis, équipes, jardins | `parcel64`, `camp64`, `visits33` |
| `tower_board` | Classement de la tour | `mossyvale_saves` |
| `mossyvale_donner_avis` | Donner son avis | `mossyvale_avis` |
| `mossyvale_pas` | Mesure anonyme | `parcours` |
| `mossyvale_tableau` | Tableau de bord du créateur | `createurs`, `reglages`, `alertes`, `parcours`, comptes, parties, avis |

## Restaurer dans un projet Supabase vide

1. Dans l’éditeur SQL de Supabase, lancer les cinq fichiers dans l’ordre des numéros.
2. Créer son compte dans le jeu, puis se donner le tableau de bord :
   `insert into mv_prive.createurs (joueur) select id from auth.users where email = 'TON_ADRESSE';`
3. Choisir un nom de canal ntfy long et impossible à deviner :
   `insert into mv_prive.reglages (cle, valeur) values ('canal', 'NOM_SECRET');`
4. Dans `jeu/compte.js`, remplacer l’adresse du projet et sa clé publique.
5. Refaire les réglages de connexion (adresse du site, e-mails), qui ne sont pas dans ces fichiers.

## Ajouter une table ou une fonction

Tout ce qui est créé dans `public` est fermé aux joueurs tant qu’on n’a pas ouvert l’accès exprès, avec un `grant` comme dans `04-acces.sql`.
Une nouvelle table a aussi besoin de `enable row level security` et de ses règles.

## Ce qui n’est pas ici

Ces fichiers ne contiennent pas les parties des joueurs : elles sont copiées chaque nuit, chiffrées, dans le dépôt privé `mossyvale-sauvegardes`. Ne jamais les mettre dans ce dépôt public.
Ne jamais envoyer ici le vrai nom du canal, une adresse e-mail ou une clé d’administration.
