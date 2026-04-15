#!/usr/bin/env bash
set -u
set -o pipefail

# reset-demo.sh — Restore demo to a clean starting state.
#
# Idempotent: running twice in a row is a no-op.
#
#   1. Checkout main (if possible)
#   2. Close and delete the feature branch PR (remote branch removed as a side effect)
#   3. Delete the local branch if it still exists
#   4. Fetch --prune so remote-tracking refs are tidy
#   5. Verify tree is clean and HEAD = demo-baseline
#
# Never destructively resets unrelated work — if main HEAD != demo-baseline the
# script bails with a clear message rather than blindly force-resetting.

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

BRANCH="feature/AGT-5-age-validation"

echo ""
echo "==============================="
echo " RESET DEMO — starting"
echo "==============================="
echo ""

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: not inside a git work tree."
  exit 1
fi

echo "→ Checking out main"
git checkout main 2>/dev/null || echo "(already on main or checkout failed — continuing)"

if command -v gh >/dev/null 2>&1; then
  echo "→ Closing PR on branch '$BRANCH' (if any)"
  gh pr close --delete-branch "$BRANCH" 2>/dev/null \
    || echo "(no open PR to close — continuing)"
else
  echo "(gh CLI not installed — skipping PR close)"
fi

if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  echo "→ Deleting local branch '$BRANCH'"
  git branch -D "$BRANCH" 2>/dev/null || true
fi

if git remote get-url origin >/dev/null 2>&1; then
  echo "→ git fetch --prune origin"
  git fetch --prune origin 2>/dev/null || true
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "WARNING: working tree is dirty. Reset or commit manually."
  git status --short
  exit 2
fi

if git rev-parse --verify demo-baseline >/dev/null 2>&1; then
  head_sha="$(git rev-parse HEAD)"
  tag_sha="$(git rev-parse demo-baseline^{commit})"
  if [ "$head_sha" != "$tag_sha" ]; then
    echo "WARNING: main HEAD ($head_sha) != demo-baseline ($tag_sha)."
    echo "         Refusing to auto-reset. Reconcile manually."
    exit 3
  fi
fi

echo ""
echo "==============================="
echo " RESET DEMO — complete"
echo "==============================="
echo "Ready to run: bash scripts/plant-bugs.sh"
