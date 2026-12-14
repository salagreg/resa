# Definition of Done

Un ticket est terminé quand :

## Fonctionnel

- [ ] tous les critères d'acceptation sont vérifiés
- [ ] l'application démarre avec `docker compose up --build`

## Qualité

- [ ] `npm test` passe ; toute règle métier ajoutée ou corrigée est couverte par un test
- [ ] `npm run lint` et `npm run format:check` passent
- [ ] la documentation (README) est à jour si l'usage change

## Sécurité

- [ ] aucun secret dans le code ni dans les commits
- [ ] `npm audit --audit-level=high` ne signale rien
- [ ] les saisies sont validées côté serveur, les requêtes SQL paramétrées, les données affichées comme du texte

## Livraison

- [ ] les commits suivent Conventional Commits
- [ ] la pull request est relue et approuvée par un autre membre de l'équipe
- [ ] elle est fusionnée dans `main` et le ticket est fermé
