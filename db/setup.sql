-- Author: Khiem Vo (Database & Backend)
-- The server runs this on every start. It only adds what's missing and never deletes data.
CREATE TABLE IF NOT EXISTS players (
  id          SERIAL PRIMARY KEY,
  username    VARCHAR(30) UNIQUE NOT NULL CHECK (username ~ '^[A-Za-z0-9_]{2,30}$'),
  animal      VARCHAR(20) NOT NULL DEFAULT 'jackrabbit' CHECK (animal IN ('jackrabbit', 'fox', 'tortoise')),
  biome       VARCHAR(20) NOT NULL DEFAULT 'desert' CHECK (biome IN ('desert', 'forest', 'snow')),
  difficulty  VARCHAR(10) NOT NULL DEFAULT 'normal' CHECK (difficulty IN ('easy', 'normal', 'hard'))
);

CREATE TABLE IF NOT EXISTS words (
  word   VARCHAR(10) PRIMARY KEY CHECK (word ~ '^[a-z]{2,10}$'),
  biome  VARCHAR(20) CHECK (biome IN ('desert', 'forest', 'snow'))  -- NULL = any biome
);

CREATE TABLE IF NOT EXISTS runs (
  id         SERIAL PRIMARY KEY,
  player_id  INTEGER REFERENCES players(id),  -- NULL = guest
  score      INTEGER NOT NULL CHECK (score >= 0),
  distance   INTEGER NOT NULL CHECK (distance >= 0),
  wpm        INTEGER NOT NULL CHECK (wpm >= 0),
  accuracy   NUMERIC(4,1) NOT NULL CHECK (accuracy BETWEEN 0 AND 100),
  played_at  TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO words (word, biome)
SELECT unnest(string_to_array(list, ' ')), biome FROM (VALUES
  ('sun trail dust hop dash sprint ridge breeze shadow pebble burrow dawn dusk wind storm river stone cliff comet swift', NULL),
  ('sand dune mesa heat canyon sage yucca coyote lizard cactus', 'desert'),
  ('pine maple meadow acorn fern moss owl badger cedar creek', 'forest'),
  ('frost glacier icicle tundra sled mitten igloo polar chill penguin', 'snow')
) AS seed(list, biome)
ON CONFLICT (word) DO NOTHING;