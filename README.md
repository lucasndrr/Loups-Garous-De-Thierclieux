# Meneur de Thiercelieux

L'assistant du meneur pour **Les Loups-Garous de Thiercelieux**.

Site : https://lucasndrr.github.io/Loups-Garous-De-Thierclieux/

- Choisis les cartes (jeu de base, Nouvelle Lune, Personnages, Le Pacte, et quelques rôles en plus). Le site signale les compositions qui posent problème.
- Il te donne le texte à lire, appel par appel, dans le bon ordre.
- Les cartes Événement de Nouvelle Lune : le site en tire une chaque matin et rappelle son effet au bon moment.
- La table vue du dessus : place les prénoms et les personnages, et le téléphone te guide vers le joueur à regarder.
- L'ordre d'appel suit le livret du Pacte.
- Un carnet pour noter le couple de Cupidon, les potions de la Sorcière, le flair du Renard…
- Les règles spéciales sont gérées, et l'écran de fin s'affiche tout seul.
- Touche le **i** d'une carte pour savoir ce qu'elle fait et comment elle interagit avec les autres.
- Pendant la nuit, chaque rôle a son effet.
- Charge tes propres cartes avant la première partie, avec un fichier ou des photos : elles s'affichent partout, et elles restent sur ton appareil. **Télécharger mes cartes** en fait un fichier pour un autre appareil.

## Installer sur iPhone

Ouvre le site dans Safari, touche **Partager**, puis **Sur l'écran d'accueil**. Après une première ouverture avec du réseau, il marche hors ligne.

## Bon à savoir

- Tes photos et les prénoms des joueurs restent sur ton téléphone. Ils ne sont jamais envoyés ici.
- Pour passer tes photos d'un téléphone à l'autre : **Plus**, **Mes cartes**, puis **Sauvegarder mes photos** et **Restaurer une sauvegarde**.
- Site de fan, sans lien avec les éditeurs du jeu. Aucune illustration officielle n'est incluse.

## Fichiers

- `index.html` : la page
- `css/style.css`
- `js/cartes.js`, `js/textes.js`, `js/evenements.js`, `js/fiches.js` : les cartes et les textes
- `js/regles.js` : ordre des appels, morts, victoires
- `js/composition.js`, `js/selection.js` : choix des cartes
- `js/jeu.js`, `js/table.js`, `js/feu.js` : la partie et la table
- `js/animations.js`, `js/cinema.js`, `js/scenes.js`, `js/vivantes.js` : les animations
- `sw.js` : le mode hors ligne

Pas de build. Pour tester en local : `python3 -m http.server` puis http://localhost:8000
