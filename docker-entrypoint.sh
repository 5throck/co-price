#!/bin/sh
set -e

echo "Starting Docker Entrypoint..."

# 1. Ensure the prisma directory is writable for SQLite
# (In case it's a mounted volume with different UID/GID)
# Note: In some environments, chmod might fail if not root, 
# but the Dockerfile handles the user setup.

# 2. Sync database schema
echo "Syncing database schema..."
if prisma db push --accept-data-loss; then
  echo "Database schema sync successful."
else
  echo "Database schema sync failed! Check logs."
fi

# 3. Start the application
echo "Starting Next.js server..."
exec node server.js
