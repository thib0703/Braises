#!/bin/sh
# Fabrique jeu.js et index.html (compatibles anciens iPhone) à partir du dossier source. Demande esbuild.
set -e
cd "$(dirname "$0")"
T=${CIBLE:-es2017}
esbuild source/jeu.js --target=$T --charset=utf8 --outfile=jeu.js --log-level=error
python3 - "$T" <<'P'
import subprocess,sys
s=open('source/index.html',encoding='utf-8').read()
a=s.rindex('<script>\n')+9;b=s.rindex('</script>')
r=subprocess.run(['esbuild','--target='+sys.argv[1],'--charset=utf8'],input=s[a:b],capture_output=True,text=True,check=True).stdout
open('index.html','w',encoding='utf-8').write(s[:a]+r+s[b:])
P
