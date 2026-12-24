export function dailyKwh(picks, whPerPick) {
  return (picks * whPerPick) / 1000;
}
export function dailyCostUsd(picks, whPerPick, usdPerKwh = 0.14) {
  return dailyKwh(picks, whPerPick) * usdPerKwh;
}
