#!/bin/bash
# uso: bash kit3d/cenas/v915c_finish.sh PASTA_EDICAO   (v.mp4, nar.mp3, align.json, timing.json, config.json)
# Igual ao tools/edit/finish.sh, com o v915c_fx.py logo a seguir ao cap.py (o finish.sh voltaria a escrever o caps.ass sem ele).
set -e
W=$(cd "$1" && pwd); H=$(cd "$(dirname "$0")" && pwd); E="$H/../../tools/edit"
T=$(mktemp); sed -e "s|^N=\$1; W=\$2; E=.*|N=\$1; W=\$2; E=\"$(cd "$E" && pwd)\"; cd \"\$W\"|" -e '/^cd "\$W"$/d' -e "s|^\(python3 \"\$E/cap.py\".*\)$|\1\npython3 \"$H/v915c_fx.py\" .|" "$E/finish.sh" > "$T"
grep -q v915c_fx "$T" || { echo "finish.sh mudou: rever este script"; exit 1; }
bash "$T" 915 "$W"; rm -f "$T"
