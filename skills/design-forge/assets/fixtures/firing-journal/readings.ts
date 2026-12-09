export interface Firing {
  id: string;
  name: string;
  kiln: string;
  date: string;
  measured: (number | null)[];
}
export interface Log { targets: number[]; firings: Firing[] }
export function readings(run: Firing, targets: number[]) {
  return run.measured.map((actual, i) => ({
    hour: i + 1, target: targets[i], actual, drift: actual === null ? null : actual - targets[i],
  }));
}
export function peakDrift(run: Firing, targets: number[]) {
  const values = readings(run, targets).flatMap(row => row.drift === null ? [] : [Math.abs(row.drift)]);
  return values.length ? Math.max(...values) : undefined;
}
export function signed(value: number) {
  return value > 0 ? "+" + value : String(value).replace("-", "−");
}
