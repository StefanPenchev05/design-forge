import { useState } from "react";

const key = "west-pier.pins.v1";
function read(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter(v => typeof v === "string") : [];
  } catch { return []; }
}

export function usePins() {
  const [pins, setPins] = useState(read);
  function toggle(name: string) {
    const next = pins.includes(name) ? pins.filter(p => p !== name) : [...pins, name];
    setPins(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Memory still works. */ }
  }
  return { pins, toggle };
}
