#!/usr/bin/env bash
# Authored by Claude with instruction from Eric Holm
# Creates (first run) or starts (later runs) a local PostgreSQL container for development,
# then applies db/setup.sql (tables + words) and db/dev-seed.sql (sample players and runs).
# Safe to run any number of times: it never deletes data.
#
# Usage:   ./scripts/db-start.sh
# Options (environment variables):
#   DB_PORT=5433 ./scripts/db-start.sh   use a different host port (default 5432)
#   NO_SEED=1    ./scripts/db-start.sh   skip the sample players/runs
set -euo pipefail

CONTAINER=typing-runner-db
VOLUME=typing-runner-data
IMAGE=postgres:16
DB_USER=typing
DB_PASSWORD=typing
DB_NAME=typing_runner
DB_PORT="${DB_PORT:-5432}"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is not installed. Get Docker Desktop: https://www.docker.com/products/docker-desktop/" >&2
  exit 1
fi
if ! docker info >/dev/null 2>&1; then
  echo "Docker is not running. Start Docker Desktop and try again." >&2
  exit 1
fi

if [ -z "$(docker ps -aq -f name="^${CONTAINER}$")" ]; then
  echo "Creating container $CONTAINER on port $DB_PORT..."
  docker run -d --name "$CONTAINER" \
    -e POSTGRES_USER="$DB_USER" -e POSTGRES_PASSWORD="$DB_PASSWORD" -e POSTGRES_DB="$DB_NAME" \
    -p "$DB_PORT:5432" -v "$VOLUME:/var/lib/postgresql/data" \
    "$IMAGE" >/dev/null
elif [ -z "$(docker ps -q -f name="^${CONTAINER}$")" ]; then
  echo "Starting existing container $CONTAINER..."
  docker start "$CONTAINER" >/dev/null
else
  echo "Container $CONTAINER is already running."
fi

# Check over TCP so we don't catch the temporary server Postgres runs during first-time setup.
printf "Waiting for PostgreSQL"
for _ in $(seq 1 30); do
  if docker exec "$CONTAINER" pg_isready -h 127.0.0.1 -U "$DB_USER" -d "$DB_NAME" >/dev/null 2>&1; then
    echo " ready."
    break
  fi
  printf "."
  sleep 1
done
if ! docker exec "$CONTAINER" pg_isready -h 127.0.0.1 -U "$DB_USER" -d "$DB_NAME" >/dev/null 2>&1; then
  echo " timed out. Check the logs with: docker logs $CONTAINER" >&2
  exit 1
fi

run_sql() {
  docker exec -i -e PGOPTIONS="-c client_min_messages=warning" "$CONTAINER" psql -q -v ON_ERROR_STOP=1 -h 127.0.0.1 -U "$DB_USER" -d "$DB_NAME" < "$1"
}

echo "Applying db/setup.sql..."
run_sql "$ROOT/db/setup.sql"

if [ -z "${NO_SEED:-}" ]; then
  echo "Applying db/dev-seed.sql..."
  run_sql "$ROOT/db/dev-seed.sql"
fi

PORT_NOTE=""
[ "$DB_PORT" != "5432" ] && PORT_NOTE="DATABASE_URL=postgres://$DB_USER:$DB_PASSWORD@localhost:$DB_PORT/$DB_NAME "

cat <<EOF

Database is up: postgres://$DB_USER:$DB_PASSWORD@localhost:$DB_PORT/$DB_NAME
  Run the app:  cd backend && npm install && ${PORT_NOTE}npm start
  SQL shell:    docker exec -it $CONTAINER psql -U $DB_USER $DB_NAME
  Stop:         docker stop $CONTAINER
  Wipe & reset: docker rm -f $CONTAINER && docker volume rm $VOLUME
EOF
