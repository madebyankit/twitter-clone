"""Write the API's OpenAPI spec to frontend/openapi.json (input for `npm run generate-api`).

uv run python -m scripts.export_openapi
"""

import json
from pathlib import Path

from app.web import app

OUTPUT = Path(__file__).resolve().parents[2] / "frontend" / "openapi.json"


def main() -> None:
    OUTPUT.write_text(json.dumps(app.openapi(), indent=2) + "\n")
    print(f"Wrote {OUTPUT}")


if __name__ == "__main__":
    main()
