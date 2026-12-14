// Author: Khiem Vo (Database & Backend)
// Express server: hosts the game and an API backed by PostgreSQL. $1, $2... placeholders keep input out of the SQL.
const fs = require("fs");
const path = require("path");
const express = require("express");
const session = require('express-session');
const { Pool } = require("pg");

const db = new Pool({ connectionString: process.env.DATABASE_URL || "postgres://typing:typing@localhost:5432/typing_runner" });
const root = path.join(__dirname, "..");
const app = express();
app.use(express.json()); // lets req.body read JSON sent by fetch()
app.use(express.urlencoded({ extended: true })); // lets req.body read <form> posts
app.set("view engine", "ejs");
app.use(express.static("public"));
// use express sessions
app.use(session( {
  secret: 'cst336-group',
  resave: false,
  saveUninitialized: false
}));


// Pass the logged-in username (or null) to the page
app.get("/", (req, res) => {
  res.render("index", { username: req.session.username || null });
});

// Who is logged in right now?
app.get("/api/me", (req, res) => {
  res.json({ username: req.session.username || null });
});

// Log out: clear the session
app.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ loggedOut: true });
  });
});
// app.use("/js", express.static(path.join(root, "js"))); // only the game files are public

app.get("/api/words", async (req, res) => {
  const { rows } = await db.query("SELECT word FROM words WHERE biome IS NULL OR biome = $1", [req.query.biome]);
  res.json(rows.map((r) => r.word));
});

app.post("/api/runs", async (req, res) => {
  const r = req.body || {};
  // use the logged-in player if there is one
  if (req.session.username) {
    r.username = req.session.username;
  }
  console.log(r);
  try {
    await db.query(
        "INSERT INTO runs (player_id, score, distance, wpm, accuracy) VALUES ((SELECT id FROM players WHERE username = $1), $2, $3, $4, $5)",
        [r.username, r.score, r.distance, r.wpm, r.accuracy]);
    res.status(201).json({ saved: true });
  }
  catch (e) {
    console.error('/api/runs: ', e);
    res.status(500).json({ saved: false, error: e });
  }
  
  
});

app.get("/api/leaderboard", async (req, res) => {
  const { rows } = await db.query(`SELECT COALESCE(username, 'guest') AS username, score, wpm, accuracy
    FROM runs LEFT JOIN players ON players.id = runs.player_id ORDER BY score DESC LIMIT 10`);
  res.json(rows);
});

// Sign in (creates the player if new). Send { animal, biome, difficulty } to change their saved settings.
app.post("/api/players/:username", async (req, res) => {
  const { animal, biome, difficulty } = req.body || {};
  const { rows } = await db.query(`INSERT INTO players (username) VALUES ($1) ON CONFLICT (username) DO UPDATE SET
    animal = COALESCE($2, players.animal), biome = COALESCE($3, players.biome), difficulty = COALESCE($4, players.difficulty)
    RETURNING username, animal, biome, difficulty`, [req.params.username, animal, biome, difficulty]);
  req.session.username = rows[0].username; // remember this player as logged in
  res.json(rows[0]);
});

// Bad data (failed CHECK, not a number, missing value, broken JSON) gets a 400; anything else is a 500.
app.use((err, req, res, next) => {
  const bad = err.status === 400 || /^2[23]/.test(err.code);
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ error: bad ? "Invalid data" : "Server error" });
});



// Create any missing tables and words, then start. Render sets PORT.
db.query(fs.readFileSync(path.join(root, "db", "setup.sql"), "utf8"))
  .then(() => app.listen(process.env.PORT || 3000, () => console.log("Server running")))
  .catch((err) => { console.error("Database setup failed:", err.message); process.exit(1); });