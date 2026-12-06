/* data.js — declarative content for "20,000 Leagues: The Adventure Continues (Demo)".
   All content is original design (see wiki/05). Pure data: no DOM access. */
(function (root) {
  "use strict";

  const ITEMS = {
    lockpick:  { name: "Lock Pick",      desc: "A thin steel pick. Useful on cheap locks." },
    crowbar:   { name: "Crowbar",       desc: "Heavy pry bar. Opens what hands cannot." },
    fuse:      { name: "Fuse",          desc: "Ceramic fuse, rated 30A. The panel wants three." },
    wrench:    { name: "Pipe Wrench",   desc: "Stillson-pattern wrench, sized for the fuel line." },
    fuel_can:  { name: "Fuel Canister", desc: "Sealed canister of refined naphtha. Volatile." },
    note:      { name: "Scrawled Note", desc: "Dakkar's hand: 'trunk override 7-3-9. Trust no one.'" },
    keycard:   { name: "Transponder Key", desc: "Command-level transponder pulled from the comms log." },
    glove:     { name: "Rigger's Glove", desc: "Thick insulated glove. The viewport glass is cold." },
    medkit:    { name: "Medkit",        desc: "Sealed trauma kit. Dakkar's crew stocked it well." }
  };

  /* Hotspot kinds:
     goto   — travel to another room
     take   — pick up item(s)
     use    — puzzle interaction (handled in game.js)
     look   — flavor text only                                   */
  const ROOMS = {
    airlock: {
      name: "Airlock & Entry",
      exits: ["quarters", "engine"],
      hotspots: [
        { id: "desk",       kind: "take", item: "lockpick", label: "Mess desk",
          look: "A folding table bolted to the deck. Something glints under a ration tin.",
          takeText: "You palm a thin steel lock pick." },
        { id: "medkit",     kind: "take", item: "medkit", label: "Medkit station",
          look: "A sealed trauma kit behind glass. Dakkar's crew came prepared.",
          takeText: "You take the medkit. Might patch you up — or someone else." },
        { id: "door_quarters", kind: "goto", to: "quarters", label: "Door: Crew Quarters",
          look: "A heavy hatch to the crew quarters. The wheel turns freely." },
        { id: "hatch_engine",  kind: "goto", to: "engine", label: "Hatch: Engine Room",
          look: "The engine room hatch. Warm air sighs through the seals." },
        { id: "intercom",   kind: "look", label: "Intercom",
          look: "Dead static. Whatever Dakkar wants with the ship, he isn't saying it here." },
        { id: "gauge_depth",kind: "look", label: "Depth gauge",
          look: "Needle pegged past 2,000 meters. The Nautilus is deep and holding." }
      ]
    },

    quarters: {
      name: "Crew Quarters",
      exits: ["airlock", "control"],
      hotspots: [
        { id: "bunk",       kind: "take", item: "glove", label: "Crew bunk",
          look: "A narrow bunk, blanket still folded. Something leather peeks from under the pillow.",
          takeText: "You find a rigger's glove under the bunk. Thick, insulated." },
        { id: "locker",     kind: "use", label: "Wall locker",
          req: "lockpick", gives: "crowbar",
          failText: "Padlocked. The pick set in your pocket might persuade it.",
          successText: "The lock clicks. Inside: a heavy crowbar." },
        { id: "cabinet",    kind: "use", label: "Supply cabinet",
          req: "crowbar", gives: ["fuse", "fuse", "fuse", "fuel_can", "note"],
          failText: "Sealed shut with a pry bar's worth of stubbornness.",
          successText: "The door gives. Fuses, a fuel canister, and a scrawled note." },
        { id: "posters",    kind: "look", label: "Bulkhead posters",
          look: "Faded diagrams of the Nautilus in cross-section. Charming, and wrong in places." },
        { id: "door_airlock",   kind: "goto", to: "airlock", label: "Door: Airlock",
          look: "Back to the airlock." },
        { id: "door_control_q", kind: "goto", to: "control", label: "Door: Control Room",
          look: "The control room door. Dark inside — no power." }
      ]
    },

    engine: {
      name: "Engine Room",
      exits: ["airlock", "control"],
      hotspots: [
        { id: "workbench",  kind: "take", item: "wrench", label: "Workbenches",
          look: "Tools racked and oiled. A pipe wrench sits in the tray.",
          takeText: "You take the pipe wrench." },
        { id: "fuel_valve", kind: "use", label: "Fuel line valve",
          req: "wrench", req2: "fuel_can", flag: "fuel_flow",
          failText: "The valve is seized. It needs a wrench — and the line is dry.",
          successText: "Wrench in hand, canister coupled: the fuel line drinks. Pressure climbs." },
        { id: "gauge_pressure", kind: "look", label: "Pressure gauge",
          look: "Needle resting at zero. The plant is starved.",
          lookAfter: "fuel_flow", lookText: "Needle climbing steadily into the green. The plant lives." },
        { id: "pipes",      kind: "look", label: "Coolant pipes",
          look: "Pipes tick as they cool. Somewhere below, the sea presses in." },
        { id: "door_airlock_e", kind: "goto", to: "airlock", label: "Hatch: Airlock",
          look: "Back to the airlock." },
        { id: "door_control_e", kind: "goto", to: "control", label: "Door: Control Room",
          look: "The control room door. Dark inside — no power." }
      ]
    },

    control: {
      name: "Control Room",
      exits: ["quarters", "engine"],
      hotspots: [
        { id: "breaker",    kind: "use", label: "Main breaker panel",
          req: "fuse", reqCount: 3, reqFlag: "fuel_flow", flag: "aux_power",
          failText: "The panel is dead. It wants fuses — three of them — and pressure on the line.",
          successText: "Three fuses seat with a thunk. The panel hums alive: AUX POWER." },
        { id: "sonar",      kind: "use", label: "Sonar console",
          reqFlag: "aux_power", once: true,
          successText: "Sweep telemetry: Dakkar's security sweep runs the corridors in rotation. ~8 minutes per cycle. Stay quiet." },
        { id: "comms",      kind: "use", label: "Comms log terminal",
          reqFlag: "aux_power", once: true, gives: "keycard",
          successText: "The log scrolls: 'Trunk release requires command transponder.' You pocket the keycard." },
        { id: "screen_map", kind: "look", label: "Nav display",
          look: "A dead CRT. The Nautilus's position is a rumor even to itself." },
        { id: "door_trunk_c",   kind: "goto", to: "trunk", label: "Door: Escape Trunk",
          look: "A sealed hatch marked TRUNK RELEASE. The keypad beside it is dark." },
        { id: "door_quarters_c", kind: "goto", to: "quarters", label: "Door: Quarters",
          look: "Back to the quarters." },
        { id: "door_engine_c",   kind: "goto", to: "engine", label: "Door: Engine Room",
          look: "Back to the engine room." }
      ]
    },

    trunk: {
      name: "Escape Trunk",
      exits: ["control"],
      hotspots: [
        { id: "keypad",     kind: "use", label: "Trunk release keypad",
          once: false,
          failText: "The keypad waits for a three-digit override." },
        { id: "viewport",   kind: "use", label: "Trunk viewport",
          req: "glove", flag: "seen_deep",
          failText: "The glass is ice-cold. Your bare hand sticks to it — and the sweep heard the clatter.",
          alarm: 10,
          successText: "Through the glass: black water, millions of meters down. The Nautilus holds." },
        { id: "lever",      kind: "look", label: "Manual release lever",
          look: "Sealed under a guard plate. The keypad is the sanctioned way out." },
        { id: "door_control_t", kind: "goto", to: "control", label: "Door: Control Room",
          look: "Back to the control room." }
      ]
    }
  };

  const START_ROOM = "airlock";
  const SWEEP_SECONDS = 480;      // 8-minute security sweep budget
  const ALARM_MAX = 100;
  const TRUNK_CODE = "739";

  const ENDINGS = {
    win: {
      title: "ESCAPED",
      text: "The trunk irises open. Cold water sheets over the hull as the pod drops toward the surface. Behind you, the Nautilus shrinks into the black. You made it out."
    },
    lose: {
      title: "CAUGHT",
      text: "Boots on the hatch, a rifle barrel in your light. Dakkar's crew walks you back to the bunks. The Nautilus keeps its secrets — and you."
    }
  };

  const DATA = { ITEMS, ROOMS, START_ROOM, SWEEP_SECONDS, ALARM_MAX, TRUNK_CODE, ENDINGS };
  root.GF_DATA = DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
})(typeof window !== "undefined" ? window : globalThis);
