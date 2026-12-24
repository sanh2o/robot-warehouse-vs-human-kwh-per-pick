import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dailyKwh } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.systems.map(s=>({ ...s, kwh100k: dailyKwh(100000, s.wh_pick) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['system,wh_per_pick,kwh_per_100k_picks', ...rows.map(r=>`${r.id},${r.wh_pick},${r.kwh100k.toFixed(0)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Warehouse Robot vs. Human Wh/Pick', '',
  `Direct operational energy spans **20×**: an **overhead cube grid** spends just **0.9 Wh/pick (${rows[0].kwh100k} kWh per 100k picks)**, beating a **human walker (4.2 Wh metabolic)** and **wheeled pod robots (6.8 Wh)**, while a **bipedal humanoid (~18 Wh/pick)** pays a massive posture-balancing tax.`, '',
  '## What This Calculation Cannot Say',
  '- Warehouse HVAC & lighting (needed for humans, largely eliminated in dark cube grids) often dwarf direct pick energy.',
  '- Food-system embodied energy per human kcal (~5–10× direct heat) makes biological pickers even more energy-intensive upstream.', ''
].join('\n'));
console.log('Wrote robot vs human pick results');
