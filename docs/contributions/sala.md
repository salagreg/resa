# Contribution — Gregory Sala

## Contexte

Projet réalisé seul : Résa, application web de réservation des salles du campus (Node.js, Express, PostgreSQL).

## Mon rôle

Le code a été produit avec une forte assistance de l'IA. Mon rôle a surtout consisté à piloter et à valider :

- demander un état des lieux du projet, puis confier la réalisation des tickets à Claude Code
- tester l'application en local : réservation, refus des doublons, contrôles de saisie, recherche, affichage sur petit écran
- questionner les résultats : affichage d'un titre contenant du HTML (#12), présence de `.env` dans l'historique Git (#3)
- valider le démarrage avec le README sur ma machine (#1)
- vérifier qu'un push direct sur `main` est refusé, capture à l'appui (#6)
- accepter une exception administrateur limitée aux pull requests, car je suis seul sur le projet (#6)

## Environnement de développement

| Ticket                                          | Sujet                              | Commit                                                     |
| ----------------------------------------------- | ---------------------------------- | ---------------------------------------------------------- |
| [#1](https://github.com/salagreg/resa/issues/1) | README et démarrage en 3 commandes | [2d56f17](https://github.com/salagreg/resa/commit/2d56f17) |
| [#2](https://github.com/salagreg/resa/issues/2) | Version de Node.js                 | [71f9925](https://github.com/salagreg/resa/commit/71f9925) |
| [#3](https://github.com/salagreg/resa/issues/3) | Mot de passe versionné             | [ccbd103](https://github.com/salagreg/resa/commit/ccbd103) |
| [#4](https://github.com/salagreg/resa/issues/4) | Conteneurisation                   | [2a12ecf](https://github.com/salagreg/resa/commit/2a12ecf) |
| [#5](https://github.com/salagreg/resa/issues/5) | Configuration de l'éditeur         | [977e63c](https://github.com/salagreg/resa/commit/977e63c) |

Ces commits du 26/11 ont eux aussi été réalisés par Claude, même si leur message ne le mentionne pas.

Ils sont regroupés dans la PR [#21](https://github.com/salagreg/resa/pull/21).

## Travaux réalisés avec l'assistance de Claude Code

Pour les tickets ci-dessous, le code, les tests et les pull requests ont été produits par Claude Code, à ma demande.

| Ticket                                            | Sujet                                     | Pull request                                    |
| ------------------------------------------------- | ----------------------------------------- | ----------------------------------------------- |
| [#6](https://github.com/salagreg/resa/issues/6)   | Protection de `main`                      | réglage GitHub                                  |
| [#7](https://github.com/salagreg/resa/issues/7)   | Messages de commit                        | [#22](https://github.com/salagreg/resa/pull/22) |
| [#8](https://github.com/salagreg/resa/issues/8)   | Lint et format                            | [#23](https://github.com/salagreg/resa/pull/23) |
| [#9](https://github.com/salagreg/resa/issues/9)   | Blocage des secrets                       | [#24](https://github.com/salagreg/resa/pull/24) |
| [#10](https://github.com/salagreg/resa/issues/10) | Dépendances vulnérables                   | [#25](https://github.com/salagreg/resa/pull/25) |
| [#11](https://github.com/salagreg/resa/issues/11) | Injection SQL                             | [#26](https://github.com/salagreg/resa/pull/26) |
| [#12](https://github.com/salagreg/resa/issues/12) | XSS dans les titres                       | [#27](https://github.com/salagreg/resa/pull/27) |
| [#13](https://github.com/salagreg/resa/issues/13) | En-têtes HTTP et erreurs                  | [#28](https://github.com/salagreg/resa/pull/28) |
| [#14](https://github.com/salagreg/resa/issues/14) | Chevauchement des réservations            | [#29](https://github.com/salagreg/resa/pull/29) |
| [#15](https://github.com/salagreg/resa/issues/15) | Validation des entrées                    | [#30](https://github.com/salagreg/resa/pull/30) |
| [#16](https://github.com/salagreg/resa/issues/16) | Accessibilité                             | [#31](https://github.com/salagreg/resa/pull/31) |
| [#17](https://github.com/salagreg/resa/issues/17) | Affichage mobile                          | [#32](https://github.com/salagreg/resa/pull/32) |
| [#18](https://github.com/salagreg/resa/issues/18) | Definition of Ready et Definition of Done | [#33](https://github.com/salagreg/resa/pull/33) |
| [#19](https://github.com/salagreg/resa/issues/19) | Version 1.0.0                             | [#34](https://github.com/salagreg/resa/pull/34) |

## Difficultés rencontrées

- Mener ce projet en parallèle de plusieurs autres : c'est ce qui m'a conduit à déléguer la réalisation.
- Comprendre qu'un titre HTML affiché en toutes lettres est le résultat attendu, et non un bug.

## Ce que j'ai appris

- **Secrets et Git** : en demandant pourquoi `.env` était versionné, j'ai compris que supprimer un fichier ne l'efface pas de l'historique. Un mot de passe publié doit être changé.
- **XSS** : en testant un titre contenant du HTML, j'ai vu qu'une donnée saisie par un utilisateur doit s'afficher comme du texte, sans jamais être exécutée.
- **Protection de branche** : en essayant de pousser sur `main`, j'ai constaté que GitHub peut imposer le passage par une pull request, même à l'administrateur.
