# Project Status

_Last reviewed: 2026-12-16 (`main` @ d3050bf)_

## Minimum Requirements

| Requirement | Status | Notes |
|---|---|---|
| Final report | ❌ Not started | Title, description and task distribution can come from this README. Still need the AI-use notes from everyone, a schema/ERD diagram, and screenshots (game, leaderboard, login, settings) |
| 3+ tables, 10+ fields | ✅ Met | `players` (5) + `words` (2) + `runs` (7) = **14 fields** |
| External JS and CSS | ✅ Met | All JS in `server/public/js/`, CSS in `server/public/css/style.css`; no inline `<script>` or `<style>` in views |
| Zip with SQL export of DB records | ❌ Not done | Export with `pg_dump`; leave `node_modules/` and `.idea/` out of the zip |

## Feature Requirements

| # | Requirement | Pts | Status | Where it's met / what's left |
|---|---|---|---|---|
| 1 | 3+ form element types | 15 | ✅ Met | Settings page: text (username), checkbox (change username), radio (animal, difficulty), select (biome). Login modal: text |
| 2 | Web storage or sessions | 15 | ✅ Met | `express-session` for login/logout (`/api/me`, `/api/logout`); localStorage for username and settings, which `game.js` reads before the game starts |
| 3 | Update records (pre-filled, 3+ fields) | 15 | 🟡 Mostly met | `POST /api/setting` updates username, animal, biome, difficulty (4 fields). Form is pre-filled from localStorage instead of the DB. A duplicate or invalid username sends back an error page because the error handler sits above the settings routes in `app.js` |
| 4 | Add records | 15 | ✅ Met | Logging in with a new name INSERTs a player; finishing a game INSERTs a run |
| 5 | 50+ lines client JS | 15 | ✅ Met | About 620 lines across `game.js`, `api.js`, `leaderboard.js`, `player-info.js`, `setting.js` |
| 6 | 2+ Web APIs + where the fetch calls are | 15 | 🟡 APIs done | Six local APIs work. The report still needs the fetch-call list below |
| 7 | Professional design, no typos | 10 | 🟡 Partial | Bootstrap covers the CSS requirement. To fix: Login and Logout buttons both show at once; name differs ("Typing Game" vs "Typing Runner"); settings page has no player panel; Bootstrap CSS and JS versions differ; final typo check |

## Fetch Call Locations

| File | API | Purpose |
|---|---|---|
| `server/public/js/api.js` | `GET /api/words` | Load the word list for the chosen biome |
| `server/public/js/api.js` | `POST /api/runs` | Save a finished run |
| `server/public/js/leaderboard.js` | `GET /api/leaderboard` | Load the top 10 scores |
| `server/public/js/player-info.js` | `POST /api/players/:username` | Log in (creates the player if new) |
| `server/public/js/player-info.js` | `POST /api/logout` | Log out |
| `server/public/js/setting.js` | `GET /api/me` | Check who is logged in |
| `server/public/js/setting.js` | `POST /api/setting` | Save updated settings and username |

## Remaining Work (highest priority first)

1. Write the final report and take screenshots
2. Export the database to SQL and build the zip
3. Fix the settings update errors: move the error handler to the bottom of `app.js` and show a "username taken" message
4. Validate usernames on login and settings; store guests as no username instead of `"Guest"`
5. Show only Login or Logout; pick one project name; check all text for typos
6. Remove the `.idea/` folder from the repo and add it to `.gitignore`
7. End-to-end test: new and existing login → change settings → play → run saved → leaderboard (also as a guest)
