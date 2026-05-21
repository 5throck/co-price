#!/bin/bash
# scripts/git-sync.sh
# Usage: ./scripts/git-sync.sh [message]
# Commits and pushes all changes to the current branch (no audit, no PR).

MESSAGE=${1:-"chore: auto-sync"}
BRANCH=$(git rev-parse --abbrev-ref HEAD)

echo "--- Git Sync ---"
echo "Branch: $BRANCH"

git add -A

if ! git diff --cached --quiet; then
  git commit -m "$MESSAGE"
  git push origin "$BRANCH"
  echo "Successfully synced to Git."
else
  echo "No changes to sync."
fi
