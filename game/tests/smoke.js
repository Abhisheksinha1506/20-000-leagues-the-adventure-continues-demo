#!/usr/bin/env node
/* smoke.js — headless playthrough test for the 20K Leagues fan remake.
   Loads the real game modules under Node (no DOM), drives the engine
   through a full winning session and a forced losing session, and fails
   on any exception, soft-lock or missing ending. */
"use strict";

require("../js/data.js");
const SCENES = require("../js/scenes.js");
const GF_SCENES_BUILD = (rid) => SCENES.buildRoom(rid, GF_DATA());
function GF_DATA() { return require("../js/data.js"); }
const GF = require("../js/game.js");
const D = GF.D;

let failures = 0;
function check(cond, label) {
  if (cond) console.log("  ok  " + label);
  else { failures++; console.log("  FAIL " + label); }
}
function section(t) { console.log("\n== " + t); }

/* helper: click a hotspot by id in the current room */
function click(id) { GF.clickHotspot(id); }
function use(item, hid) {
  GF.selectItem(item);
  GF.clickHotspot(hid);
  GF.S.selected = null;
}

section("boot");
check(GF.S.screen === "title", "boots to title screen");
check(!!D.ROOMS.airlock && !!D.ROOMS.trunk, "all five rooms defined");
for (const rid of Object.keys(D.ROOMS)) {
  const svg = GF_SCENES_BUILD(rid);
  check(svg.indexOf("data-hid") > -1, `scene '${rid}' renders hotspots`);
}

