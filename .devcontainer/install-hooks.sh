#!/bin/sh
set -eu
chmod +x .githooks/pre-push
git config core.hooksPath .githooks
printf "%s\n" "IRON LINE pre-push smoke test installed."
