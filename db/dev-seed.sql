-- Authored by Claude with instruction from Eric Holm
-- Sample data for LOCAL development only (applied by scripts/db-start.sh, never by the server).
-- Safe to re-run: players are skipped if they exist, and runs are only added to an empty table.
INSERT INTO players (username, animal, biome, difficulty) VALUES
  ('speedy_fox',   'fox',        'forest', 'hard'),
  ('desert_hare',  'jackrabbit', 'desert', 'normal'),
  ('slow_steady',  'tortoise',   'snow',   'easy'),
  ('test_user',    'jackrabbit', 'desert', 'normal')
ON CONFLICT (username) DO NOTHING;

INSERT INTO runs (player_id, score, distance, wpm, accuracy, played_at)
SELECT (SELECT id FROM players WHERE username = s.username), s.score, s.distance, s.wpm, s.accuracy,
       NOW() - s.ago
FROM (VALUES
  ('speedy_fox',  4820, 1960, 92, 97.5, INTERVAL '2 hours'),
  ('speedy_fox',  4105, 1710, 85, 95.0, INTERVAL '1 day'),
  ('desert_hare', 3550, 1480, 71, 93.2, INTERVAL '3 hours'),
  ('desert_hare', 2980, 1250, 64, 90.8, INTERVAL '2 days'),
  ('slow_steady', 1720,  820, 38, 99.1, INTERVAL '5 hours'),
  ('test_user',    900,  430, 30, 82.4, INTERVAL '30 minutes'),
  (NULL,          2210,  990, 52, 88.0, INTERVAL '1 hour'),   -- guest run
  (NULL,          1340,  640, 41, 85.5, INTERVAL '4 days')    -- guest run
) AS s(username, score, distance, wpm, accuracy, ago)
WHERE NOT EXISTS (SELECT 1 FROM runs);
