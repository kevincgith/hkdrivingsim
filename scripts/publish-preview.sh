#!/bin/sh
# Puts the built site on the `preview` branch, which GitHub Pages serves. Never touches main.
set -e
cd "$(dirname "$0")/.."
[ -f public/data/roads.bin ] || { echo "No map data. Run: npm run data:fetch && npm run data:build"; exit 1; }
npm run build
if grep -rqE 'LANDSD_KEY|key=[A-Za-z0-9]{12,}' dist; then echo "Refusing to publish: something that looks like a key is in dist"; exit 1; fi
touch dist/.nojekyll
IDX=$(mktemp -d)/index; export GIT_INDEX_FILE="$IDX"
git --work-tree=dist add -A -f .
TREE=$(git write-tree); unset GIT_INDEX_FILE
git fetch -q origin preview 2>/dev/null && PARENT="-p $(git rev-parse FETCH_HEAD)" || PARENT=""
C=$(printf 'Preview of %s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$(git rev-parse --short HEAD)" | git commit-tree "$TREE" $PARENT)
git push origin "$C:refs/heads/preview"
