#!/bin/sh
set -e

echo "Starting Docker Entrypoint..."

# 1. Ensure the prisma directory is writable for SQLite
# (In case it's a mounted volume with different UID/GID)
# Note: In some environments, chmod might fail if not root, 
# but the Dockerfile handles the user setup.

# 2. Sync database schema
echo "Syncing database schema..."
npx prisma db push --accept-data-loss

# 3. Start the application
echo "Starting Next.js server..."
exec node server.js
