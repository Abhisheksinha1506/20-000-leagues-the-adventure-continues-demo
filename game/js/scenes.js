/* scenes.js — SVG scene builders. Each room returns an SVG string with
   clickable <g class="hotspot" data-hid="..."> groups. All art is original. */
(function (root) {
  "use strict";

  const HULL = "#16222e", PANEL = "#1f3145", EDGE = "#33506b",
        ACC = "#e0a458", GLOW = "#57c7ff", DIM = "#7d8ea3", RED = "#c65f4a";

  let DATA = null;
  function hs(id, inner, lx, ly, label) {
    return `<g class="hotspot" data-hid="${id}" tabindex="0" role="button">${inner}` +
           `<text class="hs-label" x="${lx}" y="${ly}">${label || id.replace(/_/g, " ")}</text></g>`;
  }

  const LABELS = {
    desk: [70, 300], medkit: [300, 90], door_quarters: [540, 200], hatch_engine: [540, 380],
    intercom: [180, 60], gauge_depth: [430, 80],
    bunk: [90, 320], locker: [300, 90], cabinet: [470, 140], posters: [120, 80],
    door_airlock: [60, 240], door_control_q: [560, 240],
    workbench: [90, 300], fuel_valve: [330, 200], gauge_pressure: [480, 110], pipes: [250, 90],
    door_airlock_e: [60, 240], door_control_e: [560, 240],
    breaker: [470, 120], sonar: [160, 140], comms: [160, 300], screen_map: [320, 200],
    door_quarters_c: [60, 240], door_engine_c: [560, 240], door_trunk_c: [320, 420],
    keypad: [350, 330], viewport: [160, 160], lever: [480, 260], door_control_t: [320, 470]
  };

  function hotspotWrap(id, shapes) {
    const l = LABELS[id] || [160, 240];
    const h = DATA && DATA.ROOMS && Object.values(DATA.ROOMS).flatMap(r => r.hotspots).find(x => x.id === id);
    return hs(id, shapes, l[0], l[1], h ? h.label : null);
  }

  function room(id) {
    switch (id) {
      case "airlock": return airlock();
      case "quarters": return quarters();
      case "engine": return engine();
      case "control": return control();
      case "trunk": return trunk();
      default: return airlock();
    }
  }

  function frame(inner) {
    return `<svg viewBox="0 0 640 480" class="scene-svg" xmlns="http://www.w3.org/2000/svg">` +
      `<rect width="640" height="480" fill="${HULL}"/>` + inner + `</svg>`;
  }

  function airlock() {
    return frame(`
      <rect x="0" y="0" width="640" height="60" fill="${PANEL}"/>
      <rect x="0" y="420" width="640" height="60" fill="${PANEL}"/>
      <rect x="0" y="60" width="640" height="360" fill="none" stroke="${EDGE}" stroke-width="4"/>
      <circle cx="320" cy="240" r="180" fill="none" stroke="${EDGE}" stroke-width="2" opacity="0.4"/>
      <rect x="40" y="80" width="200" height="140" rx="6" fill="${PANEL}" stroke="${EDGE}"/>
      <rect x="60" y="100" width="80" height="50" rx="4" fill="#0d1620" stroke="${GLOW}" opacity="0.7"/>
      <rect x="150" y="100" width="70" height="50" rx="4" fill="#0d1620" stroke="${DIM}"/>
      ${hotspotWrap("intercom", `<rect x="120" y="70" width="80" height="24" rx="4" fill="${ACC}" opacity="0.8"/>`)}
      ${hotspotWrap("gauge_depth", `<circle cx="430" cy="80" r="26" fill="#0d1620" stroke="${GLOW}"/><line x1="430" y1="80" x2="445" y2="62" stroke="${RED}" stroke-width="3"/>`)}
      ${hotspotWrap("desk", `<rect x="60" y="280" width="140" height="20" rx="4" fill="${PANEL}" stroke="${EDGE}"/><rect x="80" y="300" width="12" height="60" fill="${EDGE}"/><rect x="170" y="300" width="12" height="60" fill="${EDGE}"/>`)}
      ${hotspotWrap("medkit", `<rect x="290" y="70" width="60" height="40" rx="4" fill="#3d2f22" stroke="${EDGE}"/><rect x="310" y="82" width="20" height="6" fill="${RED}"/>`)}
      ${hotspotWrap("door_quarters", `<rect x="520" y="140" width="80" height="160" rx="8" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><circle cx="585" cy="225" r="8" fill="${ACC}"/>`)}
      ${hotspotWrap("hatch_engine", `<circle cx="580" cy="380" r="46" fill="${PANEL}" stroke="${EDGE}" stroke-width="4"/><circle cx="580" cy="380" r="20" fill="none" stroke="${ACC}" stroke-width="3"/><line x1="580" y1="334" x2="580" y2="426" stroke="${EDGE}"/><line x1="534" y1="380" x2="626" y2="380" stroke="${EDGE}"/>`)}
      <text x="320" y="455" class="room-caption">AIRLOCK — DECK 3</text>
    `);
  }

  function quarters() {
    return frame(`
      <rect x="0" y="0" width="640" height="60" fill="${PANEL}"/>
      <rect x="0" y="420" width="640" height="60" fill="${PANEL}"/>
      ${hotspotWrap("posters", `<rect x="60" y="80" width="120" height="80" fill="#22384e" stroke="${EDGE}"/><rect x="80" y="95" width="80" height="50" fill="none" stroke="${DIM}" stroke-dasharray="4"/>`)}
      ${hotspotWrap("locker", `<rect x="280" y="70" width="70" height="110" rx="4" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><rect x="300" y="90" width="30" height="10" fill="${ACC}"/><circle cx="315" cy="150" r="6" fill="${RED}"/>`)}
      ${hotspotWrap("cabinet", `<rect x="450" y="110" width="90" height="90" rx="4" fill="#2c3a2a" stroke="${EDGE}" stroke-width="3"/><line x1="495" y1="110" x2="495" y2="200" stroke="${EDGE}"/>`)}
      ${hotspotWrap("bunk", `<rect x="60" y="300" width="170" height="40" rx="6" fill="#3a2f45" stroke="${EDGE}"/><rect x="60" y="340" width="170" height="14" fill="${EDGE}"/>`)}
      ${hotspotWrap("door_airlock", `<rect x="30" y="160" width="70" height="140" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><text x="42" y="235" fill="${DIM}" font-size="10">AIRLOCK</text>`)}
      ${hotspotWrap("door_control_q", `<rect x="545" y="160" width="70" height="140" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><text x="552" y="235" fill="${DIM}" font-size="10">CONTROL</text>`)}
      <text x="320" y="455" class="room-caption">CREW QUARTERS</text>
    `);
  }

  function engine() {
    return frame(`
      <rect x="0" y="0" width="640" height="60" fill="${PANEL}"/>
      <rect x="0" y="420" width="640" height="60" fill="${PANEL}"/>
      <path d="M0,120 L640,90 M0,140 L640,115" stroke="${EDGE}" stroke-width="8" fill="none" opacity="0.7"/>
      <circle cx="120" cy="200" r="30" fill="none" stroke="${GLOW}" stroke-width="3" opacity="0.6"/>
      <circle cx="120" cy="200" r="10" fill="${ACC}"/>
      ${hotspotWrap("pipes", `<rect x="60" y="105" width="500" height="40" fill="none" stroke="${EDGE}" stroke-width="6"/>`)}
      ${hotspotWrap("gauge_pressure", `<circle cx="480" cy="110" r="30" fill="#0d1620" stroke="${GLOW}"/><line x1="480" y1="110" x2="492" y2="94" stroke="${RED}" stroke-width="3"/>`)}
      ${hotspotWrap("workbench", `<rect x="50" y="280" width="200" height="24" rx="4" fill="${PANEL}" stroke="${EDGE}"/><rect x="70" y="304" width="14" height="70" fill="${EDGE}"/><rect x="216" y="304" width="14" height="70" fill="${EDGE}"/>`)}
      ${hotspotWrap("fuel_valve", `<circle cx="330" cy="200" r="26" fill="${PANEL}" stroke="${RED}" stroke-width="4"/><line x1="330" y1="168" x2="330" y2="232" stroke="${ACC}" stroke-width="4"/><line x1="298" y1="200" x2="362" y2="200" stroke="${ACC}" stroke-width="4"/>`)}
      ${hotspotWrap("door_airlock_e", `<rect x="30" y="160" width="70" height="140" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><text x="36" y="235" fill="${DIM}" font-size="10">AIRLOCK</text>`)}
      ${hotspotWrap("door_control_e", `<rect x="545" y="160" width="70" height="140" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><text x="552" y="235" fill="${DIM}" font-size="10">CONTROL</text>`)}
      <text x="320" y="455" class="room-caption">ENGINE ROOM</text>
    `);
  }

  function control() {
    return frame(`
      <rect x="0" y="0" width="640" height="60" fill="${PANEL}"/>
      <rect x="0" y="420" width="640" height="60" fill="${PANEL}"/>
      <rect x="300" y="80" width="220" height="140" rx="8" fill="#0d1620" stroke="${EDGE}" stroke-width="3"/>
      <rect x="320" y="100" width="180" height="90" fill="none" stroke="${GLOW}" opacity="0.4"/>
      <circle cx="320" cy="140" r="24" fill="none" stroke="${GLOW}" opacity="0.6"/>
      <circle cx="400" cy="170" r="16" fill="none" stroke="${ACC}" opacity="0.6"/>
      ${hotspotWrap("screen_map", `<rect x="320" y="100" width="180" height="90" fill="none"/>`)}
      ${hotspotWrap("breaker", `<rect x="450" y="100" width="60" height="110" rx="4" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><rect x="462" y="115" width="36" height="12" fill="${RED}"/><rect x="462" y="140" width="36" height="12" fill="${DIM}"/><rect x="462" y="165" width="36" height="12" fill="${DIM}"/>`)}
      ${hotspotWrap("sonar", `<rect x="90" y="110" width="140" height="80" rx="6" fill="#0d1620" stroke="${GLOW}" opacity="0.8"/><path d="M110,180 Q160,120 210,180" fill="none" stroke="${GLOW}" opacity="0.7"/>`)}
      ${hotspotWrap("comms", `<rect x="90" y="270" width="140" height="90" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><rect x="110" y="290" width="100" height="50" fill="#0d1620" stroke="${DIM}"/>`)}
      ${hotspotWrap("door_quarters_c", `<rect x="30" y="160" width="70" height="140" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><text x="36" y="235" fill="${DIM}" font-size="10">QUARTERS</text>`)}
      ${hotspotWrap("door_engine_c", `<rect x="545" y="160" width="70" height="140" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><text x="552" y="235" fill="${DIM}" font-size="10">ENGINE</text>`)}
      ${hotspotWrap("door_trunk_c", `<rect x="280" y="400" width="80" height="60" rx="6" fill="${PANEL}" stroke="${RED}" stroke-width="3"/><text x="288" y="436" fill="${RED}" font-size="10">TRUNK</text>`)}
      <text x="320" y="455" class="room-caption">CONTROL ROOM</text>
    `);
  }

  function trunk() {
    return frame(`
      <rect x="0" y="0" width="640" height="60" fill="${PANEL}"/>
      <rect x="0" y="420" width="640" height="60" fill="${PANEL}"/>
      <circle cx="160" cy="160" r="70" fill="#06121f" stroke="${GLOW}" stroke-width="6" opacity="0.9"/>
      <circle cx="160" cy="160" r="52" fill="none" stroke="${GLOW}" stroke-width="2" opacity="0.4"/>
      <path d="M120,190 Q160,150 200,190" stroke="${GLOW}" fill="none" opacity="0.5"/>
      ${hotspotWrap("viewport", `<circle cx="160" cy="160" r="70" fill="transparent"/>`)}
      <rect x="300" y="290" width="140" height="100" rx="8" fill="${PANEL}" stroke="${EDGE}" stroke-width="4"/>
      <rect x="320" y="305" width="100" height="30" rx="4" fill="#0d1620" stroke="${ACC}"/>
      ${hotspotWrap("keypad", `<rect x="320" y="305" width="100" height="30" fill="transparent"/>`)}
      ${hotspotWrap("lever", `<rect x="460" y="230" width="30" height="90" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><line x1="475" y1="250" x2="475" y2="200" stroke="${RED}" stroke-width="6"/>`)}
      ${hotspotWrap("door_control_t", `<rect x="280" y="440" width="80" height="34" rx="6" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/><text x="292" y="462" fill="${DIM}" font-size="10">CONTROL</text>`)}
      <text x="320" y="30" class="room-caption" fill="${RED}">ESCAPE TRUNK — AUTHORIZED RELEASE ONLY</text>
    `);
  }

  root.GF_SCENES = {
    buildRoom(roomId, data) { DATA = data || DATA; return room(roomId); }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = root.GF_SCENES;
})(typeof window !== "undefined" ? window : globalThis);
