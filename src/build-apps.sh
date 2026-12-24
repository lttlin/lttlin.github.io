#!/bin/sh
# Run from the site repository. Neighboring clones provide only the pinned git objects.
set -eu
unset GITHUB_TOKEN GH_TOKEN
mkdir -p output/clean
while read -r name rev; do
  case "$name" in *[!a-zA-Z0-9]*|'') exit 1;; esac
  echo "Building $name @ $rev"
  dir=$(mktemp -d "output/clean/$name.XXXXXXXX")
  git -C "../$name" archive "$rev" | tar -xf - -C "$dir"
  (cd "$dir"; npm ci --ignore-scripts --no-audit --no-fund --prefer-offline; npm run build)
  cp "$dir/LICENSE" "$dir/dist/LICENSE"
  printf '\n' > "$dir/dist/.nojekyll"
  if [ -d "output/clean/$name" ]; then mv "output/clean/$name" "$dir.previous"; fi
  mv "$dir" "output/clean/$name"
done < src/projects.lock
