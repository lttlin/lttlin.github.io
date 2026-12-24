#!/bin/sh
# Publish one prepared output with a normal fast-forward push. No working tree checkout.
set -eu
name=${1:?Choose a project in src/projects.lock}
rev=$(awk -v id="$name" '$1 == id {print $2}' src/projects.lock)
test -n "$rev"
repo="../$name"
dir="$PWD/output/publish/$name"
test -f "$dir/.nojekyll" && test -s "$dir/index.html"
git -C "$repo" fetch origin gh-pages
parent=$(git -C "$repo" rev-parse FETCH_HEAD)
temp=$(mktemp -d)
trap 'rm -f "$temp/index" "$temp/index.lock"; rmdir "$temp"' EXIT
export GIT_INDEX_FILE="$temp/index"
gitdir=$(git -C "$repo" rev-parse --absolute-git-dir)
tree=$(cd "$dir" && export GIT_DIR="$gitdir" GIT_WORK_TREE="$dir" && git add -f -- . && git write-tree)
test "$tree" != "$(git -C "$repo" rev-parse "$parent^{tree}")" || exit 0
commit=$(git -C "$repo" commit-tree "$tree" -p "$parent" -m "Publish $name at $rev")
git -C "$repo" push origin "$commit:refs/heads/gh-pages"
