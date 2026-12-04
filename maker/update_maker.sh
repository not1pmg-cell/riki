#!/usr/bin/env bash
# Maker va RIKI kodini yangilash (bazalar/.env saqlanadi):
#   curl -sL https://github.com/not1pmg-cell/riki/raw/ui-from-video/maker/update_maker.sh | bash
set -euo pipefail
BR="${BR:-ui-from-video}"
TMP=$(mktemp -d); curl -sL "https://github.com/not1pmg-cell/riki/archive/refs/heads/$BR.tar.gz?$(date +%s)" | tar xz -C "$TMP"
SRC=$(ls -d "$TMP"/riki-*)
cp "$SRC/maker/maker.py" "$SRC/maker/banner.jpg" /opt/riki-maker/
mkdir -p /opt/riki/backup && cp /opt/riki/*.py /opt/riki/backup/ 2>/dev/null || true
cp "$SRC"/{bot,games,wallet,tasks,admin_i18n}.py "$SRC/catalog.json" /opt/riki/
mkdir -p /opt/riki/js && cp "$SRC/js/boxdata.js" /opt/riki/js/ && cp "$SRC/js/boxdata.js" /opt/riki/   # qutilar ro'yxati (server ham shundan o'qiydi)
chown -R riki:riki /opt/riki; rm -rf "$TMP"
systemctl restart riki-maker riki-bot
for u in $(systemctl list-units 'riki@*' --no-legend --plain | awk '{print $1}'); do systemctl restart "$u"; done
sleep 4; systemctl is-active riki-maker riki-bot
journalctl -u riki-maker -n 5 --no-pager -o cat
