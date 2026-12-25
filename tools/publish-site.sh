#!/bin/sh
# Publish the static export (out/) to the VPS root that serves the portfolio. The previous content is kept as a dated tarball.
# Run through the key wrapper: sh <agent-os>/shared/tools/vps-env.sh sh tools/publish-site.sh   (needs VPS_TARGET and SSH_KEY).
set -eu
[ -n "${VPS_TARGET:-}" ] && [ -n "${SSH_KEY:-}" ] || { echo "run through agent-os shared/tools/vps-env.sh" >&2; exit 2; }
cd "$(dirname "$0")/.."
pnpm build
[ -f out/index.html ] || { echo "out/index.html missing" >&2; exit 1; }
STAMP="$(date +%Y%m%d-%H%M%S)"
PKG="$(mktemp -t portfolio)"
COPYFILE_DISABLE=1 tar czf "$PKG" -C out .
scp -i "$SSH_KEY" -o BatchMode=yes "$PKG" "$VPS_TARGET:/tmp/portfolio-$STAMP.tgz"
rm "$PKG"
ssh -i "$SSH_KEY" -o BatchMode=yes "$VPS_TARGET" "set -e; chmod 644 /tmp/portfolio-$STAMP.tgz; sudo tar czf /home/world/portfolio-before-$STAMP.tgz -C /home/world/hub .; sudo -u world tar xzf /tmp/portfolio-$STAMP.tgz -C /home/world/hub; rm /tmp/portfolio-$STAMP.tgz"
echo "portfolio published (backup /home/world/portfolio-before-$STAMP.tgz)"
