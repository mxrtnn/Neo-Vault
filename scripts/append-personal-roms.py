"""Append already compressed personal assets without a second disk copy."""
import json
import pathlib
import sys
import zipfile

plan_path = pathlib.Path(sys.argv[1]).resolve()
root = plan_path.parent.parent
plan = json.loads(plan_path.read_text(encoding="utf-8-sig"))
with zipfile.ZipFile(sys.argv[2], "a", allowZip64=True) as archive:
    # Windows PowerShell 5 may write UTF-8 with a BOM; reject an unusable manifest.
    json.loads(archive.read("neo-vault-library.json").decode("utf-8"))
    for entry in plan["files"]:
        source = pathlib.Path(entry["source"]).resolve(strict=True)
        relative = pathlib.PurePosixPath(entry["relative"])
        if not source.is_relative_to(root / "ROMS") or relative.is_absolute() or ".." in relative.parts or relative.parts[0] != "ROMS":
            raise ValueError("Unsafe asset path")
        if source.stat().st_size != entry["bytes"]:
            raise ValueError("Asset changed after planning")
        archive.write(source, relative.as_posix(), compress_type=zipfile.ZIP_STORED)
print(f'Added {len(plan["files"])} original assets without modifying them.')
