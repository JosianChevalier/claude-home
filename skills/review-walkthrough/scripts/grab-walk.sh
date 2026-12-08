#!/usr/bin/env bash
# Usage: bash scripts/grab-walk.sh [walk-directory]
# Create a private walk directory, or reopen one passed from another session.
#   Print its path. The walk's file, walk.md, is in it; the board writes its two files beside it.
set -euo pipefail
umask 077

if (( $# > 1 )); then
  printf 'usage: bash scripts/grab-walk.sh [walk-directory]\n' >&2
  exit 2
fi

if (( $# == 0 )); then
  root="${TMPDIR:-/tmp}"
  walk="$(mktemp -d "${root%/}/review-walk-XXXXXX")"
  : > "$walk/walk.md"
  printf '%s\n' "$walk"
  exit
fi

walk="${1%/}"
if [[ "${walk##*/}" != review-walk-* || -L "$walk" || ! -d "$walk" || ! -O "$walk" \
      || -z "$(find "$walk" -maxdepth 0 -perm 700)" || ! -f "$walk/walk.md" ]]; then
  printf 'unsafe or missing walk directory: %s\n' "$walk" >&2
  exit 1
fi
printf '%s\n' "$walk"
