#!/bin/bash
# uso: frame_ia.sh WORKDIR IMAGEM [fim_s]   (v31: 1.º plano com imagem vertical; correr ANTES do finish.sh)
# Sobrepõe a imagem ao render mudo (WORKDIR/v.mp4) de 0 s até fim_s (omissão 1.45), com zoom a sair.
set -e
W=$1; IMG=$2; FIM=${3:-1.45}
IFS=, read -r IW IH < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$IMG")
if [ "$IH" -le "$IW" ]; then echo "FRAME_IA: a imagem tem de ser vertical (${IW}x${IH})"; exit 1; fi
ffmpeg -y -hide_banner -loglevel error -i "$W/v.mp4" -loop 1 -framerate 30 -i "$IMG" -filter_complex \
 "[1:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,scale=w='trunc(1080*(1.18-0.18*min(t/$FIM,1))/2)*2':h=-2:eval=frame,crop=1080:1920[i];[0:v][i]overlay=0:0:enable='lt(t,$FIM)':shortest=1[v]" \
 -map "[v]" -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p "$W/v_ia.mp4"
mv "$W/v_ia.mp4" "$W/v.mp4"
echo "FRAME_IA ok: imagem de 0 a $FIM s"
