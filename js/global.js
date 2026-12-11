(function () {
  "use strict";

  if (window.__LT_GLOBAL__) return;

  var ROOT_ID = "lovelytabs-global";
  var CAT_DEFAULTS = {
    on: false,
    paused: false,
    skin: "classic",
    custom: false,
    size: 32,
    opacity: 100,
    tint: 0,
    follow: true,
    mood: "sleepy",
    napTyping: false,
    toss: true,
    pet: true,
    baby: false,
    treat: true,
    bubbles: true,
    speed: 8,
    area: 240,
    spot: "search",
    zone: { x: 0.12, y: 0.62, w: 0.2, h: 0.2 }
  };
  var IDS = {
    cat: "ltg-cat",
    catBubble: "ltg-cat-bubble",
    babyCat: "ltg-baby-cat",
    babyBubble: "ltg-baby-bubble",
    napZone: "ltg-nap-zone"
  };

  var g = {
    root: null,
    ids: IDS,
    skinBase: "",
    effects: null,
    config: null,
    applied: false,
    onekoLoaded: false,
    waiters: [],
    watchers: [],
    whenReady: function (fn) {
      if (typeof fn !== "function") return;
      if (g.applied) fn();
      else g.waiters.push(fn);
    }
  };
  window.__LT_GLOBAL__ = g;

  var cursorEl = null;
  var cursorMoveBound = false;
  var configAttempts = 0;

  function make(tag, id, cls) {
    var node = document.createElement(tag);
    node.id = id;
    if (cls) node.className = cls;
    return node;
  }

  function ensureRoot() {
    if (g.root && g.root.isConnected) return g.root;
    var root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = ROOT_ID;
      root.className = "ltg-root";
      root.setAttribute("aria-hidden", "true");
      root.setAttribute("data-lovelytabs", "global");
    }
    if (!document.getElementById(IDS.cat)) {
      root.appendChild(make("div", IDS.cat, "oneko off"));
      root.appendChild(make("div", IDS.catBubble, "cat-bubble"));
      root.appendChild(make("div", IDS.babyCat, "oneko baby off"));
      root.appendChild(make("div", IDS.babyBubble, "cat-bubble baby"));
    }
    if (!root.parentNode) {
      (document.documentElement || document.body).appendChild(root);
    }
    g.root = root;
    return root;
  }

  function ensureLT() {
    var LT = window.LT;
    if (LT && LT.__ltg) return LT;
    LT = {
      __ltg: true,
      state: { cat: null },
      assets: { cat: null, font: null, cursor: null },
      save: function () { },
      commit: function () { },
      ready: function (fn) { if (typeof fn === "function") fn(); },
      onChange: function (fn) {
        if (typeof fn !== "function") return;
        if (g.watchers.indexOf(fn) < 0) g.watchers.push(fn);
      },
      openSub: function () { },
      closeSub: function () { },
      closeAll: function () { }
    };
    window.LT = LT;
    return LT;
  }

  function normalizeCat(raw) {
    var out = JSON.parse(JSON.stringify(CAT_DEFAULTS));
    if (!raw || typeof raw !== "object") return out;
    for (var key in out) {
      if (!Object.prototype.hasOwnProperty.call(raw, key)) continue;
      var value = raw[key];
      if (key === "zone") {
        if (value && typeof value === "object") {
          out.zone = {
            x: Number(value.x) || 0.12,
            y: Number(value.y) || 0.62,
            w: Number(value.w) || 0.2,
            h: Number(value.h) || 0.2
          };
        }
        continue;
      }
      if (typeof out[key] === "boolean") out[key] = Boolean(value);
      else if (typeof out[key] === "number") out[key] = Number(value);
      else out[key] = value;
    }
    if (!out.size || out.size < 8) out.size = 32;
    if (!out.speed || out.speed < 1) out.speed = 8;
    if (!out.area || out.area < 10) out.area = 240;
    return out;
  }

  function trackCursor(e) {
    if (!cursorEl) return;
    cursorEl.style.left = e.clientX + "px";
    cursorEl.style.top = e.clientY + "px";
  }

  function applyCursor(url, animated) {
    var root = ensureRoot();
    if (cursorEl) {
      cursorEl.remove();
      cursorEl = null;
    }
    document.documentElement.classList.remove("ltg-cursor", "ltg-cursor-anim");
    document.documentElement.style.removeProperty("--ltg-cursor");
    if (!url) return;
    if (animated) {
      var img = document.createElement("img");
      img.className = "ltg-cursor-layer";
      img.alt = "";
      img.decoding = "async";
      img.src = url;
      img.style.left = "-100px";
      img.style.top = "-100px";
      root.appendChild(img);
      cursorEl = img;
      if (!cursorMoveBound) {
        window.addEventListener("mousemove", trackCursor, { passive: true });
        cursorMoveBound = true;
      }
      document.documentElement.classList.add("ltg-cursor-anim");
    } else {
      document.documentElement.style.setProperty(
        "--ltg-cursor",
        "url(\"" + String(url).replace(/"/g, "%22") + "\") 4 4, auto"
      );
      document.documentElement.classList.add("ltg-cursor");
    }
  }

  function applyConfig(config) {
    if (!config || typeof config !== "object") return;
    g.config = config;
    g.skinBase = typeof config.skinBase === "string" ? config.skinBase : "";
    g.effects = config.effects && typeof config.effects === "object" ? config.effects : {};
    var LT = ensureLT();
    var cat = normalizeCat(config.cat);
    cat.on = Boolean(g.effects.oneko);
    if (!config.catSprite) cat.custom = false;
    LT.state.cat = cat;
    LT.assets.cat = config.catSprite ? { url: config.catSprite, name: "", type: "" } : null;

    var cursorOn = Boolean(g.effects.cursor && config.cursorUrl);
    applyCursor(cursorOn ? config.cursorUrl : "", Boolean(config.cursor && config.cursor.animated !== false));

    g.applied = true;
    var waiters = g.waiters.slice();
    g.waiters = [];
    for (var i = 0; i < waiters.length; i++) {
      try { waiters[i](cat); } catch (e) { }
    }
    var watchers = g.watchers.slice();
    for (var w = 0; w < watchers.length; w++) {
      try { watchers[w](cat); } catch (e) { }
    }
    if (window.Oneko && window.Oneko.sync) window.Oneko.sync();
  }

  function loadConfig() {
    var api = typeof browser !== "undefined" && browser && browser.runtime ? browser : chrome;
    try {
      api.runtime.sendMessage({ type: "lt-global:config" }).then(function (config) {
        if (!config) {
          if (configAttempts < 4) {
            configAttempts += 1;
            window.setTimeout(loadConfig, 1200);
          }
          return;
        }
        configAttempts = 0;
        applyConfig(config);
      }, function () { });
    } catch (e) { }
  }

  ensureLT();
  ensureRoot();

  try {
    chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
      if (!message || typeof message !== "object") return;
      if (message.type === "lt-global:ping") {
        sendResponse({ ok: true });
        return;
      }
      if (message.type === "lt-global:update") {
        loadConfig();
        sendResponse({ ok: true });
      }
    });
  } catch (e) { }

  loadConfig();
})();
