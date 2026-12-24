# Warehouse Robot vs. Human Wh/Pick

**Question:** Who burns less energy picking a box off a warehouse shelf: a human walker or a 300 kg Kiva robot?

> Compares direct electric Wh/pick across goods-to-person cube (AutoStore), wheeled AMR, bipedal humanoid, and human metabolic kcal/pick.

Part of the open-calculation Tier 3 series (`#359`, `Energy exotics & grid underbelly`). Parent scaffold: `RobotAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/robot-warehouse-vs-human-kwh-per-pick/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Excludes embodied manufacturing energy and dark-warehouse HVAC savings.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
