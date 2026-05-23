#!/bin/bash
# scripts/audit.sh
# Documentation audit for Pricing-Mgmt-Simulation.
# Runs all checks and reports every issue at once.

FAILED=0
echo "--- Documentation Audit ---"

# 1. Absolute Path Check
ABS_PATHS=$(grep -rEi "[A-Z]:\\\\|/Users/|/home/" . \
  --include="*.md" \
  | grep -vE "node_modules|\.git|\.claude|\.gemini|\.next|dist|CLAUDE\.md|GEMINI\.md|gemini\.md")
if [ -n "$ABS_PATHS" ]; then
  echo "  [!] Absolute paths detected in docs:"
  echo "$ABS_PATHS" | head -n 5
  FAILED=1
fi

# 2. Broken link check in markdown files
while read -r file; do
  # Backslash in markdown links (Windows-only style)
  if grep -q '\[.*\](.*\\.*)' "$file" 2>/dev/null; then
    echo "  [!] Backslash in link: $file — use forward slashes"
    FAILED=1
  fi

  links=$(grep -o '\[.*\]([^#)]*)' "$file" 2>/dev/null \
    | sed -E 's/.*\]\(([^# )]+)\).*/\1/' \
    | grep -vE "^http|^mailto:|^#|YYYY-MM-DD|\.\./\.\.")
  for link in $links; do
    decoded_link=$(echo "$link" | sed 's/%20/ /g')
    dir=$(dirname "$file")
    target="$dir/$decoded_link"
    if [ ! -e "$target" ]; then
      echo "  [!] Broken link in $file -> $link"
      FAILED=1
    fi
  done
done < <(find . -name "*.md" \
  -not -path "*/node_modules/*" \
  -not -path "*/.git/*" \
  -not -path "*/.claude/*" \
  -not -path "*/.next/*" \
  -not -path "*/dist/*")

# 3. Script pairing check (.sh must have .ps1 pair and vice versa)
for script in scripts/*; do
  base=$(basename "$script" | sed 's/\.[^.]*$//')
  ext="${script##*.}"
  if [[ "$ext" == "sh" ]]; then
    if [ ! -f "scripts/$base.ps1" ]; then
      echo "  [!] Missing .ps1 pair for scripts/$base.sh"
      FAILED=1
    fi
  elif [[ "$ext" == "ps1" ]]; then
    if [ ! -f "scripts/$base.sh" ]; then
      echo "  [!] Missing .sh pair for scripts/$base.ps1"
      FAILED=1
    fi
  fi
done

# 4. PRD.md existence check (Core Rule: Math Integrity)
if [ ! -f "docs/PRD.md" ]; then
  echo "  [!] docs/PRD.md not found — required for Math Integrity rule"
  FAILED=1
fi

# 5. CHANGELOG.md existence check
if [ ! -f "CHANGELOG.md" ]; then
  echo "  [!] CHANGELOG.md not found — run /changelog to create it"
  FAILED=1
fi

# 9. Active CRITICAL security advisories (warn only — does not fail audit)
if [ -d "security" ] && ls security/*.md 2>/dev/null | grep -q .; then
  _critical=0
  for _f in security/*.md; do
    [ -f "$_f" ] || continue
    if grep -q "^severity: CRITICAL" "$_f" && grep -q "^status: active" "$_f"; then
      _critical=$((_critical + 1))
    fi
  done
  if [ "$_critical" -gt 0 ]; then
    echo -e "\033[33m[WARN]\033[0m security/: $_critical active CRITICAL advisory/advisories — run /security-check to review"
  fi
fi

if [ $FAILED -ne 0 ]; then
  echo "Audit FAILED."
  exit 1
fi

echo "Audit PASSED."
exit 0