section("page wiring");
{
  // A missing element makes init() throw before the first render (black screen).
  const fs = require("fs"), path = require("path");
  const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  const ids = new Set([...read("index.html").matchAll(/id="([^"]+)"/g)].map(m => m[1]));
  const wired = [...read("js/game.js").matchAll(/\bel\("([^"]+)"\)\.on/g)].map(m => m[1]);
  check(wired.length > 0, "init wires buttons");
  for (const id of wired) check(ids.has(id), `index.html has #${id}`);
}

section("new game -> briefing -> play");
GF.newGame();
check(GF.S.screen === "briefing", "new game shows briefing");
GF.beginPlay();
check(GF.S.screen === "play", "begin enters play");
check(GF.S.room === "airlock", "starts in airlock");

section("win path: full puzzle chain");
// airlock: desk -> lockpick; medkit -> medkit item
click("desk");       check(GF.has("lockpick"), "desk gives lock pick");
click("medkit");     check(GF.has("medkit"), "medkit station gives medkit");
click("door_quarters"); check(GF.S.room === "quarters", "travel to quarters");

// quarters: bunk -> glove; locker (lockpick) -> crowbar; cabinet (crowbar) -> fuses+fuel+note
click("bunk");       check(GF.has("glove"), "bunk gives glove");
use("lockpick", "locker"); check(GF.has("crowbar"), "locker gives crowbar");
use("crowbar", "cabinet");
check((GF.S.inv.fuse || 0) === 3, "cabinet gives 3 fuses");
check(GF.has("fuel_can") && GF.has("note"), "cabinet gives fuel can + note");

// route: quarters -> control -> engine -> control -> trunk
click("door_control_q"); check(GF.S.room === "control", "travel to control");
click("door_engine_c");   check(GF.S.room === "engine", "travel to engine");
click("workbench");  check(GF.has("wrench"), "workbench gives wrench");
use("wrench", "fuel_valve"); check(GF.S.flags.valve_tool, "wrench couples valve");
check(!GF.S.flags.fuel_flow, "fuel not flowing yet");
use("fuel_can", "fuel_valve"); check(GF.S.flags.fuel_flow, "fuel can completes fuel line");

// control: breaker needs 3 fuses + fuel
click("door_control_e"); check(GF.S.room === "control", "travel to control");
use("fuse", "breaker"); check(GF.S.flags.aux_power, "breaker powers aux (3 fuses + fuel)");
check((GF.S.inv.fuse || 0) === 0, "fuses consumed");
click("sonar"); check(GF.S.flags["seen_sonar"], "sonar read");
click("comms"); check(GF.has("keycard"), "comms gives keycard");

// trunk: keypad code 739 -> win
click("door_trunk_c"); check(GF.S.room === "trunk", "travel to trunk");
GF.openKeypad();
GF.keypadSet(0, 7); GF.keypadSet(1, 3); GF.keypadSet(2, 9);
GF.keypadEngage();
check(GF.S.screen === "end" && GF.S.ending === "win", "correct code -> WIN ending");

section("lose path: alarm");
GF.newGame(); GF.beginPlay();
click("door_quarters");
click("door_control_q");
click("door_trunk_c");
for (let i = 0; i < 12; i++) click("viewport"); // alarm +10 each
GF.tick(0.1);
check(GF.S.alarm >= 100 || GF.S.screen === "end", "repeated viewport hits trigger loss");
check(GF.S.screen === "end" && GF.S.ending === "lose", "alarm max -> LOSE ending");

section("lose path: sweep timeout");
GF.newGame(); GF.beginPlay();
GF.tick(D.SWEEP_SECONDS + 1);
check(GF.S.screen === "end" && GF.S.ending === "lose", "sweep expiry -> LOSE ending");

section("save / load");
GF.newGame(); GF.beginPlay();
click("desk");
GF.save();
check(GF.hasSave(), "save written");
GF.S.room = "engine"; GF.S.inv = {};           // simulate lost progress
check(GF.loadGame(), "loadGame restores");
check(GF.has("lockpick") && GF.S.room === "airlock", "loaded state intact");

section("wrong item use raises alarm but doesn't soft-lock");
GF.newGame(); GF.beginPlay();
use("lockpick", "bunk"); // bunk not in airlock -> no-op? actually bunk isn't here
GF.clickHotspot("medkit"); // take medkit
use("medkit", "intercom"); // wrong combo
check(GF.S.alarm > 0, "wrong item use raises alarm");
check(GF.S.screen === "play", "still playing after wrong use");

section("page rendering (stub DOM)");
{
  // Just enough DOM to run init() and click hotspots the way a browser does.
  const ids = {};
  const node = () => ({
    style: {}, dataset: {}, className: "", textContent: "", innerHTML: "", children: [],
    appendChild(c) { this.children.push(c); },
    querySelectorAll() {
      this.spots = [...this.innerHTML.matchAll(/data-hid="([^"]+)"/g)].map(m => ({
        getAttribute: () => m[1],
        addEventListener(type, fn) { this[type] = fn; }
      }));
      return this.spots;
    }
  });
  global.document = {
    getElementById: (id) => ids[id] || (ids[id] = node()),
    createElement: node,
    addEventListener() {}
  };
  const tap = (hid) => ids.scene.spots.find(n => n.getAttribute() === hid).click();
  const items = () => ids.inventory.children.slice(-Object.keys(GF.S.inv).length).map(n => n.dataset.item);

  GF.newGame(); GF.toTitle(); GF.init();
  check(ids["screen-title"].style.display === "block", "init shows the title screen");
  check(ids.btnContinue.style.display === "none", "CONTINUE hidden without a save");
  ids.btnNew.onclick(); ids.btnBegin.onclick();
  tap("desk");
  check(items().includes("lockpick"), "taken item appears in the inventory");
  tap("door_quarters");
  check(ids.scene.dataset.room === "quarters", "travel redraws the scene");
  check(ids.alarmBar.className.split(" ").includes("bar-fill"), "alarm bar keeps its fill style");
  GF.openKeypad();
  [...D.TRUNK_CODE].forEach((d, i) => GF.keypadSet(i, Number(d)));
  ids.kpEngage.onclick();
  check(ids["screen-end"].style.display === "block", "correct code shows the ending");
  check(ids.keypad.style.display === "none", "ending is not covered by the keypad");
}

console.log(failures === 0 ? "\nSMOKE PASS" : `\nSMOKE FAIL (${failures})`);
process.exit(failures === 0 ? 0 : 1);
