#!/bin/bash
# scripts/dev-sync.sh
# Usage: ./scripts/dev-sync.sh "type: summary"
# Full sync pipeline: audit → memory log → git commit → push → GitHub PR

MESSAGE=$1
DATE=$(date +%Y-%m-%d)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MEMORY_DIR="$SCRIPT_DIR/../memory"
MEMORY_FILE="$MEMORY_DIR/$DATE.md"
INDEX_FILE="$MEMORY_DIR/MEMORY.md"

echo "--- Dev Sync ---"

# 1. Run audit — abort on failure
bash "$SCRIPT_DIR/audit.sh" || exit 1

# 2. Check/create today's memory log
if [ ! -f "$MEMORY_FILE" ]; then
  echo "Memory log for today not found. Auto-creating $DATE.md..."
  mkdir -p "$MEMORY_DIR"
  {
    echo "# Development Log — $DATE"
    echo ""
    echo "<!-- Auto-created by dev-sync.sh. Add entries below. -->"
    echo ""
    echo "## $(date '+%H:%M') — Session"
    echo ""
    echo "<!-- Describe what was done today -->"
  } > "$MEMORY_FILE"
  echo "Created: $MEMORY_FILE"
fi

# 3. Update MEMORY.md index if entry for today is missing
if [ -f "$INDEX_FILE" ] && ! grep -q "\[$DATE\]($DATE.md)" "$INDEX_FILE"; then
  echo "Updating memory index..."

  SUMMARY="Development update"
  if [[ $MESSAGE =~ :[[:space:]]*(.*) ]]; then
    SUMMARY="${BASH_REMATCH[1]}"
  fi

  NEW_ENTRY="| [$DATE]($DATE.md) | $SUMMARY |"
  awk -v entry="$NEW_ENTRY" '
    /^\|---/ { print; print entry; next }
    { print }
  ' "$INDEX_FILE" > "$INDEX_FILE.tmp" && mv "$INDEX_FILE.tmp" "$INDEX_FILE"
fi

# 4. Commit message
if [ -z "$MESSAGE" ]; then
  echo -n "Enter commit message (e.g., feat: add pricing formula): "
  read -r MESSAGE
fi
if [ -z "$MESSAGE" ]; then
  echo "Error: Commit message is required."
  exit 1
fi

# 5. Git commit
echo "Committing..."
git add -A
git commit -m "$MESSAGE"

# 6. Push
BRANCH=$(git branch --show-current)
BASE_BRANCH="$BRANCH"

if [ "$BRANCH" = "main" ] || [ "$BRANCH" = "master" ]; then
  COMMIT_HASH=$(git rev-parse HEAD)
  SLUG=$(echo "$MESSAGE" | sed 's/\[.*\]//g' | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]/-/g' | sed 's/--*/-/g' | sed 's/^-//;s/-$//' | cut -c1-40)
  PR_BRANCH="pr/$(date +%Y%m%d-%H%M%S)-${SLUG:-update}"

  echo "→ Creating PR branch: $PR_BRANCH"
  git checkout -b "$PR_BRANCH" "$COMMIT_HASH"
  git checkout "$BASE_BRANCH"
  git reset --hard HEAD~1
  git checkout "$PR_BRANCH"
  BRANCH="$PR_BRANCH"
fi

echo "→ Pushing $BRANCH to origin"
git push -u origin "$BRANCH" 2>&1

# 7. Create GitHub PR (skip if already exists)
EXISTING_PR=$(gh pr view --json number -q '.number' 2>/dev/null)
if [ -n "$EXISTING_PR" ]; then
  echo "PR #$EXISTING_PR already exists."
else
  TITLE=$(git log -1 --pretty=format:"%s")
  COMMITS=$(git log "${BASE_BRANCH}..HEAD" --pretty=format:"- %s" 2>/dev/null | head -20)
  BODY="## Summary

${COMMITS:-$(git log -1 --pretty=format:"- %s")}

## Branch
\`$BRANCH\` → \`$BASE_BRANCH\`"

  echo "→ Creating GitHub PR: $TITLE"
  gh pr create --title "$TITLE" --body "$BODY" --base "$BASE_BRANCH" --head "$BRANCH" 2>&1 \
    && echo "✓ PR created" || echo "PR creation failed — check: gh auth status"
fi

echo "Sync complete!"
