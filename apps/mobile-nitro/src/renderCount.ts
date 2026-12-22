// Temporary measurement build; never merged.
const events: Array<[string, number, number]> = [];
let timer: ReturnType<typeof setTimeout> | undefined;
const started = Date.now();
export function countRender(name: string, value: number): void {
  events.push([name, value, Date.now() - started]);
  if (timer !== undefined) clearTimeout(timer);
  timer = setTimeout(() => {
    const batch = events.splice(0);
    void fetch("http://100.105.39.17:8765/rc?build=main", {
      method: "POST",
      body: JSON.stringify(batch),
    }).catch(() => {});
  }, 700);
}
