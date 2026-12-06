/* game.js — engine for "20,000 Leagues: The Adventure Continues (Demo)".
   DOM rendering is guarded so the same code runs headless under Node for
   the smoke test: all state transitions live in pure functions. */
(function (root) {
  "use strict";

  const D = root.GF_DATA;
  const $ = (id) => (typeof document !== "undefined" ? document.getElementById(id) : null);
  const hasDOM = () => typeof document !== "undefined" && !!$("scene");

  /* ---------- tiny storage shim (localStorage in browser, memory in node) -- */
  const mem = {};
  const store = {
    get(k) { try { return (typeof localStorage !== "undefined" ? localStorage.getItem(k) : mem[k]) || null; } catch (e) { return mem[k] || null; } },
    set(k, v) { try { if (typeof localStorage !== "undefined") localStorage.setItem(k, v); else mem[k] = v; } catch (e) { mem[k] = v; } },
    del(k) { try { if (typeof localStorage !== "undefined") localStorage.removeItem(k); else delete mem[k]; } catch (e) { delete mem[k]; } }
  };
  const SAVE_KEY = "gf20k-leagues-save";
  const SETTINGS_KEY = "gf20k-leagues-settings";

  /* ---------- audio (Web Audio, all synthesized) -------------------------- */
  let AC = null, muted = false;
  try { muted = JSON.parse(store.get(SETTINGS_KEY) || "{}").muted === true; } catch (e) {}
  function ac() {
    if (muted || typeof root.AudioContext === "undefined") return null;
    if (!AC) AC = new root.AudioContext();
    return AC;
  }
  function tone(freq, dur, type, vol, when) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || "square"; o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.05, c.currentTime + (when || 0));
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + (when || 0) + dur);
    o.connect(g); g.connect(c.destination);
    o.start(c.currentTime + (when || 0)); o.stop(c.currentTime + (when || 0) + dur + 0.02);
  }
  const sfx = {
    click()  { tone(660, 0.05, "square", 0.03); },
    take()   { tone(520, 0.07, "square", 0.04); tone(780, 0.09, "square", 0.04, 0.07); },
    success(){ tone(440, 0.09, "triangle", 0.06); tone(660, 0.12, "triangle", 0.06, 0.09); },
    fail()   { tone(160, 0.15, "sawtooth", 0.05); tone(120, 0.2, "sawtooth", 0.05, 0.12); },
    alarm()  { tone(880, 0.1, "square", 0.05); tone(880, 0.1, "square", 0.05, 0.18); },
    door()   { tone(220, 0.12, "triangle", 0.05); tone(330, 0.1, "triangle", 0.04, 0.1); },
    win()    { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, "triangle", 0.06, i * 0.14)); },
    lose()   { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.22, "sawtooth", 0.05, i * 0.16)); }
  };

  /* ---------- state -------------------------------------------------------- */
  const S = {
    screen: "title",           // title | briefing | play | pause | end
    room: D.START_ROOM,
    inv: {},                   // itemId -> count
    flags: {},                 // puzzle flags
    taken: {},                 // hotspotIds already looted
    keypad: ["0", "0", "0"],
    selected: null,            // selected inventory itemId
    log: [],
    message: "",
    sweepLeft: D.SWEEP_SECONDS,
    alarm: 0,
    ending: null,
    stats: { moves: 0, alarms: 0, startedAt: 0 }
  };

  const room = () => D.ROOMS[S.room];
  const hotspot = (id) => room().hotspots.find(h => h.id === id) || null;
  const has = (id) => (S.inv[id] || 0) > 0;
  const flag = (f) => !!S.flags[f];

  function msg(text, cls) {
    S.message = text;
    S.log.push(text);
    if (S.log.length > 30) S.log.shift();
    if (cls) lastClass = cls;
  }
  let lastClass = "";

  function give(itemId, n) {
    S.inv[itemId] = (S.inv[itemId] || 0) + (n || 1);
  }
  function take(itemId) {
    if (!has(itemId)) return;
    S.inv[itemId]--;
    if (S.inv[itemId] <= 0) delete S.inv[itemId];
    if (S.selected === itemId && !has(itemId)) S.selected = null;
  }

  /* ---------- flow ---------------------------------------------------------- */
  function setScreen(name) {
    S.screen = name;
    if (hasDOM()) render();
  }

  function newGame() {
    S.room = D.START_ROOM; S.inv = {}; S.flags = {}; S.taken = {};
    S.keypad = ["0", "0", "0"]; S.selected = null; S.log = []; S.message = "";
    S.sweepLeft = D.SWEEP_SECONDS; S.alarm = 0; S.ending = null;
    S.stats = { moves: 0, alarms: 0, startedAt: Date.now() };
    store.del(SAVE_KEY);
    setScreen("briefing");
    sfx.click();
  }

  function beginPlay() {
    setScreen("play");
    msg("Cold iron, warm hum. You are aboard the Nautilus. Dakkar's crew holds the ship — restore it and reach the escape trunk.", "info");
    save();
  }

  function toTitle() { setScreen("title"); sfx.click(); }
  function pauseGame() { if (S.screen === "play") { setScreen("pause"); sfx.click(); } }
  function resumeGame() { if (S.screen === "pause") { setScreen("play"); sfx.click(); } }

  function addAlarm(n, why) {
    S.alarm = Math.min(D.ALARM_MAX, S.alarm + n);
    S.stats.alarms++;
    if (why) msg(why, "alarm");
    sfx.alarm();
  }

  /* ---------- interaction ---------------------------------------------------- */
  function examine(id) {
    const h = hotspot(id);
    if (!h) return;
    S.stats.moves++;
    let text = h.look || "Nothing useful.";
    if (h.lookAfter && flag(h.lookAfter) && h.lookText) text = h.lookText;
    msg(text, "look");
    sfx.click();
    save();
  }

  function travel(to) {
    const target = D.ROOMS[to];
    if (!target) return;
    S.room = to; S.selected = null;
    S.stats.moves++;
    msg("— " + target.name + " —", "room");
    sfx.door();
    save();
  }

  /* useSelectedOn(hotspotId): returns true if handled */
  function useSelectedOn(hid) {
    const h = hotspot(hid);
    const item = S.selected;
    if (!h || !item) return false;
    S.stats.moves++;

    // --- trunk viewport: glove protects your hand
    if (hid === "viewport" && item === "glove") {
      S.flags.seen_deep = true; msg(h.successText, "good"); sfx.success(); save(); return true;
    }
    // --- wall locker needs the pick
    if (hid === "locker" && item === "lockpick" && !flag("locker_open")) {
      S.flags.locker_open = true; give("crowbar");
      msg(h.successText, "good"); sfx.take(); save(); return true;
    }
    // --- supply cabinet needs the crowbar
    if (hid === "cabinet" && item === "crowbar" && !flag("cabinet_open")) {
      S.flags.cabinet_open = true;
      ["fuse", "fuse", "fuse", "fuel_can", "note"].forEach(x => give(x));
      msg(h.successText, "good"); sfx.take(); save(); return true;
    }
    // --- fuel valve: wrench + fuel_can, either order
    if (hid === "fuel_valve" && !flag("fuel_flow")) {
      if (item === "wrench") {
        S.flags.valve_tool = true;
        msg("The wrench bites the seized valve. It turns — but the line is still dry.", "info");
        sfx.click(); save(); return true;
      }
      if (item === "fuel_can") {
        if (flag("valve_tool")) {
          S.flags.fuel_flow = true;
          msg(h.successText, "good"); sfx.success(); save(); return true;
        }
        msg("You crack the canister, but there's no pressure to push it through. The valve needs a wrench first.", "info");
        sfx.click(); save(); return true;
      }
    }
    // --- breaker panel: 3 fuses + fuel pressure
    if (hid === "breaker" && !flag("aux_power")) {
      if (item === "fuse" && (S.inv.fuse || 0) >= (h.reqCount || 3) && flag("fuel_flow")) {
        for (let i = 0; i < (h.reqCount || 3); i++) take("fuse");
        S.flags.aux_power = true;
        msg(h.successText, "good"); sfx.success(); save(); return true;
      }
      if (item === "fuse" && !flag("fuel_flow")) {
        msg("The fuses seat — but the panel stays dark. No pressure on the fuel line means no aux power.", "info");
        sfx.fail(); save(); return true;
      }
    }
    // --- sonar / comms need aux power (item irrelevant; handled below anyway)
    // --- anything else: wrong combination
    addAlarm(4, "That accomplishes nothing — and the clatter echoes.");
    sfx.fail();
    save();
    return true;
  }

  function clickHotspot(hid) {
    if (S.screen !== "play") return;
    const h = hotspot(hid);
    if (!h) return;

    if (h.kind === "goto") { travel(h.to); return; }

    if (S.selected) { useSelectedOn(hid); return; }

    if (h.kind === "take" && !S.taken[hid]) {
      S.taken[hid] = true;
      give(h.item);
      msg(h.takeText || ("You take the " + (D.ITEMS[h.item] ? D.ITEMS[h.item].name : h.item) + "."), "good");
      sfx.take();
      save();
      return;
    }

    if (h.kind === "use") {
      // bare-handed attempt at a puzzle hotspot
      if (hid === "viewport") { addAlarm(h.alarm || 10, h.failText); save(); return; }
      if (hid === "keypad") {
        if (!has("keycard")) {
          msg("The keypad is dead — it wants a command transponder. The comms log in the control room might have one.", "info");
          sfx.fail(); save(); return;
        }
        openKeypad(); return;
      }
      if (hid === "breaker" && !flag("aux_power")) { msg(h.failText, "info"); sfx.click(); save(); return; }
      if (hid === "locker" && !flag("locker_open")) { msg(h.failText, "info"); sfx.click(); save(); return; }
      if (hid === "cabinet" && !flag("cabinet_open")) { msg(h.failText, "info"); sfx.click(); save(); return; }
      if (hid === "fuel_valve" && !flag("fuel_flow")) { msg(h.failText, "info"); sfx.click(); save(); return; }
      if ((hid === "sonar" || hid === "comms") && !flag("aux_power")) {
        msg("Dead screen. The control room needs aux power before anything answers.", "info"); sfx.click(); save(); return;
      }
      if (hid === "sonar" && flag("aux_power")) { msg(h.successText, "good"); sfx.success(); markOnce(h); save(); return; }
      if (hid === "comms" && flag("aux_power")) {
        if (!flag("comms_read")) { S.flags.comms_read = true; give("keycard"); msg(h.successText, "good"); sfx.take(); }
        else msg("The log is exhausted. The transponder key is already yours.", "info");
        sfx.click(); save(); return;
      }
      if (hid === "keypad") { openKeypad(); return; }
      msg(h.failText || "Nothing happens.", "info"); sfx.click(); save(); return;
    }

    // kind === 'look' (or already-taken 'take')
    examine(hid);
  }

  function markOnce(h) { if (h.once) S.flags["seen_" + h.id] = true; }

  /* ---------- keypad --------------------------------------------------------- */
  let keypadOpen = false;
  function openKeypad() {
    keypadOpen = true;
    if (hasDOM()) { $("keypad").style.display = "flex"; renderKeypad(); }
    sfx.click();
  }
  function closeKeypad() {
    keypadOpen = false;
    if (hasDOM()) $("keypad").style.display = "none";
    sfx.click();
  }
  function keypadCycle(pos) {
    const d = (parseInt(S.keypad[pos], 10) + 1) % 10;
    S.keypad[pos] = String(d);
    if (hasDOM()) renderKeypad();
    sfx.click();
  }
  function keypadSet(pos, val) {
    S.keypad[pos] = String(val % 10);
    if (hasDOM()) renderKeypad();
  }
  function keypadEngage() {
    const code = S.keypad.join("");
    if (code === D.TRUNK_CODE) { endGame("win"); return; }
    addAlarm(15, "The keypad rejects the code — klaxon pulses through the hull.");
    if (hasDOM()) renderKeypad();
    save();
  }

  /* ---------- endings / timers ------------------------------------------------ */
  function endGame(which) {
    S.ending = which;
    S.screen = "end";
    store.del(SAVE_KEY);
    if (which === "win") sfx.win(); else sfx.lose();
    if (hasDOM()) render();
  }

  function tick(dt) {
    if (S.screen !== "play") return;
    S.sweepLeft = Math.max(0, S.sweepLeft - dt);
    if (S.alarm >= D.ALARM_MAX || S.sweepLeft <= 0) { endGame("lose"); return; }
    S.alarm = Math.max(0, S.alarm - dt * 0.5);   // slow decay — mistakes linger
    if (hasDOM()) renderHUD();
  }

  /* ---------- save / load ------------------------------------------------------ */
  function save() {
    if (S.screen !== "play" && S.screen !== "pause") return;
    store.set(SAVE_KEY, JSON.stringify({
      v: 1, room: S.room, inv: S.inv, flags: S.flags, taken: S.taken,
      keypad: S.keypad, sweepLeft: S.sweepLeft, alarm: S.alarm, stats: S.stats
    }));
  }
  function hasSave() { return !!store.get(SAVE_KEY); }
  function loadGame() {
    const raw = store.get(SAVE_KEY);
    if (!raw) return false;
    try {
      const d = JSON.parse(raw);
      if (d.v !== 1 || !D.ROOMS[d.room]) return false;
      S.room = d.room; S.inv = d.inv || {}; S.flags = d.flags || {};
      S.taken = d.taken || {}; S.keypad = d.keypad || ["0", "0", "0"];
      S.sweepLeft = typeof d.sweepLeft === "number" ? d.sweepLeft : D.SWEEP_SECONDS;
      S.alarm = d.alarm || 0; S.stats = d.stats || S.stats;
      S.selected = null; S.ending = null; S.log = []; S.message = "";
      setScreen("play");
      msg("Save restored. The Nautilus waits.", "info");
      return true;
    } catch (e) { return false; }
  }

  function setMuted(m) {
    muted = !!m;
    store.set(SETTINGS_KEY, JSON.stringify({ muted }));
    if (hasDOM()) { const b = $("muteBtn"); if (b) b.textContent = muted ? "🔇" : "🔊"; }
  }
  function isMuted() { return muted; }

  /* ---------- DOM rendering ----------------------------------------------------- */
  function el(id) { return $(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function render() {
    if (!hasDOM()) return;
    ["title", "briefing", "play", "pause", "end"].forEach(s => {
      const n = el("screen-" + s); if (n) n.style.display = s === S.screen ? "block" : "none";
    });
    if (S.screen === "play") {
      const sc = el("scene");
      if (sc && sc.dataset.room !== S.room) {
        sc.dataset.room = S.room;
        sc.innerHTML = root.GF_SCENES.buildRoom(S.room, D);
        bindScene();
      }
      renderHUD(); renderInv(); renderLog();
      const kp = el("keypad"); if (kp) kp.style.display = keypadOpen ? "flex" : "none";
    }
    if (S.screen === "end") {
      const e = D.ENDINGS[S.ending || "lose"];
      el("endTitle").textContent = e.title;
      el("endText").textContent = e.text;
      el("endStats").textContent =
        `Moves: ${S.stats.moves} · Alarms: ${S.stats.alarms} · Sweep left: ${Math.ceil(S.sweepLeft)}s`;
    }
    const mb = el("muteBtn"); if (mb) mb.textContent = muted ? "MUTED" : "SOUND";
  }

  function renderHUD() {
    const r = el("roomName"); if (r) r.textContent = room().name;
    const sw = el("sweepBar"); if (sw) sw.style.width = (100 * S.sweepLeft / D.SWEEP_SECONDS) + "%";
    const swt = el("sweepText"); if (swt) swt.textContent = "SWEEP " + Math.ceil(S.sweepLeft) + "s";
    const ab = el("alarmBar"); if (ab) { ab.style.width = S.alarm + "%"; ab.className = "bar alarm" + (S.alarm > 60 ? " hot" : ""); }
    const at = el("alarmText"); if (at) at.textContent = "ALARM " + Math.ceil(S.alarm) + "%";
    const msgEl = el("message");
    if (msgEl) { msgEl.textContent = S.message; msgEl.className = "message" + (lastClass ? " " + lastClass : ""); }
    const cont = el("btnContinue"); if (cont) cont.style.display = hasSave() ? "" : "none";
  }

  function renderInv() {
    const bar = el("inventory"); if (!bar) return;
    bar.innerHTML = "";
    Object.keys(S.inv).sort().forEach(id => {
      const b = document.createElement("button");
      b.className = "inv-item" + (S.selected === id ? " selected" : "");
      b.dataset.item = id;
      b.innerHTML = `<span class="inv-icon">${esc((D.ITEMS[id] && D.ITEMS[id].name || id).slice(0, 2).toUpperCase())}</span>` +
                    `<span class="inv-name">${esc(D.ITEMS[id] ? D.ITEMS[id].name : id)}</span>` +
                    (S.inv[id] > 1 ? `<span class="inv-count">×${S.inv[id]}</span>` : "");
      b.title = D.ITEMS[id] ? D.ITEMS[id].desc : id;
      b.onclick = () => {
        S.selected = (S.selected === id) ? null : id;
        if (S.selected) msg(D.ITEMS[id].desc, "info");
        sfx.click(); renderInv();
      };
      bar.appendChild(b);
    });
    if (!Object.keys(S.inv).length) {
      const e = document.createElement("span");
      e.className = "inv-empty"; e.textContent = "inventory empty";
      bar.appendChild(e);
    }
  }

  function renderLog() {
    const l = el("log"); if (!l) return;
    l.innerHTML = S.log.slice(-4).map(t => `<div>${esc(t)}</div>`).join("");
  }

  function renderKeypad() {
    const k = el("keypadDigits"); if (!k) return;
    k.innerHTML = "";
    S.keypad.forEach((d, i) => {
      const b = document.createElement("button");
      b.className = "kp-digit"; b.textContent = d;
      b.onclick = () => keypadCycle(i);
      k.appendChild(b);
    });
  }

  function bindScene() {
    const sc = el("scene"); if (!sc) return;
    sc.querySelectorAll("[data-hid]").forEach(n => {
      n.addEventListener("click", () => clickHotspot(n.getAttribute("data-hid")));
    });
  }

  /* ---------- boot ------------------------------------------------------------- */
  function init() {
    if (!hasDOM()) return;
    el("btnNew").onclick = newGame;
    el("btnContinue").onclick = () => { if (!loadGame()) newGame(); };
    el("btnTitle").onclick = toTitle;
    el("btnBegin").onclick = beginPlay;
    el("btnPause").onclick = pauseGame;
    el("btnResume").onclick = resumeGame;
    el("btnQuitTitle").onclick = toTitle;
    el("btnSaveQuit").onclick = () => { save(); toTitle(); };
    el("btnAgain").onclick = () => { store.del(SAVE_KEY); toTitle(); };
    el("kpClose").onclick = closeKeypad;
    el("kpEngage").onclick = keypadEngage;
    el("kpClear").onclick = () => { S.keypad = ["0", "0", "0"]; renderKeypad(); sfx.click(); };
    el("muteBtn").onclick = () => setMuted(!muted);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { if (keypadOpen) closeKeypad(); else if (S.screen === "play") pauseGame(); else if (S.screen === "pause") resumeGame(); }
      if (e.key === "m" || e.key === "M") setMuted(!muted);
    });
    setMuted(muted);
    render();
    // main loop: sweep + alarm decay + HUD refresh
    let last = Date.now();
    setInterval(() => {
      const now = Date.now();
      const dt = Math.min(1, (now - last) / 1000); last = now;
      tick(dt);
    }, 250);
  }

  const GF = {
    S, D, sfx, store,
    init, newGame, beginPlay, toTitle, pauseGame, resumeGame,
    examine, clickHotspot, useSelectedOn,
    selectItem(id) { if (!has(id)) return; S.selected = S.selected === id ? null : id; },
    openKeypad, closeKeypad, keypadCycle, keypadSet, keypadEngage, keypadOpen: () => keypadOpen,
    tick, save, loadGame, hasSave, setMuted, isMuted, has, flag,
    endGame, addAlarm, give, take, msg, travel
  };
  root.GF = GF;
  if (typeof module !== "undefined" && module.exports) module.exports = GF;
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})(typeof window !== "undefined" ? window : globalThis);
