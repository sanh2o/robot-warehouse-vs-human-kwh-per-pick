#!/usr/bin/env python3
"""Generate web/data/study.json for robot-warehouse-vs-human-kwh-per-pick."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "robot-pick-v1",
  "systems": [
    {
      "id": "autostore",
      "label": "Overhead cube grid (30 kg bot)",
      "wh_pick": 0.9,
      "note": "Zero rack hauling"
    },
    {
      "id": "amr_tote",
      "label": "Light tote-carrying AMR",
      "wh_pick": 2.4,
      "note": "Collaborative pick"
    },
    {
      "id": "human_meta",
      "label": "Human walker (metabolic kcal)",
      "wh_pick": 4.2,
      "note": "~3.6 kcal/pick"
    },
    {
      "id": "kiva_rack",
      "label": "Wheeled pod carrier (300 kg)",
      "wh_pick": 6.8,
      "note": "Hauls whole steel shelf"
    },
    {
      "id": "humanoid",
      "label": "Bipedal humanoid (est. 600 W)",
      "wh_pick": 18.0,
      "note": "Static balance overhead"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
