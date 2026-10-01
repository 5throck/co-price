#!/bin/sh
set -e

echo "Starting Docker Entrypoint..."

# 1. Ensure the prisma directory is writable for SQLite
# (In case it's a mounted volume with different UID/GID)
# Note: In some environments, chmod might fail if not root,
# but the Dockerfile handles the user setup.

# 2. Apply committed migrations.
# migrate deploy never drops data (unlike `db push --accept-data-loss`) and,
# under `set -e`, a failed sync aborts startup instead of letting the app run
# against a drifted schema.
echo "Applying prisma migrations..."
prisma migrate deploy
echo "Database schema sync successful."

# 3. Start the application
echo "Starting Next.js server..."
exec node server.js
