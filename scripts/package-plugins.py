"""Build distributable ZIPs using only the public manifests, license and skill."""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
version = json.loads(Path("package.json").read_text())["version"]
manifest = json.loads(Path(".codex-plugin/plugin.json").read_text())
claude = json.loads(Path(".claude-plugin/plugin.json").read_text())
if version != manifest["version"] or version != claude["version"] or sys.argv[2] != "v" + version:
    raise ValueError("Tag and plugin versions must match")
portable = {
    "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
    "name": manifest["name"],
    "version": version,
    "description": manifest["description"],
    "extensions": {"com.openai": {
        "interface": manifest["interface"],
        "requires_local_executor": manifest["requires_local_executor"],
    }},
}
skill = "skills/lemryn/SKILL.md"
sums = []
for name, files in {
    "codex": [skill, "LICENSE", "assets/icon.png"],
    "claude": [skill, "LICENSE", "README.md", ".claude-plugin/plugin.json", ".claude-plugin/icon.png"],
    "skill": [skill],
}.items():
    path = out / f"lemryn-{name}-{version}.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as archive:
        for file in files:
            dest = "lemryn/SKILL.md" if name == "skill" else file
            archive.writestr(zipfile.ZipInfo(dest), Path(file).read_bytes())
        if name == "codex":
            archive.writestr(zipfile.ZipInfo("plugin.json"), json.dumps(portable, indent=2) + "\n")
    sums.append(hashlib.sha256(path.read_bytes()).hexdigest() + "  " + path.name)
(out / "SHA256SUMS").write_text("\n".join(sums) + "\n")
