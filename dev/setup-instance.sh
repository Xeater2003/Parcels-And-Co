#!/bin/sh
# Set up a Prism Launcher instance to sync from this pack folder on every launch.
# Usage (Prism must be closed):
#   ./dev/setup-instance.sh "/path/to/PrismLauncher/instances/<your instance>"
# Tip: in Prism, right-click the instance -> Folder to find that path.
set -e
INST="${1%/}"
[ -f "$INST/instance.cfg" ] || { echo "Not a Prism instance folder: $INST"; exit 1; }
pgrep -f prismlauncher >/dev/null && { echo "Close Prism Launcher first."; exit 1; }

PACK_DIR=$(cd "$(dirname "$0")/.." && pwd)
MC="$INST/minecraft"; [ -d "$MC" ] || MC="$INST/.minecraft"
mkdir -p "$MC/dev-mods" "$MC/mods"

echo "Downloading packwiz-installer-bootstrap..."
curl -fsSL -o "$MC/packwiz-installer-bootstrap.jar" \
  https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar

cat > "$MC/prelaunch.sh" <<SCRIPT
#!/bin/sh
# Runs before every launch: syncs with the pack, then swaps in jars from dev-mods/.
cd "\$(dirname "\$0")" || exit 1
"\${INST_JAVA:-java}" -jar packwiz-installer-bootstrap.jar -g -s client "file://$PACK_DIR/pack.toml" || exit 1
for jar in dev-mods/*.jar; do
  [ -e "\$jar" ] || continue
  name=\$(basename "\$jar"); modid=\${name%%-*}
  rm -f mods/"\$modid"-*.jar
  cp "\$jar" mods/
  echo "Using dev jar \$name"
done
SCRIPT
chmod +x "$MC/prelaunch.sh"

CFG="$INST/instance.cfg"
grep -v -E '^(OverrideCommands|PreLaunchCommand)=' "$CFG" > "$CFG.tmp"
printf 'OverrideCommands=true\nPreLaunchCommand="$INST_MC_DIR/prelaunch.sh"\n' >> "$CFG.tmp"
mv "$CFG.tmp" "$CFG"

echo "Done. Press Play in Prism: the instance now syncs from $PACK_DIR."
echo "Put test jars in $MC/dev-mods to use them instead of the pack's version."
