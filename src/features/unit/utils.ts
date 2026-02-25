import type { Name } from "./types";

export function joinUnitNames(name: Name): string {
  const joinedNames = name.content.map((n, i) => {
    const pref = name.prefix?.content?.[i];
    return pref ? `${pref} ${n}` : n;
  });

  return joinedNames.join(', ');
}

export function buildStateImages(
  states: number,
  indexNames: readonly string[],
  getSrc: (i: number, state: number) => string
) {
  return Array.from({ length: states || 1 }, (_, i) => i + 1).map((state, i) => ({
    class: indexNames[i] || "",
    src: getSrc(i, state),
  }));
}