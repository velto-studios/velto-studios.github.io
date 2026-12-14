"""Build script for Checklist.md — renders checklist.pdf beside this file."""
import sys
from pathlib import Path

here = Path(__file__).resolve().parent
root = next((p for p in [here, *here.parents] if (p / "AGENTS.md").is_file()), None)
if root is None:
    # Site checkout lives outside the ops repo in this build environment; fall back to the known ops path via env.
    import os
    root = Path(os.environ.get("VELTO_OPS_ROOT", r"C:\Users\pc\Documents\Default Project"))
sys.path.insert(0, str(root / "INTERNAL" / "Brand Kit" / "Brand Doc Tooling"))
from velto_brand import render_pdf  # noqa: E402

if __name__ == "__main__":
    print(render_pdf(here / "Checklist.md", here / "checklist.pdf"))
