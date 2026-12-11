(function () {
  "use strict";

  var GLOBAL = window.__LT_GLOBAL__ || null;
  if (GLOBAL && GLOBAL.onekoLoaded) {
    if (window.Oneko && window.Oneko.sync) window.Oneko.sync();
    return;
  }
  if (GLOBAL) GLOBAL.onekoLoaded = true;

  var CELLS = {
    idle: [[3, 3]],
    alert: [[7, 3]],
    scratch: [[5, 0], [6, 0], [7, 0]],
    tired: [[3, 2]],
    sleeping: [[2, 0], [2, 1]],
    N: [[1, 2], [1, 3]],
    NE: [[0, 2], [0, 3]],
    E: [[3, 0], [3, 1]],
    SE: [[5, 1], [5, 2]],
    S: [[6, 3], [7, 2]],
    SW: [[5, 3], [6, 1]],
    W: [[4, 2], [4, 3]],
    NW: [[1, 0], [1, 1]]
  };

  var SKINS = [
    { id: "classic", name: "Classic", src: "assets/oneko/classic.png" },
    { id: "black", name: "Black", src: "assets/oneko/black.png" },
    { id: "gray", name: "Gray", src: "assets/oneko/gray.png" },
    { id: "calico", name: "Calico", src: "assets/oneko/calico.png" },
    { id: "tora", name: "Tora", src: "assets/oneko/tora.png" },
    { id: "catppuccin", name: "Catppuccin", src: "assets/oneko/catppuccin.png" },
    { id: "ghost", name: "Ghost", src: "assets/oneko/ghost.png" },
    { id: "silver", name: "Silver", src: "assets/oneko/silver.png" },
    { id: "spirit", name: "Spirit", src: "assets/oneko/spirit.png" },
    { id: "valentine", name: "Valentine", src: "assets/oneko/valentine.png" },
    { id: "maia", name: "Maia", src: "assets/oneko/maia.png" },
    { id: "vaporwave", name: "Vaporwave", src: "assets/oneko/vaporwave.png" },
    { id: "ginger", name: "Ginger", src: "assets/oneko/ginger.png" },
    { id: "sage", name: "Sage", src: "assets/oneko/sage.png" },
    { id: "siamese", name: "Siamese", src: "assets/oneko/siamese.png" },
    { id: "strawberry-milk", name: "Strawberry Milk", src: "assets/oneko/strawberry-milk.png" },
    { id: "blue-frost", name: "Blue Frost", src: "assets/oneko/blue-frost.png" },
    { id: "lavender", name: "Lavender", src: "assets/oneko/lavender.png" },
    { id: "tuxedo", name: "Tuxedo", src: "assets/oneko/tuxedo.png" },
    { id: "peach", name: "Peach", src: "assets/oneko/peach.png" },
    { id: "honey", name: "Honey", src: "assets/oneko/honey.png" },
    { id: "mocha", name: "Mocha", src: "assets/oneko/mocha.png" },
    { id: "mint", name: "Mint", src: "assets/oneko/mint.png" },
    { id: "midnight-blue", name: "Midnight Blue", src: "assets/oneko/midnight-blue.png" }
  ];

  var TICK = 100;
  var EDGE = 6;

  var TOSS_DRAG = 0.9;
  var TOSS_FRICTION = 0.4;
  var TOSS_STOP = 0.3;
  var TOSS_WALL = 0.78;
  var TOSS_BAR = 0.66;
  var TOSS_STEPS = 6;
  var TOSS_MIN = 1;
  var TOSS_GAIN = 45;
  var TOSS_MAX = 170;
  var HOLD_MS = 30000;
  var FOLLOW_GAP = 16;
  var RANGE_DEFAULT = 240;

  var THOUGHTS = [
    "mrrp?",
    "hello.",
    "nice tab.",
    "i live here now.",
    "stretch.",
    "watching you.",
    "no thoughts.",
    "comfy.",
    "hm.",
    "purr.",
    "boop.",
    "this is mine."
  ];

  var SLEEPY_THOUGHTS = ["zzz.", "nap time.", "five more minutes.", "dreaming of fish."];

  var el = null;
  var bubbleEl = null;
  var zoneEl = null;
  var timer = 0;
  var ready = false;

  var mouse = { x: 0, y: 0 };
  var pos = { x: 0, y: 0 };
  var vel = { x: 0, y: 0 };

  var frames = 0;
  var idleTicks = 0;
  var mode = "follow";
  var target = { x: 0, y: 0 };
  var napAt = { x: 0, y: 0 };

  var dragging = false;
  var flying = false;
  var spin = 0;
  var spinVel = 0;
  var grab = { x: 0, y: 0, t: 0, vx: 0, vy: 0 };
  var dragMoved = false;
  var tossSpeed = 0;

  var eatTicks = 0;
  var pausedNap = false;

  var treat = null;
  var treatEl = null;
  var holdUntil = 0;
  var bubbleUntil = 0;
  var bubbleText = "";

  var zoomUntil = 0;
  var idleAnim = null;
  var idleFrame = 0;
  var spriteName = "idle";
  var spriteFrame = 0;

  var lastTap = 0;
  var lastTapX = 0;
  var lastTapY = 0;
  var lastMove = Date.now();

  var petPop = 1;
  var playUntil = 0;
  var orbitAngle = 0;
  var orbitDir = 1;
  var dozeUntil = 0;
  var curiousWanders = 0;

  var babyEl = null;
  var babyBubbleEl = null;
  var bpos = { x: 0, y: 0 };
  var bmode = "follow";
  var bframes = 0;
  var bIdle = 0;
  var bTarget = { x: 0, y: 0 };
  var bBubbleUntil = 0;
  var bPop = 1;
  var bSpawned = false;
  var babySpriteName = "idle";
  var babySpriteFrame = 0;
  var rangeTimer = 0;

  function cs() {
    return window.LT && window.LT.state ? window.LT.state.cat : null;
  }

  function isGlobal() {
    return Boolean(window.__LT_GLOBAL__);
  }

  function byId(id) {
    var ids = window.__LT_GLOBAL__ && window.__LT_GLOBAL__.ids;
    return document.getElementById(ids && ids[id] ? ids[id] : id);
  }

  function hostFor() {
    var g = window.__LT_GLOBAL__;
    return g && g.root ? g.root : document.body;
  }

  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  function dist(ax, ay, bx, by) {
    var dx = ax - bx;
    var dy = ay - by;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function size() {
    var c = cs();
    return c ? c.size : 32;
  }

  function bsize() {
    return Math.max(12, Math.round(size() * 0.58));
  }

  function treatSize() {
    return Math.max(8, Math.round(size() * 0.45));
  }

  function barRect() {
    if (isGlobal()) return null;
    var box = document.querySelector(".searchbox");
    if (!box || box.hidden) return null;
    var r = box.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return null;
    return r;
  }

  function viewBounds() {
    return boundsFor(size());
  }

  function boundsFor(s) {
    var h = s / 2;
    return {
      loX: h + EDGE,
      hiX: window.innerWidth - h - EDGE,
      loY: h + EDGE,
      hiY: window.innerHeight - h - EDGE
    };
  }

  function clampPosP(p, s) {
    var b = boundsFor(s);
    p.x = clamp(p.x, b.loX, b.hiX);
    p.y = clamp(p.y, b.loY, b.hiY);
  }

  function clampPos() {
    clampPosP(pos, size());
  }

  function paintOn(node, name, frame, s) {
    if (!node || !CELLS[name]) return;
    var cell = CELLS[name][frame % CELLS[name].length];
    node.style.backgroundPosition = (-cell[0] * s) + "px " + (-cell[1] * s) + "px";
  }

  function setSprite(name, frame) {
    if (!el || !CELLS[name]) return;
    paintOn(el, name, frame, size());
    spriteName = name;
    spriteFrame = frame;
  }

  function skinSrc() {
    var c = cs();
    if (c && c.custom && window.LT.assets.cat && window.LT.assets.cat.url) return window.LT.assets.cat.url;
    var pick = null;
    for (var i = 0; i < SKINS.length; i++) {
      if (c && SKINS[i].id === c.skin) pick = SKINS[i];
    }
    var src = (pick || SKINS[0]).src;
    var g = window.__LT_GLOBAL__;
    if (g && g.skinBase) return g.skinBase + src.slice(src.lastIndexOf("/") + 1);
    return src;
  }

  function applyLook() {
    if (!el) return;
    var c = cs();
    var s = size();
    el.style.width = s + "px";
    el.style.height = s + "px";
    el.style.backgroundImage = "url(\"" + skinSrc() + "\")";
    el.style.backgroundSize = (s * 8) + "px " + (s * 4) + "px";
    el.style.setProperty("--oneko-alpha", c ? String(clamp(c.opacity / 100, 0.1, 1)) : "1");
    el.style.setProperty("--oneko-tint", (c ? c.tint : 0) + "deg");
    if (treatEl) treatEl.style.setProperty("--treat-size", treatSize() + "px");
    setSprite(spriteName, spriteFrame);
  }

  function applyBabyLook() {
    if (!babyEl) return;
    var c = cs();
    var s = bsize();
    babyEl.style.width = s + "px";
    babyEl.style.height = s + "px";
    babyEl.style.backgroundImage = "url(\"" + skinSrc() + "\")";
    babyEl.style.backgroundSize = (s * 8) + "px " + (s * 4) + "px";
    babyEl.style.setProperty("--oneko-alpha", c ? String(clamp(c.opacity / 100, 0.1, 1)) : "1");
    babyEl.style.setProperty("--oneko-tint", (c ? c.tint : 0) + "deg");
    paintOn(babyEl, babySpriteName, babySpriteFrame, s);
  }

  function applyVisibility() {
    if (!el) return;
    var c = cs();
    var on = !!(c && c.on);
    var grab = !!(on && c.toss);
    var pet = !!(on && c.pet);
    el.classList.toggle("off", !on);
    el.style.pointerEvents = grab || pet ? "auto" : "none";
    el.style.cursor = grab ? "grab" : (pet ? "pointer" : "default");
    if (!on) {
      el.classList.remove("show-range");
      if (bubbleEl) bubbleEl.classList.remove("show");
    }
    if (!babyEl) return;
    var bOn = !!(on && c.baby);
    babyEl.classList.toggle("off", !bOn);
    babyEl.style.pointerEvents = bOn && pet ? "auto" : "none";
    babyEl.style.cursor = bOn && pet ? "pointer" : "default";
    if (babyBubbleEl && !bOn) babyBubbleEl.classList.remove("show");
    if (bOn && !bSpawned) {
      bSpawned = true;
      bpos.x = clamp(pos.x + size() * 0.7, EDGE + bsize() / 2, window.innerWidth - EDGE - bsize() / 2);
      bpos.y = clamp(pos.y + size() * 0.45, EDGE + bsize() / 2, window.innerHeight - EDGE - bsize() / 2);
      bmode = "follow";
      bIdle = 0;
      applyBabyLook();
    }
    if (!bOn) bSpawned = false;
  }

  function showRange(ms) {
    var c = cs();
    if (!el || !c) return;
    el.style.setProperty("--follow-range", (c.area || RANGE_DEFAULT) + "px");
    el.classList.add("show-range");
    if (rangeTimer) window.clearTimeout(rangeTimer);
    rangeTimer = window.setTimeout(function () {
      rangeTimer = 0;
      if (el) el.classList.remove("show-range");
    }, ms || 1100);
  }

  function place() {
    if (!el) return;
    el.style.left = pos.x + "px";
    el.style.top = pos.y + "px";
    el.style.transform = "translate(-50%, -50%) rotate(" + spin + "deg) scale(" + petPop + ")";
    if (bubbleEl) {
      bubbleEl.style.left = pos.x + "px";
      bubbleEl.style.top = (pos.y - size() * 0.95) + "px";
    }
    if (treatEl) {
      treatEl.style.left = treat.x + "px";
      treatEl.style.top = treat.y + "px";
    }
  }

  function babyPaint(name, frame) {
    if (!babyEl || !CELLS[name]) return;
    paintOn(babyEl, name, frame, bsize());
    babySpriteName = name;
    babySpriteFrame = frame;
  }

  function bPlace() {
    if (!babyEl) return;
    babyEl.style.left = bpos.x + "px";
    babyEl.style.top = bpos.y + "px";
    babyEl.style.transform = "translate(-50%, -50%) scale(" + bPop + ")";
    if (babyBubbleEl) {
      babyBubbleEl.style.left = bpos.x + "px";
      babyBubbleEl.style.top = (bpos.y - bsize() * 0.95) + "px";
    }
  }

  function babySay(text, ticks) {
    var c = cs();
    if (!babyBubbleEl || !c || !c.bubbles || !c.baby) return;
    babyBubbleEl.textContent = text;
    babyBubbleEl.classList.add("show");
    bBubbleUntil = Date.now() + (ticks || 20) * TICK;
  }

  function heartAt(x, y) {
    var node = document.createElement("span");
    node.className = "cat-heart";
    node.setAttribute("aria-hidden", "true");
    node.innerHTML = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 20.4 4.6 13a4.6 4.6 0 0 1 7.4-5.2A4.6 4.6 0 0 1 19.4 13Z\" fill=\"currentColor\"/></svg>";
    node.style.left = x + "px";
    node.style.top = y + "px";
    node.style.setProperty("--hx", ((Math.random() - 0.5) * 26) + "px");
    hostFor().appendChild(node);
    window.setTimeout(function () { if (node.parentNode) node.remove(); }, 820);
  }

  function heartBurst(x, y, n) {
    for (var i = 0; i < n; i++) heartAt(x + (Math.random() - 0.5) * 18, y);
  }

  function petCat() {
    var c = cs();
    if (!c || !c.pet) return;
    petPop = 1.16;
    startIdle("scratch");
    heartBurst(pos.x, pos.y - size() * 0.45, 3);
    say(Math.random() < 0.6 ? "purr." : "prrrp.", 20);
  }

  function petBaby() {
    var c = cs();
    if (!c || !c.pet || !c.baby) return;
    bPop = 1.2;
    bIdle = 0;
    heartBurst(bpos.x, bpos.y - bsize() * 0.5, 2);
    babySay(Math.random() < 0.5 ? "mew." : "purr!", 16);
  }

  function say(text, ticks) {
    var c = cs();
    if (!bubbleEl || !c || !c.bubbles) return;
    bubbleText = text;
    bubbleEl.textContent = text;
    bubbleEl.classList.add("show");
    bubbleUntil = Date.now() + (ticks || 26) * TICK;
  }

  function shutUp() {
    if (!bubbleEl) return;
    bubbleEl.classList.remove("show");
    bubbleUntil = 0;
  }

  function directionSprite(dx, dy) {
    var name = "";
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    if (dy / d > 0.5) name += "S";
    if (dy / d < -0.5) name += "N";
    if (dx / d > 0.5) name += "E";
    if (dx / d < -0.5) name += "W";
    return CELLS[name] ? name : "idle";
  }

  function segmentHitsBox(x1, y1, x2, y2, box) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var t0 = 0;
    var t1 = 1;
    var p = [-dx, dx, -dy, dy];
    var q = [x1 - box.left, box.right - x1, y1 - box.top, box.bottom - y1];
    for (var i = 0; i < 4; i++) {
      if (p[i] === 0) {
        if (q[i] < 0) return false;
      } else {
        var r = q[i] / p[i];
        if (p[i] < 0) {
          if (r > t1) return false;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return false;
          if (r < t1) t1 = r;
        }
      }
    }
    return true;
  }

  function boxFor(r) {
    return boxForS(r, size());
  }

  function boxForS(r, s) {
    var pad = s * 0.42;
    return { left: r.left - pad, right: r.right + pad, top: r.top - pad, bottom: r.bottom + pad };
  }

  function insideBox(box, x, y) {
    return x > box.left && x < box.right && y > box.top && y < box.bottom;
  }

  function nearestOutside(box, x, y, s) {
    var pad = 12;
    var b = s ? boundsFor(s) : viewBounds();
    var opts = [
      { x: box.left - pad, y: y },
      { x: box.right + pad, y: y },
      { x: x, y: box.top - pad },
      { x: x, y: box.bottom + pad }
    ];
    var best = null;
    var bestD = Infinity;
    for (var i = 0; i < opts.length; i++) {
      var cx = clamp(opts[i].x, b.loX, b.hiX);
      var cy = clamp(opts[i].y, b.loY, b.hiY);
      if (insideBox(box, cx, cy)) continue;
      var d = dist(x, y, cx, cy);
      if (d < bestD) {
        bestD = d;
        best = { x: cx, y: cy };
      }
    }
    return best || { x: x, y: box.top - pad };
  }

  function aroundBox(box, x1, y1, x2, y2, s) {
    var pad = 12;
    var b = boundsFor(s);
    var raw = [
      { x: box.left - pad, y: box.top - pad },
      { x: box.right + pad, y: box.top - pad },
      { x: box.right + pad, y: box.bottom + pad },
      { x: box.left - pad, y: box.bottom + pad }
    ];
    var corners = [];
    for (var i = 0; i < 4; i++) {
      var cx = clamp(raw[i].x, b.loX, b.hiX);
      var cy = clamp(raw[i].y, b.loY, b.hiY);
      corners.push({ x: cx, y: cy, open: !insideBox(box, cx, cy) });
    }
    var best = null;
    var bestD = Infinity;
    for (var a = 0; a < 4; a++) {
      if (!corners[a].open) continue;
      if (segmentHitsBox(x1, y1, corners[a].x, corners[a].y, box)) continue;
      var leg1 = dist(x1, y1, corners[a].x, corners[a].y);
      if (!segmentHitsBox(corners[a].x, corners[a].y, x2, y2, box)) {
        var d1 = leg1 + dist(corners[a].x, corners[a].y, x2, y2);
        if (d1 < bestD) {
          bestD = d1;
          best = corners[a];
        }
      }
      for (var n = 0; n < 4; n++) {
        if (n === a || n === (a + 2) % 4) continue;
        if (!corners[n].open) continue;
        if (segmentHitsBox(corners[a].x, corners[a].y, corners[n].x, corners[n].y, box)) continue;
        if (segmentHitsBox(corners[n].x, corners[n].y, x2, y2, box)) continue;
        var d2 = leg1 + dist(corners[a].x, corners[a].y, corners[n].x, corners[n].y) + dist(corners[n].x, corners[n].y, x2, y2);
        if (d2 < bestD) {
          bestD = d2;
          best = corners[a];
        }
      }
    }
    return best;
  }

  function exitSide(box, fx, fy, x, y, s) {
    var pad = 12;
    var b = s ? boundsFor(s) : viewBounds();
    var ex;
    var ey;
    if (fy <= box.top) {
      ex = clamp(x, box.left, box.right);
      ey = box.top - pad;
    } else if (fy >= box.bottom) {
      ex = clamp(x, box.left, box.right);
      ey = box.bottom + pad;
    } else if (fx <= box.left) {
      ex = box.left - pad;
      ey = clamp(y, box.top, box.bottom);
    } else {
      ex = box.right + pad;
      ey = clamp(y, box.top, box.bottom);
    }
    return { x: clamp(ex, b.loX, b.hiX), y: clamp(ey, b.loY, b.hiY) };
  }

  function detour(tx, ty) {
    return detourP(pos, tx, ty, size());
  }

  function detourP(p, tx, ty, s) {
    var r = barRect();
    if (!r) return { x: tx, y: ty };
    var box = boxForS(r, s);
    var insideGoal = insideBox(box, tx, ty);
    if (insideGoal) {
      var esc = exitSide(box, p.x, p.y, tx, ty, s);
      tx = esc.x;
      ty = esc.y;
    }
    if (insideBox(box, p.x, p.y)) {
      var out = nearestOutside(box, p.x, p.y, s);
      return { x: out.x, y: out.y, goal: insideGoal };
    }
    if (!segmentHitsBox(p.x, p.y, tx, ty, box)) return { x: tx, y: ty, goal: insideGoal };
    var corner = aroundBox(box, p.x, p.y, tx, ty, s);
    if (corner) return { x: corner.x, y: corner.y };
    return { x: tx, y: ty, goal: insideGoal };
  }

  function moveTo(tx, ty, speed) {
    return moveP(pos, setSprite, tx, ty, speed, size());
  }

  function moveP(p, paint, tx, ty, speed, s) {
    var dx = tx - p.x;
    var dy = ty - p.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    if (d < 0.001) return true;
    var step = Math.min(speed, d);
    var nx = p.x + (dx / d) * step;
    var ny = p.y + (dy / d) * step;
    var r = barRect();
    var box = r ? boxForS(r, s) : null;
    if (box && !insideBox(box, p.x, p.y) && insideBox(box, nx, ny)) {
      if (!insideBox(box, nx, p.y)) {
        ny = p.y;
      } else if (!insideBox(box, p.x, ny)) {
        nx = p.x;
      } else {
        nx = p.x;
        ny = p.y;
      }
    }
    p.x = nx;
    p.y = ny;
    clampPosP(p, s);
    if (paint) paint(directionSprite(dx, dy), frames);
    return d <= speed + 1;
  }

  function routeTo(tx, ty, speed) {
    return routeP(pos, setSprite, tx, ty, speed, size());
  }

  function routeP(p, paint, tx, ty, speed, s) {
    var aim = detourP(p, tx, ty, s);
    var done = moveP(p, paint, aim.x, aim.y, speed, s);
    if (aim.goal) return done;
    return dist(p.x, p.y, tx, ty) <= speed + 1;
  }

  function zoneRect(forceSearch) {
    if (isGlobal()) return null;
    var c = cs();
    if (!c) return null;
    if (!forceSearch && c.spot === "custom") {
      var z = c.zone;
      return {
        left: z.x * window.innerWidth,
        top: z.y * window.innerHeight,
        width: Math.max(20, z.w * window.innerWidth),
        height: Math.max(20, z.h * window.innerHeight)
      };
    }
    var r = barRect();
    if (!r) return null;
    var s = size();
    var inset = clamp(r.height * 0.34, 4, 20);
    var side = clamp(r.width * 0.25, s * 1.4, 150);
    side = Math.min(side, Math.max(s * 1.4, r.width - inset * 2));
    var bottom = r.top - s * 0.05;
    var top = bottom - s;
    var left = clamp(r.left + inset, EDGE, r.right - side - inset);
    return { left: left, top: top, width: side, height: s };
  }

  function napSpot(forceSearch) {
    if (isGlobal()) {
      var gb = viewBounds();
      napAt.x = clamp(pos.x, gb.loX, gb.hiX);
      napAt.y = clamp(pos.y, gb.loY, gb.hiY);
      return napAt;
    }
    var z = zoneRect(forceSearch);
    if (!z) {
      var fb = viewBounds();
      return { x: clamp(fb.loX + 40, fb.loX, fb.hiX), y: clamp(fb.loY + 40, fb.loY, fb.hiY) };
    }
    var s = size() * 0.5;
    var x = z.left + s + Math.random() * Math.max(1, z.width - size());
    var y = z.top + s + Math.random() * Math.max(1, z.height - size());
    var b = viewBounds();
    x = clamp(x, b.loX, b.hiX);
    y = clamp(y, b.loY, b.hiY);
    var r = barRect();
    if (r) {
      var box = boxFor(r);
      if (insideBox(box, x, y)) {
        var out = nearestOutside(box, x, y);
        x = clamp(out.x, b.loX, b.hiX);
        y = clamp(out.y, b.loY, b.hiY);
      }
    }
    napAt.x = x;
    napAt.y = y;
    return napAt;
  }

  function isTyping() {
    var a = document.activeElement;
    if (!a) return false;
    var tag = a.tagName;
    if (tag === "TEXTAREA") return true;
    if (tag === "INPUT") {
      var t = (a.type || "").toLowerCase();
      return t !== "checkbox" && t !== "radio" && t !== "range" && t !== "button";
    }
    return a.isContentEditable === true;
  }

  function wake() {
    idleTicks = 0;
    idleAnim = null;
    idleFrame = 0;
    dozeUntil = 0;
    if (mode === "sleep" || mode === "goNap" || mode === "doze") mode = "follow";
  }

  function startIdle(name) {
    idleAnim = name;
    idleFrame = 0;
  }

  function goNap(forceSearch) {
    var spot = napSpot(forceSearch);
    target.x = spot.x;
    target.y = spot.y;
    mode = "goNap";
  }

  function pauseNap() {
    pausedNap = true;
    spin = 0;
    spinVel = 0;
    idleTicks = 0;
    idleAnim = null;
    idleFrame = 0;
    goNap(true);
    say("zzz.", 30);
  }

  function wander(reachMin, reachMax) {
    var angle = Math.random() * Math.PI * 2;
    var reach = reachMin + Math.random() * (reachMax - reachMin);
    target.x = clamp(pos.x + Math.cos(angle) * reach, EDGE + size(), window.innerWidth - EDGE - size());
    target.y = clamp(pos.y + Math.sin(angle) * reach, EDGE + size(), window.innerHeight - EDGE - size());
    mode = "wander";
  }

  function startDoze(ms) {
    mode = "doze";
    dozeUntil = Date.now() + ms;
    idleTicks = 0;
    idleAnim = "sleep";
    idleFrame = 0;
    setSprite("sleeping", 0);
    if (Math.random() < 0.55) say(SLEEPY_THOUGHTS[Math.floor(Math.random() * SLEEPY_THOUGHTS.length)], 18);
  }

  function idleTick() {
    var c = cs();
    idleTicks++;
    if (!c) return;

    if (idleAnim === "scratch") {
      setSprite("scratch", idleFrame);
      idleFrame++;
      if (idleFrame > 9) idleAnim = null;
      return;
    }
    if (c.mood !== "playful" && c.napTyping && idleTicks > 8 && isTyping()) {
      if (mode !== "goNap") goNap();
      return;
    }

    if (c.mood === "sleepy" && idleTicks > 70) {
      if (mode !== "goNap") goNap();
      return;
    }

    if (c.mood === "curious" && idleTicks > 14 && Math.random() < 0.032) {
      if (curiousWanders >= 2 && dist(pos.x, pos.y, mouse.x, mouse.y) > size() * 2.4) {
        curiousWanders = 0;
        startDoze(3600 + Math.random() * 4200);
        return;
      }
      curiousWanders++;
      wander(110, 300);
      return;
    }

    if (c.mood === "playful" && idleTicks > 9 && Math.random() < 0.048) {
      wander(140, 360);
      zoomUntil = Date.now() + 650 + Math.random() * 900;
      if (Math.random() < 0.22) say("zoomies!", 10);
      return;
    }

    setSprite("idle", 0);
  }

  function tossBox() {
    var r = barRect();
    if (!r) return null;
    var s = size() * 0.5;
    return {
      left: r.left - s * 0.55,
      right: r.right + s * 0.55,
      top: r.top - s * 0.55,
      bottom: r.bottom + s * 0.55
    };
  }

  function tossDamp(v) {
    if (v > 0) v = Math.max(0, v - TOSS_FRICTION);
    else if (v < 0) v = Math.min(0, v + TOSS_FRICTION);
    return v * TOSS_DRAG;
  }

  function tossStep(b, box) {
    pos.x += vel.x / TOSS_STEPS;
    pos.y += vel.y / TOSS_STEPS;

    if (pos.x < b.loX) {
      pos.x = b.loX;
      vel.x = Math.abs(vel.x) * TOSS_WALL;
      spinVel = -Math.abs(spinVel) * 0.7;
    } else if (pos.x > b.hiX) {
      pos.x = b.hiX;
      vel.x = -Math.abs(vel.x) * TOSS_WALL;
      spinVel = Math.abs(spinVel) * 0.7;
    }
    if (pos.y < b.loY) {
      pos.y = b.loY;
      vel.y = Math.abs(vel.y) * TOSS_WALL;
      spinVel *= 0.7;
    } else if (pos.y > b.hiY) {
      pos.y = b.hiY;
      vel.y = -Math.abs(vel.y) * TOSS_WALL;
      spinVel *= 0.7;
    }

    if (!box) return;
    if (pos.x <= box.left || pos.x >= box.right || pos.y <= box.top || pos.y >= box.bottom) return;

    var dl = pos.x - box.left;
    var dr = box.right - pos.x;
    var dt = pos.y - box.top;
    var db = box.bottom - pos.y;
    var m = Math.min(dl, dr, dt, db);
    if (m === dt) {
      pos.y = box.top;
      vel.y = -Math.abs(vel.y) * TOSS_BAR;
    } else if (m === db) {
      pos.y = box.bottom;
      vel.y = Math.abs(vel.y) * TOSS_BAR;
    } else if (m === dl) {
      pos.x = box.left;
      vel.x = -Math.abs(vel.x) * TOSS_BAR;
    } else {
      pos.x = box.right;
      vel.x = Math.abs(vel.x) * TOSS_BAR;
    }
    spinVel *= 0.7;
  }

  function tossTick() {
    var b = viewBounds();
    var box = tossBox();

    vel.x = tossDamp(vel.x);
    vel.y = tossDamp(vel.y);

    for (var i = 0; i < TOSS_STEPS; i++) tossStep(b, box);

    spin += spinVel;
    spinVel *= 0.985;

    if (Math.abs(vel.x) < TOSS_STOP) vel.x = 0;
    if (Math.abs(vel.y) < TOSS_STOP) vel.y = 0;

    if (vel.x !== 0 || vel.y !== 0) {
      setSprite(directionSprite(vel.x, vel.y || 0.001), frames);
    }

    if (vel.x === 0 && vel.y === 0) {
      flying = false;
      spin = 0;
      spinVel = 0;
      setSprite("idle", 0);
      mouse.x = pos.x;
      mouse.y = pos.y;
      if (tossSpeed > TOSS_MAX * 0.6) say(Math.random() < 0.5 ? "hisss!" : "hmp.", 20);
      else say(Math.random() < 0.6 ? "purr." : "again?", 20);
      tossSpeed = 0;
      wake();
    }

    place();
  }

  function besideAdult(s) {
    var gap = size() * 1.05;
    var dx = bpos.x - pos.x;
    var dy = bpos.y - pos.y;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    var b = boundsFor(s);
    return {
      x: clamp(pos.x + (dx / d) * gap, b.loX, b.hiX),
      y: clamp(pos.y + (dy / d) * gap + s * 0.15, b.loY, b.hiY)
    };
  }

  function playSpot(s) {
    var b = boundsFor(s);
    var a = Math.random() * Math.PI * 2;
    var r = 70 + Math.random() * 110;
    return {
      x: clamp(pos.x + Math.cos(a) * r, b.loX, b.hiX),
      y: clamp(pos.y + Math.sin(a) * r, b.loY, b.hiY)
    };
  }

  function babyPlayTarget(s) {
    if (Math.random() < 0.34) {
      var b = boundsFor(s);
      return {
        x: clamp(pos.x + (Math.random() - 0.5) * 18, b.loX, b.hiX),
        y: clamp(pos.y + (Math.random() - 0.5) * 18, b.loY, b.hiY)
      };
    }
    return playSpot(s);
  }

  function babyTick() {
    var c = cs();
    if (!c || !c.on || !c.baby || !babyEl || document.hidden) return;

    bframes++;
    bPop += (1 - bPop) * 0.22;

    if (bBubbleUntil && Date.now() > bBubbleUntil) {
      babyBubbleEl.classList.remove("show");
      bBubbleUntil = 0;
    }

    var s = bsize();
    var speed = Math.max(4, c.speed * 0.9);

    if (c.paused || mode === "sleep" || mode === "goNap" || mode === "doze") {
      if (mode !== "sleep" && mode !== "doze") {
        bmode = "follow";
        if (dist(bpos.x, bpos.y, pos.x, pos.y) > size() * 1.15) {
          routeP(bpos, babyPaint, pos.x, pos.y, speed * 1.6, s);
        } else {
          babyPaint("idle", 0);
        }
        bPlace();
        return;
      }
      if (bmode !== "sleep" && bmode !== "toNap") {
        bmode = "toNap";
        var spot = besideAdult(s);
        bTarget.x = spot.x;
        bTarget.y = spot.y;
      }
      if (bmode === "toNap") {
        if (routeP(bpos, babyPaint, bTarget.x, bTarget.y, speed, s)) bmode = "sleep";
      } else {
        babyPaint("sleeping", Math.floor(bframes / 7));
      }
      bPlace();
      return;
    }
    if (bmode === "sleep" || bmode === "toNap") {
      bmode = "follow";
      bIdle = 0;
    }

    if (Date.now() < playUntil) {
      if (bmode !== "play") {
        bmode = "play";
        bTarget = babyPlayTarget(s);
      }
      if (routeP(bpos, babyPaint, bTarget.x, bTarget.y, speed * 1.65, s)) bTarget = babyPlayTarget(s);
      if (Math.random() < 0.02) babySay(Math.random() < 0.5 ? "nyoom!" : "!!", 10);
      bPlace();
      return;
    }
    if (bmode === "play") {
      bmode = "follow";
      bIdle = 0;
    }

    var gap = size() * 1.15;
    var d = dist(bpos.x, bpos.y, pos.x, pos.y);
    var hurry = d > gap * 3 ? 2.1 : (d > gap * 1.8 ? 1.45 : 1);
    if (d > gap) {
      var bx = bpos.x;
      var by = bpos.y;
      var arrived = routeP(bpos, babyPaint, pos.x, pos.y, speed * hurry, s);
      if (!arrived && bpos.x === bx && bpos.y === by) bIdle = 30;
      if (!arrived) {
        bPlace();
        return;
      }
    }

    bIdle++;
    if (bIdle > 16 && Math.random() < 0.012) {
      babySay(["mew.", "mrrp!", "peep.", "paw.", "sniff."][Math.floor(Math.random() * 5)], 14);
      bIdle = 0;
    }
    babyPaint("idle", 0);
    bPlace();
  }

  function tick() {
    tickMain();
    babyTick();
  }

  function tickMain() {
    var c = cs();
    if (!c || !c.on || !el) return;
    if (document.hidden) return;
    frames++;
    petPop += (1 - petPop) * 0.22;

    if (bubbleUntil && Date.now() > bubbleUntil) shutUp();

    if (flying) {
      tossTick();
      return;
    }

    if (dragging) {
      place();
      return;
    }

    if (mode === "eatHold") {
      eatTicks++;
      setSprite("scratch", Math.floor(eatTicks / 4));
      place();
      if (eatTicks >= 14) {
        mode = "follow";
        eatTicks = 0;
        idleTicks = 0;
        idleAnim = null;
      }
      return;
    }

    if (c.paused) {
      if (mode !== "goNap" && mode !== "sleep") pauseNap();
      if (mode === "goNap") {
        if (routeTo(target.x, target.y, Math.max(c.speed, 6))) {
          pos.x = target.x;
          pos.y = target.y;
          mode = "sleep";
          idleAnim = "sleep";
          idleFrame = 0;
          setSprite("sleeping", 0);
        }
      } else {
        setSprite("sleeping", Math.floor(frames / 7));
      }
      place();
      return;
    }

    if (pausedNap) {
      pausedNap = false;
      mode = "follow";
      idleTicks = 0;
      idleAnim = null;
    }

    if (treat && mode !== "eatHold") {
      if (dist(pos.x, pos.y, treat.x, treat.y) < size() * 0.6) {
        eatTreat();
        place();
        return;
      }
      mode = "eat";
      routeTo(treat.x, treat.y, c.speed);
      place();
      return;
    }

    if (holdUntil) {
      if (Date.now() > holdUntil) {
        holdUntil = 0;
      } else {
        if (mode === "goNap" || mode === "sleep" || mode === "doze" || mode === "wander") {
          mode = "follow";
          idleTicks = 0;
        }
        idleAnim = null;
        setSprite("idle", 0);
        place();
        return;
      }
    }

    if (mode === "goNap") {
      if (routeTo(target.x, target.y, c.speed)) {
        mode = "sleep";
        idleAnim = "sleep";
        idleFrame = 0;
        setSprite("sleeping", 0);
      }
      place();
      return;
    }

    if (mode === "sleep") {
      var reach = c.area || RANGE_DEFAULT;
      if (dist(pos.x, pos.y, mouse.x, mouse.y) < reach) {
        wake();
      } else {
        setSprite("sleeping", Math.floor(frames / 7));
        place();
        return;
      }
    }

    if (mode === "doze") {
      if (dist(pos.x, pos.y, mouse.x, mouse.y) < size() * 2.4) {
        wake();
      } else if (Date.now() >= dozeUntil) {
        wake();
        if (Math.random() < 0.72) wander(120, 310);
      } else {
        setSprite("sleeping", Math.floor(frames / 7));
        place();
        return;
      }
    }

    if (mode === "wander") {
      if (routeTo(target.x, target.y, c.speed)) {
        mode = "follow";
        idleTicks = 0;
      }
      place();
      return;
    }

    if (!c.follow) {
      setSprite("idle", 0);
      place();
      return;
    }

    var reach = c.area || RANGE_DEFAULT;
    var d = dist(pos.x, pos.y, mouse.x, mouse.y);
    var zooming = Date.now() < zoomUntil;
    var speed = zooming ? Math.max(c.speed + 6, c.speed * 1.8) : c.speed;

    if (c.baby && c.mood === "playful" && Date.now() < playUntil) {
      var chase = dist(pos.x, pos.y, bpos.x, bpos.y);
      if (chase > size() * 2.6) {
        routeTo(bpos.x, bpos.y, speed * 1.45);
        place();
        return;
      }
      orbitAngle += orbitDir * 0.3;
      var orbitR = size() * 2.1;
      routeTo(bpos.x + Math.cos(orbitAngle) * orbitR, bpos.y + Math.sin(orbitAngle) * orbitR, speed * 1.6);
      if (Math.random() < 0.012) say(Math.random() < 0.5 ? "wheee!" : "catch me!", 10);
      place();
      return;
    }

    if (c.baby && c.mood === "playful" && !treat && !holdUntil && Math.random() < 0.02) {
      playUntil = Date.now() + 2800 + Math.random() * 1400;
      orbitAngle = Math.atan2(pos.y - bpos.y, pos.x - bpos.x);
      orbitDir = Math.random() < 0.5 ? -1 : 1;
      if (dist(pos.x, pos.y, bpos.x, bpos.y) > 40) {
        say(Math.random() < 0.5 ? "tag!" : "over here!", 12);
      }
    }

    if (d > FOLLOW_GAP && d <= reach) {
      var bx = pos.x;
      var by = pos.y;
      var arrived = routeTo(mouse.x, mouse.y, speed);
      var stuck = !arrived && pos.x === bx && pos.y === by;
      if (!stuck && c.mood === "playful" && !zooming && Math.random() < 0.006) {
        zoomUntil = Date.now() + 1100;
        say("zoomies!", 12);
      }
      if (!arrived && !stuck) {
        place();
        return;
      }
    }

    idleTick();
    place();
  }

  function extURL(path) {
    try {
      if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getURL) {
        return chrome.runtime.getURL(path);
      }
    } catch (e) { }
    return path;
  }

  function makeTreat(x, y) {
    if (treatEl) treatEl.remove();
    var r = barRect();
    if (r) {
      var box = boxFor(r);
      if (insideBox(box, x, y)) {
        var out = nearestOutside(box, x, y);
        x = out.x;
        y = out.y;
      }
    }
    var node = document.createElement("span");
    node.className = "cat-treat";
    node.setAttribute("aria-hidden", "true");
    node.style.setProperty("--treat-size", treatSize() + "px");
    var img = document.createElement("img");
    var variant = Math.random() < 0.5 ? 1 : 2;
    var angle = Math.floor(Math.random() * 360) - 180;
    img.src = extURL("assets/treat/fish-" + variant + ".png");
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.setAttribute("aria-hidden", "true");
    img.style.setProperty("--treat-rot", angle + "deg");
    node.appendChild(img);
    hostFor().appendChild(node);
    treatEl = node;
    treat = { x: x, y: y };
    place();
    var c = cs();
    if (c && c.paused) return;
    mode = "eat";
    wake();
    say("for me?", 14);
  }

  function eatTreat() {
    if (treatEl) {
      treatEl.classList.add("nom");
      var node = treatEl;
      setTimeout(function () { node.remove(); }, 260);
    }
    treatEl = null;
    treat = null;
    mode = "eatHold";
    eatTicks = 0;
    idleTicks = 0;
    idleAnim = null;
    vel.x = 0;
    vel.y = 0;
    spin = 0;
    spinVel = 0;
    say("nom nom.", 18);
  }

  function capture(node, id) {
    if (!node.setPointerCapture) return;
    try { node.setPointerCapture(id); } catch (e) { }
  }

  function release(node, id) {
    if (!node.hasPointerCapture || !node.hasPointerCapture(id)) return;
    try { node.releasePointerCapture(id); } catch (e) { }
  }

  function onPointerDown(e) {
    var c = cs();
    if (!c || !c.on || c.paused || e.button !== 0) return;
    if (!c.toss && !c.pet) return;
    if (!c.toss) {
      petCat();
      e.preventDefault();
      return;
    }
    dragging = true;
    dragMoved = false;
    flying = false;
    mode = "follow";
    idleTicks = 0;
    idleAnim = null;
    capture(el, e.pointerId);
    el.classList.add("grabbed");
    el.style.cursor = "grabbing";
    grab.x = e.clientX;
    grab.y = e.clientY;
    grab.t = Date.now();
    grab.vx = 0;
    grab.vy = 0;
    e.preventDefault();
  }

  function onPointerMove(e) {
    if (!dragging) return;
    var now = Date.now();
    var dt = Math.max(8, now - grab.t);
    var dx = e.clientX - grab.x;
    var dy = e.clientY - grab.y;
    grab.vx = grab.vx * 0.45 + (dx / dt) * 0.55;
    grab.vy = grab.vy * 0.45 + (dy / dt) * 0.55;
    grab.t = now;
    grab.x = e.clientX;
    grab.y = e.clientY;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    lastMove = now;
    pos.x = e.clientX;
    pos.y = e.clientY;
    clampPos();
    if (Math.abs(dx) + Math.abs(dy) > 2) dragMoved = true;
    setSprite(directionSprite(dx, dy), frames);
    place();
    e.preventDefault();
  }

  function onPointerUp(e) {
    if (!dragging) return;
    dragging = false;
    el.classList.remove("grabbed");
    var c = cs();
    var grabCursor = c && (c.toss ? "grab" : (c.pet ? "pointer" : "default"));
    el.style.cursor = grabCursor || "grab";
    release(el, e.pointerId);
    if (!dragMoved) {
      petCat();
      return;
    }
    if (!c || !c.toss) {
      mode = "follow";
      return;
    }
    tossing();
  }

  function onBabyDown(e) {
    var c = cs();
    if (!c || !c.on || !c.baby || !c.pet || e.button !== 0) return;
    petBaby();
    e.preventDefault();
    e.stopPropagation();
  }

  function tossing() {
    var idle = Date.now() - grab.t;
    var decay = clamp(1 - (idle - 100) / 150, 0, 1);
    var vx = grab.vx * decay;
    var vy = grab.vy * decay;
    var raw = Math.sqrt(vx * vx + vy * vy);
    grab.vx = 0;
    grab.vy = 0;
    if (raw < TOSS_MIN) {
      vel.x = 0;
      vel.y = 0;
      spinVel = 0;
      flying = false;
      mode = "follow";
      return;
    }
    var speed = Math.min(TOSS_MAX, raw * TOSS_GAIN);
    vel.x = (vx / raw) * speed;
    vel.y = (vy / raw) * speed;
    tossSpeed = speed;
    spinVel = clamp(vel.x * 0.45, -26, 26);
    flying = true;
    mode = "follow";
  }

  function onMouseMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    lastMove = Date.now();
    var c = cs();
    if (c && c.paused) return;
    var reach = c && c.area ? c.area : RANGE_DEFAULT;
    var near = dist(pos.x, pos.y, e.clientX, e.clientY) <= reach;
    if (mode === "follow" && near) idleTicks = 0;
    if ((mode === "sleep" || mode === "goNap") && near) wake();
  }

  function isUiTarget(node) {
    if (!node || !node.closest) return false;
    return !!node.closest(".panel, .subpanel, .picker, .tutorial, .donebar, .searchbox, .handle, .oneko, .nap-zone, .search-panel, .ltg-root, button, a, input, textarea, select, label");
  }

  function onDocPointerDown(e) {
    var c = cs();
    if (!c || !c.on || !c.treat) return;
    if (e.button !== 0) return;
    if (isUiTarget(e.target)) return;
    var now = Date.now();
    var nearLast = dist(e.clientX, e.clientY, lastTapX, lastTapY) < 40;
    if (now - lastTap < 380 && nearLast) {
      dropTreat(e.clientX, e.clientY);
      e.preventDefault();
      lastTap = 0;
      return;
    }
    lastTap = now;
    lastTapX = e.clientX;
    lastTapY = e.clientY;
  }

  function dropTreat(x, y) {
    var c = cs();
    if (!c || !c.on || !c.treat) return;
    if (typeof x !== "number" || typeof y !== "number") {
      x = clamp(pos.x + 90, EDGE, window.innerWidth - EDGE);
      y = clamp(pos.y - 60, EDGE, window.innerHeight - EDGE);
    }
    var b = viewBounds();
    makeTreat(clamp(x, b.loX, b.hiX), clamp(y, b.loY, b.hiY));
    holdUntil = holdUntil ? 0 : Date.now() + HOLD_MS;
  }

  function bind() {
    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("pointerdown", onDocPointerDown, true);
    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, true);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    if (babyEl) babyEl.addEventListener("pointerdown", onBabyDown);
    window.addEventListener("pointerup", onPointerUp, true);
    window.addEventListener("pointercancel", onPointerUp, true);
    window.addEventListener("blur", function () {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("grabbed");
      el.style.cursor = "grab";
    });
    window.addEventListener("resize", function () {
      clampPos();
      clampPosP(bpos, bsize());
      place();
      bPlace();
    });
  }

  function sync() {
    if (!ready) return;
    var c = cs();
    if (c && c.on && el && !timer) {
      start();
      return;
    }
    if (c && el) el.style.setProperty("--follow-range", (c.area || RANGE_DEFAULT) + "px");
    if (zoneEl) {
      var show = !!(c && c.on && c.spot === "custom" && document.body.classList.contains("nap-edit"));
      zoneEl.classList.toggle("show", show);
    }
    applyVisibility();
    applyLook();
    applyBabyLook();
    clampPos();
    place();
    bPlace();
    if (c && c.paused) {
      flying = false;
      dragging = false;
      el.classList.remove("grabbed");
      el.style.cursor = "default";
      vel.x = 0;
      vel.y = 0;
      spin = 0;
      spinVel = 0;
      if (mode !== "goNap" && mode !== "sleep") pauseNap();
      place();
    } else if (pausedNap) {
      pausedNap = false;
      mode = "follow";
      idleTicks = 0;
      idleAnim = null;
      place();
    } else if (c && c.mood === "playful" && (mode === "sleep" || mode === "goNap" || mode === "doze")) {
      wake();
      place();
    }
  }

  function start() {
    if (!el || !window.LT) return;
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(tick, TICK);
    bind();
    sync();
  }

  function init() {
    if (!isGlobal() && document.documentElement.getAttribute("data-lt-panel") === "embed") return;
    if (isGlobal()) {
      window.__LT_GLOBAL__.whenReady(function () {
        el = byId("cat");
        bubbleEl = byId("catBubble");
        babyEl = byId("babyCat");
        babyBubbleEl = byId("babyBubble");
        zoneEl = byId("napZone");
        if (!el) return;
        ready = true;
        mouse.x = window.innerWidth * 0.5;
        mouse.y = window.innerHeight * 0.5;
        pos.x = window.innerWidth - size() * 2.5;
        pos.y = window.innerHeight - size() * 2.5;
        clampPos();
        bpos.x = clamp(pos.x + bsize() * 0.7, EDGE + bsize() / 2, window.innerWidth - EDGE - bsize() / 2);
        bpos.y = clamp(pos.y + bsize() * 0.45, EDGE + bsize() / 2, window.innerHeight - EDGE - bsize() / 2);
        applyLook();
        applyBabyLook();
        place();
        bPlace();
        window.LT.onChange(function () {
          var c = cs();
          if (c && c.on && !timer) start();
          sync();
        });
        if (cs() && cs().on) start();
        sync();
      });
      return;
    }
    el = byId("cat");
    bubbleEl = byId("catBubble");
    babyEl = byId("babyCat");
    babyBubbleEl = byId("babyBubble");
    zoneEl = byId("napZone");
    if (!el) return;
    window.LT.ready(function () {
      ready = true;
      mouse.x = window.innerWidth * 0.5;
      mouse.y = window.innerHeight * 0.5;
      var spot = napSpot(false);
      pos.x = spot.x;
      pos.y = spot.y;
      bpos.x = clamp(pos.x + bsize() * 0.7, EDGE + bsize() / 2, window.innerWidth - EDGE - bsize() / 2);
      bpos.y = clamp(pos.y + bsize() * 0.45, EDGE + bsize() / 2, window.innerHeight - EDGE - bsize() / 2);
      applyLook();
      applyBabyLook();
      place();
      bPlace();
      start();
      window.LT.onChange(function () {
        var c = cs();
        if (c && c.on && !timer) start();
        sync();
      });
    });
  }

  window.Oneko = {
    skins: SKINS,
    applyLook: applyLook,
    sync: sync,
    dropTreat: dropTreat,
    pet: petCat,
    petBaby: petBaby,
    showRange: showRange,
    say: function (text) { say(text, 30); },
    baby: function () { return { x: bpos.x, y: bpos.y, mode: bmode }; }
  };

  init();
})();
