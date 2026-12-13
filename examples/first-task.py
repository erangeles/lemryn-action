"""Select a public research task and perform a read-only source review.

Usage: python3 examples/first-task.py /path/to/formal-conjectures [exact.name]
Requires a clean existing checkout at the feed commit. No pip packages,
credentials, repository execution, automatic edits or uploads.
"""
import argparse
import json
import re
import subprocess
from pathlib import Path
from urllib.request import urlopen


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path)
    parser.add_argument("name", nargs="?")
    args = parser.parse_args()
    with urlopen("https://www.lemryn.com/tasks.json", timeout=20) as response:
        feed = json.load(response)
    if feed["schemaVersion"] != 1 or feed["repository"] != "https://github.com/google-deepmind/formal-conjectures":
        raise SystemExit("Unexpected feed")
    base = feed["base"]
    if not re.fullmatch("[0-9a-f]{40}", base):
        raise SystemExit("Invalid revision")
    task = next((x for x in feed["tasks"] if args.name is None or x["name"] == args.name), None)
    if task is None:
        raise SystemExit("No matching task at this revision")
    name = task["name"]
    if not name or name.startswith("-") or task["argv"] != ["agent", name, "--base", base]:
        raise SystemExit("Unexpected task arguments")

    def git(*flags):
        return subprocess.check_output(["git", *flags], cwd=args.checkout, text=True, timeout=30).strip()

    if git("rev-parse", "HEAD") != base or git("status", "--porcelain"):
        raise SystemExit(f"Use a separate clean checkout at {base}. No changes made.")

    # Run this distribution's CLI from the example's own trusted installation.
    cli = Path(__file__).resolve().parents[1] / "dist" / "cli.cjs"
    run = subprocess.run(["node", str(cli), *task["argv"]], cwd=args.checkout,
                         stdout=subprocess.PIPE, text=True, timeout=120)
    report = json.loads(run.stdout)
    if (report.get("schemaVersion") != 1 or report.get("command") != "agent"
            or (report.get("state"), run.returncode) not in {("edit", 0), ("repair", 2)}
            or report["base"] != base or report["target"]["name"] != name
            or report["target"]["statementHash"] != task["statementHash"]
            or report["location"] != {"file": task["file"], "line": task["line"]}):
        raise SystemExit("Review failed or the assignment changed. Stop before editing.")
    print(json.dumps(report, ensure_ascii=False))
    return run.returncode


if __name__ == "__main__":
    raise SystemExit(main())
