export function tag(label: string, value: string): string {
  return "[" + label + "] " + value;
}

export function countLine(label: string, n: number, limit: number): string {
  return "[" + label + "] " + n + " chars, limit " + limit;
}

export function ok(label: string, pass: boolean): string {
  return (pass ? "ok" : "FAIL") + " - " + label;
}