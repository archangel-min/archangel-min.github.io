#!/bin/sh
# 사이트에 쓰인 글자만 담은 글꼴을 다시 만든다. 문구를 고친 뒤 실행. (pip install fonttools brotli)
set -e
cd "$(dirname "$0")/.."; T=$(mktemp -d); B=https://raw.githubusercontent.com/google/fonts/main/ofl
cat joseung/*.html joseung/*.js bomb/*.html bomb/*.js animal-iq/*.html animal-iq/*.js dokkaebi/*.html dokkaebi/*.js gwageo/*.html gwageo/*.js tteokguk/*.html tteokguk/*.js claw/*.html claw/*.js index.html assets/play.js tools/names.txt > $T/c.txt
printf ' !"#$%%&()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]_abcdefghijklmnopqrstuvwxyz{|}~' >> $T/c.txt
sub(){ curl -sfL "$B/$1" -o $T/f.ttf; pyftsubset $T/f.ttf --text-file=$T/c.txt --flavor=woff2 --no-hinting --output-file="$2"; }
sub yeonsung/YeonSung-Regular.ttf assets/fonts/yeon.woff2
sub ibmplexsanskr/IBMPlexSansKR-Medium.ttf assets/fonts/plex5.woff2
sub ibmplexsanskr/IBMPlexSansKR-Bold.ttf assets/fonts/plex7.woff2
sub blackhansans/BlackHanSans-Regular.ttf assets/fonts/bhs.woff2
sub jua/Jua-Regular.ttf assets/fonts/jua.woff2
sub dokdo/Dokdo-Regular.ttf assets/fonts/dokdo.woff2
