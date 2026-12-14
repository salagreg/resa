# Résa

Application web de réservation des salles du campus (Node.js 26, Express, PostgreSQL 17).

## Prérequis

- [Git](https://git-scm.com/downloads)
- [Docker](https://www.docker.com/products/docker-desktop/) avec Compose v2 (`docker compose version`)
- [Node.js 26](https://nodejs.org/), idéalement via [nvm](https://github.com/nvm-sh/nvm) : nécessaire pour les hooks Git (Lab 2) et pour développer hors conteneur

## Démarrer en 3 commandes

```bash
git clone https://github.com/salagreg/resa.git && cd resa
cp .env.example .env        # puis remplace PGPASSWORD (lettres et chiffres uniquement)
docker compose up --build
```

Ouvre <http://localhost:3000> : les salles F204, F205… et les réservations s'affichent.

## Configuration (`.env`)

`.env` n'est **jamais** versionné ; le modèle est [.env.example](.env.example). La bibliothèque `pg` lit directement les variables `PG*`.

| Variable                | Rôle                                  | Valeur en local |
| ----------------------- | ------------------------------------- | --------------- |
| `PORT`                  | port de l'application                 | `3000`          |
| `PGHOST`                | hôte PostgreSQL                       | `localhost`     |
| `PGPORT`                | port PostgreSQL publié sur ta machine | `5433`          |
| `PGUSER` / `PGDATABASE` | utilisateur et base                   | `resa` / `resa` |
| `PGPASSWORD`            | mot de passe                          | à choisir       |

Dans Docker Compose, `PGHOST` et `PGPORT` sont surchargés (`db` et `5432`) : dans le réseau Compose, la base est joignable par le nom de son service.

## Développer sans reconstruire l'image

```bash
nvm use                     # version de .nvmrc
npm ci
docker compose up -d db     # uniquement PostgreSQL, publié sur 127.0.0.1:5433
npm run dev                 # http://localhost:3000, redémarre à chaque modification
```

## Scripts npm

| Commande         | Effet                                                                   |
| ---------------- | ----------------------------------------------------------------------- |
| `npm start`      | Lance le serveur                                                        |
| `npm run dev`    | Lance le serveur et le redémarre à chaque modification (`node --watch`) |
| `npm run doctor` | Vérifie ton poste : Node, npm, git, Docker, `.env` non versionné        |
| `npm test`       | Lance les tests unitaires (Jest)                                        |
| `npm run lint`   | Analyse le code avec ESLint                                             |
| `npm run format` | Formate tout le projet avec Prettier                                    |

## Dépannage

Commence par `npm run doctor`.

| Symptôme                                    | Solution                                                                                              |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `port is already allocated` / `EADDRINUSE`  | Port déjà utilisé : change `PORT` (application) ou `PGPORT` (base) dans `.env`.                       |
| `password authentication failed`            | Le volume garde l'ancien mot de passe : `docker compose down -v`, puis `docker compose up --build`.   |
| Modification de `db/init.sql` sans effet    | `init.sql` ne s'exécute que sur un volume vide : `docker compose down -v` pour réinitialiser la base. |
| `Variables d'environnement manquantes`      | `.env` absent ou incomplet : `cp .env.example .env`.                                                  |
| Linux : `permission denied ... docker.sock` | `sudo usermod -aG docker $USER`, puis déconnecte-toi et reconnecte-toi.                               |
| `Cannot connect to the Docker daemon`       | Lance Docker Desktop (Linux : `sudo systemctl start docker`).                                         |

## Contribuer

1. Pars de `main` à jour et crée une branche par ticket : `feat/<ticket>-<sujet>`, `fix/<ticket>-<sujet>`…
2. `npm install` active les hooks Git (Husky).
3. Ouvre une pull request vers `main` et référence le ticket (`Closes #12`).

Un ticket se commence selon la [Definition of Ready](docs/definition-of-ready.md) et se termine selon la [Definition of Done](docs/definition-of-done.md).

### Messages de commit

Le projet suit [Conventional Commits](https://www.conventionalcommits.org/fr/) : `type(portée): description`.

- Types : `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Description à l'impératif, en minuscule, sans point final ; première ligne de 72 caractères maximum.
- Changement incompatible : `!` après le type ou `BREAKING CHANGE:` en pied de message.

Exemple : `fix(reservations): refuser les créneaux qui se chevauchent`

Le hook `commit-msg` (commitlint) refuse les messages non conformes, par exemple `git commit -m "update"`.

### Qualité du code

Le hook `pre-commit` (lint-staged) lance secretlint, ESLint et Prettier sur les seuls fichiers indexés : un secret (mot de passe, jeton, chaîne de connexion) bloque le commit. Un fichier `.env` ajouté de force (`git add -f`) est refusé aussi.

## Équipe

- Gregory Sala ([@salagreg](https://github.com/salagreg))
