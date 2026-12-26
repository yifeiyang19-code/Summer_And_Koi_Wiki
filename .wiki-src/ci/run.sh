#!/usr/bin/env bash
# Rebuild the wiki from a released SummerAndKoi.tmod.
# Usage: run.sh <path to SummerAndKoi.tmod> <repo root>
# Needs: dotnet SDK, python3 + pillow, node, curl, unzip.
set -euo pipefail
TMOD=$(realpath "$1"); REPO=$(realpath "$2"); CI="$REPO/.wiki-src/ci"; SITE="$REPO/.wiki-src/site"
WORK=${WORK:-$RUNNER_TEMP/wiki}; mkdir -p "$WORK"; cd "$WORK"

# 1. Mod version and the tModLoader version it was built with (from the .tmod header).
MODVER=$(python3 - "$TMOD" <<'P'
import sys, struct
f = open(sys.argv[1], 'rb'); f.read(4)
def s():
    n = sh = 0
    while True:
        b = f.read(1)[0]; n |= (b & 0x7F) << sh; sh += 7
        if not b & 0x80: break
    return f.read(n).decode()
tml = s(); f.read(280); name = s(); ver = s(); print(ver, tml)
P
)
TMLVER=${MODVER#* }; MODVER=${MODVER% *}
echo "SummerAndKoi $MODVER, tModLoader $TMLVER"

# 2. tModLoader (same version as the mod was built with).
if [ ! -f tml/tModLoader.dll ]; then
  curl -fsSL -o tml.zip "https://github.com/tModLoader/tModLoader/releases/download/v$TMLVER/tModLoader.zip"
  unzip -q tml.zip -d tml
fi
TML="$WORK/tml"
SAVE="$HOME/.local/share/Terraria/tModLoader"
mkdir -p "$SAVE/Mods" "$SAVE/ModSources"
cp "$TMOD" "$SAVE/Mods/SummerAndKoi.tmod"

# 3. Build the dump helper mod (exports items, recipes, drops and shops as JSON).
rm -rf "$SAVE/ModSources/WikiDump"; cp -r "$CI/WikiDump" "$SAVE/ModSources/WikiDump"
printf '<Project>\n  <Import Project="%s/tMLMod.targets" />\n</Project>\n' "$TML" > "$SAVE/ModSources/tModLoader.targets"
(cd "$SAVE/ModSources/WikiDump" && dotnet build -c Release -nologo -v:m)
ls -la "$SAVE/Mods"
echo '["SummerAndKoi","WikiDump"]' > "$SAVE/Mods/enabled.json"

# 4. Run a headless server until the dump is written.
DUMP="$WORK/dump"; rm -rf "$DUMP"; mkdir -p "$DUMP"
export WIKIDUMP_OUT="$DUMP"
( cd "$TML" && timeout 1500 dotnet tModLoader.dll -server -nosteam -autocreate 1 -worldname wiki -world "$WORK/wiki.wld" -players 1 -port 7777 -noupnp < /dev/null > "$WORK/server.log" 2>&1 ) &
PID=$!
for i in $(seq 1 300); do
  [ -f "$DUMP/dump.ok" ] && break
  [ -f "$DUMP/dump.err" ] && { cat "$DUMP/dump.err"; break; }
  kill -0 $PID 2>/dev/null || break
  sleep 5
done
pkill -f "tModLoader.dll -server" || true
tail -40 "$WORK/server.log"
[ -f "$DUMP/dump.ok" ] || { echo "dump failed"; exit 1; }

# 5. Textures from the package itself.
python3 "$CI/extract_tmod.py" "$TMOD" "$WORK/modsrc" Content/ Assets/

# 6. Update the wiki data and build.
rsync -a --delete --exclude='.git' --exclude='.github' --exclude='.wiki-src' --exclude='*.html' --exclude='search-index.js' "$REPO/" "$SITE/dist/"
mkdir -p "$SITE/dist/en"
python3 "$SITE/tools/runtime-dump/from_dump.py" "$DUMP" "$SITE"
python3 "$SITE/tools/runtime-dump/sync_art.py" "$DUMP" "$SITE" "$WORK/modsrc"
python3 "$CI/fill_art.py" "$SITE"
python3 "$CI/release_info.py" "$SITE" "$MODVER" "$TMOD"
(cd "$SITE" && rm -f dist/*.html dist/en/*.html && node build.mjs && node verify.mjs)

# 7. Publish: replace the generated files in the repository root.
rsync -a --exclude='.git' --exclude='.github' --exclude='.wiki-src' "$SITE/dist/" "$REPO/"
echo "MODVER=$MODVER" >> "${GITHUB_ENV:-/dev/null}"
