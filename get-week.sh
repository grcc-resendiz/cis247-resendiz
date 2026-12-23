#!/usr/bin/env bash
# Adds a week's starter folder to your repo.
# Usage: ./get-week.sh 2      (adds week02/)
set -euo pipefail

STARTERS_REPO="https://github.com/grandrapidscc/cis247-starters.git"

if [ $# -ne 1 ]; then
  echo "Usage: ./get-week.sh <week number>   for example: ./get-week.sh 2"
  exit 1
fi

week=$(printf "%02d" "$1")
dest="week$week"

if [ -d "$dest" ]; then
  echo "$dest is already in your repo. Nothing changed."
  exit 1
fi

tmp=$(mktemp -d)
git clone --quiet --depth 1 --filter=blob:none --sparse "$STARTERS_REPO" "$tmp"
git -C "$tmp" sparse-checkout set "$dest"

if [ ! -d "$tmp/$dest" ]; then
  echo "Week $1 isn't out yet. Each week's starter comes out on Monday before class."
  rm -rf "$tmp"
  exit 1
fi

cp -r "$tmp/$dest" "./$dest"
rm -rf "$tmp"
(cd "$dest" && npm install --silent)
echo "Added $dest and installed its packages. Open $dest/LAB.md to get started, then commit and push."
