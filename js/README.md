QUEAST · System-Framework
by iki1uc — Proprietär — Closed Source

QUEAST ist ein modularer System-Cluster, bestehend aus Engines, Rooms,
RAWATOR-Systemen, HDF-ROM-Ahnen und einer zentralen Oberfläche.
44 Dateien in js/ · Stand: d.e.i.n.o.r.s.u.w.html neu

🧬 System-Diagramm (Familienstruktur)
SYS.js            ← System-Kernel
 └ core.js        ← Core-Engine
    ├ axiom.js
    └ axiom.map.js ← Axiom-DNA
atom.js

HOLO.room.js │ NC.room.js │ RESPO.room.js
HOLO.engine  │ atom.js    │ beam.js (+ beam.json)
🔹 HOLO.engine.js
Position: Kind-Modul
Eltern: core.js, axiom.js
Geschwister: NC.room.js, RESPO.room.js, atom.js, beam.js
Kinder: HOLO_ROOM.frames (81 Frames)
Enkel: rawator-81.js (nutzt HOLO-Frames)
Ahnen: HDF-ROMs · Oberfläche: ../index.html (Root, nicht js/)
🧒 RAWATOR-SYSTEM (Enkel)
Hängt von HOLO, NC, AXIOM und CORE ab.

rawator.js │ rawator-life.js │ rawator-81.js
RAWATOR.geo.json │ RAWATOR.id.json │ sli.ready
🧓 HDF-ROMs (Ahnen)
Unveränderliche Axiom-Zustände, 9 komplett:

d.hdf.rom e.hdf.rom i.hdf.rom n.hdf.rom o.hdf.rom
r.hdf.rom s.hdf.rom u.hdf.rom w.hdf.rom
d.e.i.n.o.r.s.u.w.html
Skin / Schule der 9 Ahnen. Macht d·e·i·n·o·r·s·u·w sichtbar,
ändert die ROMs nicht. ADD nie DELETE.

🏪 MARKT / NC
MARKT.home.js │ NC.boerse.js │ industry.js │ molecule.js
👤 PERSONA / USER
persona.loader.js │ user.json │ ID.md │ geo.md │ README.md
🧬 RAW-Dateien (Gene)
quo.raw │ sli.ready │ user.json
Korrektur alt→neu: d.raw gibt es nicht, Datei heißt quo.raw.
use.json gibt es nicht, Datei heißt user.json (stand doppelt drin).

❓ REST — Rolle ? UNKNOWN, nie FAIL
3.js │ ram.js │ tmp.meier.js │ tmp.schulz.js
quaint.thml │ quo.raw │ HH.vulkan.jpg │ schacher.jpg
quaint.thml: Tippfehler oder Absicht ? UNKNOWN, nicht anfassen.

🖥 Oberfläche (Skin)
../index.html im Root ist die zentrale Schaltstelle.
In js/ zusätzlich: d.e.i.n.o.r.s.u.w.html (Ahnen-Schule).

📌 Zusammenfassung
HOLO.engine.js stammt von SYS.js, core.js und axiom.js ab,
hat HOLO.room.js als Nachfahren, erzeugt 81 HOLO-Frames,
wird vom RAWATOR-System genutzt, basiert auf Axiom-ROMs
und wird in ../index.html sichtbar.
Es ist ein zentrales Modul der QUEAST-Familie.

🔒 LICENSE
NC · iki1uc · Eye Brain Open

Copyright 2026 iki1uc. Alle Rechte vorbehalten.
Dieses Projekt ist proprietär.

Das Kopieren, Klonen, Forken, Verbreiten, Modifizieren oder
kommerzielle Nutzen ist ohne schriftliche Erlaubnis verboten.

Nur der Autor iki1uc darf dieses Projekt verwenden, verbreiten
oder erweitern.

Externe Nutzung nur mit expliziter Business-Lizenz.

Klarstellung:
Discord offen und Team open heissen Kontakt offen.
Sie heissen nicht Code offen, nicht Fork offen, nicht Nutzung offen.

Agent seitig und Godot GPU aendern kein Recht.
Teleport, Plug-in, Plug-out und Exporter uebertragen kein Recht.
UEFI.NO.DANGER ist Name und Zeuge, keine Erlaubnis.

Eye Brain Open · SAM führt · DEEP macht · PC befiehlt · PQ erinnert

Discord: wie immer · offen
Team: open

HALT = ZIEL · SEEK liest, ordnet, hängt an · Löscht nie so
