require("dotenv").config();

const missing = ["PGHOST", "PGUSER", "PGPASSWORD", "PGDATABASE"].filter(
  (name) => !process.env[name],
);
if (missing.length > 0) {
  console.error(
    `Variables d'environnement manquantes : ${missing.join(", ")}. ` +
      "Copie .env.example en .env (cp .env.example .env) et complète-le.",
  );
  process.exit(1);
}

const app = require("./app");

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Résa démarré sur http://localhost:${port}`);
});
