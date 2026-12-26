// atom.PC/use.js — plain — kein React — export
// OP Public co2 o2 h2o · ? = UNKNOWN, nie FAIL
export function use(co2 = 100) {
  if (typeof co2 !== "number" || !Number.isFinite(co2)) {
    return { o2: "?", h2o: "?", z: "?",
      txt: "CO2 ? UNKNOWN -> O2 ? emuliert wie Elben" };
  }
  let o2 = co2 * 0.7 + 30 * 0.3;
  return { o2, h2o: 50 * 0.8, z: co2 * 0.3,
    txt: `CO2 ${co2} -> O2 ${o2.toFixed(1)} emuliert wie Elben` };
}
export default use;
if (typeof window !== "undefined") window.use = use;
