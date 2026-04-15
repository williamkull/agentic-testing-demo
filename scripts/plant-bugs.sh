#!/usr/bin/env bash
set -euo pipefail

# plant-bugs.sh — Demo-setup script.
#
# Creates feature branch feature/AGT-5-age-validation, applies the
# realistic "AGT-5 add age validation" patch to PracticeForm.tsx (which
# extracts validation into a centralized validate() helper and in doing
# so drops the Mobile-required rule — the intentional Bug B regression),
# commits, pushes, and opens a PR on GitHub.
#
# Guards: working tree clean AND on main AND HEAD = demo-baseline.

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

BRANCH="feature/AGT-5-age-validation"
PATCH="scripts/fixtures/agt-5-bug-b.patch"

echo ""
echo "==============================="
echo " PLANT BUGS — starting"
echo "==============================="
echo ""

# --- Guard 1: inside a git work tree ---
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: not inside a git work tree. Run this from the repo root."
  exit 1
fi

# --- Guard 2: working tree clean ---
if [ -n "$(git status --porcelain)" ]; then
  echo "ERROR: working tree is dirty. Commit or reset your changes first."
  echo "       (hint: bash scripts/reset-demo.sh)"
  exit 1
fi

# --- Guard 3: on main branch ---
current_branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$current_branch" != "main" ]; then
  echo "ERROR: you are on '$current_branch', expected 'main'."
  echo "       (hint: git checkout main)"
  exit 1
fi

# --- Guard 4: HEAD equals demo-baseline ---
if ! git rev-parse --verify demo-baseline >/dev/null 2>&1; then
  echo "ERROR: 'demo-baseline' tag not found. This repo is missing the demo tags."
  exit 1
fi
head_sha="$(git rev-parse HEAD)"
tag_sha="$(git rev-parse demo-baseline^{commit})"
if [ "$head_sha" != "$tag_sha" ]; then
  echo "ERROR: main HEAD ($head_sha) != demo-baseline ($tag_sha)."
  echo "       (hint: bash scripts/reset-demo.sh)"
  exit 1
fi

# --- Guard 5: patch file exists ---
if [ ! -f "$PATCH" ]; then
  echo "ERROR: patch file '$PATCH' not found."
  exit 1
fi

# --- Guard 6: branch does not already exist ---
if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  echo "ERROR: branch '$BRANCH' already exists locally."
  echo "       (hint: bash scripts/reset-demo.sh)"
  exit 1
fi

echo "→ Creating branch $BRANCH"
git checkout -b "$BRANCH"

echo "→ Applying patch $PATCH"
git apply --whitespace=nowarn "$PATCH"

echo "→ Committing"
git -c user.name="Demo Operator" -c user.email="demo@example.com" \
  commit -am "AGT-5 feat: add age validation to Practice Form"

echo "→ Pushing branch to origin"
if git remote get-url origin >/dev/null 2>&1; then
  git push -u origin "$BRANCH"
else
  echo "WARNING: no 'origin' remote configured. Skipping push."
  echo "         To finish demo setup: add a remote and push '$BRANCH' manually."
  exit 0
fi

echo "→ Opening PR via gh"
if command -v gh >/dev/null 2>&1; then
  gh pr create \
    --base main \
    --head "$BRANCH" \
    --title "AGT-5 feat: add age validation to Practice Form" \
    --body "Implements AGT-5. Adds an Age field with minimum-age validation. Refactors the Practice Form validation layer into a centralized \`validate()\` helper. Linked to AGT-5." \
    || echo "WARNING: gh pr create failed — open the PR manually."
else
  echo "WARNING: gh CLI not installed. Open the PR manually on GitHub."
fi

echo ""
echo "==============================="
echo " PLANT BUGS — done"
echo "==============================="
