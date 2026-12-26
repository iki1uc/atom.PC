// ice.js · iki1uc · atom.PC
// Name = Funktion. ? = UNKNOWN, nie FAIL. ADD nie DELETE.
const ICE = {
  type: "respo",
  entry: "EYE open BRAIN ..ooOO",
  link: "https://www.tiktok.com/@iki1uc/video/7694341323322658070?lang=de-DE",
  duration: "27s",
  sound: "Originalton - iki1uc",
  stats: "1 play 1 like",
  knots: [
    "HH.2u Eye Brain",
    "q9 + ALL.world",
    "HH.atom Prinz",
    "OP Public co2 o2 h2o",
    "Founder Odo Great Link"
  ]
};

// Knoten suchen: Treffer oder UNKNOWN, nie FAIL
function knoten(wort) {
  const t = ICE.knots.filter(k =>
    k.toLowerCase().includes(String(wort).toLowerCase()));
  return t.length ? t : ["? UNKNOWN: " + wort];
}

function zeige() {
  return [
    ICE.entry,
    ICE.type + " · " + ICE.duration + " · " + ICE.sound,
    ICE.stats,
    ...ICE.knots.map((k, i) => (i + 1) + ". " + k),
    ICE.link
  ].join("\n");
}

// Browser: ICE.zeige() in Konsole, oder <pre id="ice"></pre> fuellen
if (typeof document !== "undefined") {
  const el = document.getElementById("ice");
  if (el) el.textContent = zeige();
}
if (typeof module !== "undefined") module.exports = { ICE, knoten, zeige };
