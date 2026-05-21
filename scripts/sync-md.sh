#!/bin/bash
# scripts/sync-md.sh
# PostToolUse hook wrapper — runs audit.sh after every Write/Edit.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "--- Post-Edit Audit Hook ---"
bash "$SCRIPT_DIR/audit.sh"
exit $?
