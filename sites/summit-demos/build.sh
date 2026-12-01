#!/usr/bin/env bash
# Assemble the summit-demos site: the repo's demos/ folder plus the pages in overlay/.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
rm -rf "$here/dist"
mkdir -p "$here/dist"
cp -R "$here/../../demos/." "$here/dist/"
cp -R "$here/overlay/." "$here/dist/"
echo "Built $here/dist"
