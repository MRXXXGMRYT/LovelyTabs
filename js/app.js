(function () {
  "use strict";

  var DEFAULTS = {
    theme: "dark",
    motion: true,
    dim: 18,
    search: {
      on: true,
      width: 600,
      blur: 22,
      alpha: 52,
      mode: "solid",
      c1: "#1a1a1f",
      c2: "#ff5f9e",
      angle: 135
    },
    bg: "media",
    color: { type: "solid", c1: "#ffffff", c2: "#ff5f9e", angle: 135 },
    media: null,
    clock: {
      on: false,
      size: 44,
      mode: "solid",
      c1: "#ffffff",
      c2: "#ff5f9e",
      angle: 135,
      x: 0.06,
      y: 0.93,
      seconds: false,
      h24: true
    },
    cat: {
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
    },
    font: { custom: false, name: "" },
    cursor: { custom: false, name: "", animated: true },
    keybind: "Ctrl+Shift+L",
    tutorialSeen: false,
    auth: null,
    assets: {},
    global: { font: false, cursor: false, oneko: false, sites: [] }
  };

  var SKIN_IDS = [
    "classic", "black", "gray", "calico", "tora", "catppuccin", "ghost", "silver",
    "spirit", "valentine", "maia", "vaporwave", "ginger", "sage", "siamese",
    "strawberry-milk", "blue-frost", "lavender", "tuxedo", "peach", "honey",
    "mocha", "mint", "midnight-blue"
  ];
  var CLOCK_MODES = ["solid", "gradient", "liquid", "frozen"];
  var SEARCH_MODES = ["solid", "gradient", "liquid", "frozen"];
  var SEARCH_LABELS = {
    solid: "Solid",
    gradient: "Gradient",
    liquid: "Liquid",
    frozen: "Frozen"
  };
  var FONT_STACK = "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif";

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function extend(target, source) {
    if (!source || typeof source !== "object") return target;
    for (var key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
    }
    return target;
  }

  var root = document.documentElement;
  var stage = document.getElementById("stage");
  var form = document.getElementById("search");
  var input = document.getElementById("q");
  var searchbox = document.querySelector(".searchbox");
  var suggests = document.getElementById("suggests");
  var suggestTpl = document.getElementById("suggestTpl");
  var handle = document.getElementById("handle");
  var panel = document.getElementById("panel");
  var closeBtn = document.getElementById("close");
  var motionBtn = document.getElementById("motion");
  var themes = document.getElementById("themes");
  var dimInput = document.getElementById("dim");
  var dimRow = document.getElementById("dimRow");
  var dimVal = document.getElementById("dimVal");
  var center = document.getElementById("center");

  var bgcards = document.getElementById("bgcards");
  var customBtn = document.getElementById("custom");
  var customChip = document.getElementById("customChip");
  var customLabel = document.getElementById("customLabel");
  var useMediaBtn = document.getElementById("useMedia");

  var advToggle = document.getElementById("advToggle");
  var advBody = document.getElementById("advBody");
  var imageHint = document.getElementById("imageHint");
  var videoHint = document.getElementById("videoHint");
  var imagePick = document.getElementById("imagePick");
  var videoPick = document.getElementById("videoPick");
  var imageName = document.getElementById("imageName");
  var videoName = document.getElementById("videoName");
  var imageThumb = document.getElementById("imageThumb");
  var videoThumb = document.getElementById("videoThumb");
  var fileInput = document.getElementById("mediaFile");
  var miniTpl = document.getElementById("miniTpl");

  var picker = document.getElementById("picker");
  var pickerCard = picker.querySelector(".picker-card");
  var pickerTitle = document.getElementById("pickerTitle");
  var pickerClose = document.getElementById("pickerClose");
  var tabs = picker.querySelector(".tabs");
  var sv = document.getElementById("sv");
  var svDot = document.getElementById("svDot");
  var hue = document.getElementById("hue");
  var stops = document.getElementById("stops");
  var stopA = document.getElementById("stopA");
  var stopB = document.getElementById("stopB");
  var angle = document.getElementById("angle");
  var angleVal = document.getElementById("angleVal");
  var gpreview = document.getElementById("gpreview");
  var hexInput = document.getElementById("hex");
  var hexChip = document.getElementById("hexChip");
  var eyedrop = document.getElementById("eyedrop");
  var presets = document.getElementById("presets");
  var cancelBtn = document.getElementById("cancel");
  var applyBtn = document.getElementById("apply");

  var searchToggle = document.getElementById("searchToggle");
  var searchSettings = document.getElementById("searchSettings");
  var searchPanel = document.getElementById("searchPanel");
  var searchSub = document.getElementById("searchSub");
  var searchWidth = document.getElementById("searchWidth");
  var searchWidthVal = document.getElementById("searchWidthVal");
  var searchBlur = document.getElementById("searchBlur");
  var searchBlurVal = document.getElementById("searchBlurVal");
  var searchAlpha = document.getElementById("searchAlpha");
  var searchAlphaVal = document.getElementById("searchAlphaVal");
  var searchModes = document.getElementById("searchModes");
  var searchColor = document.getElementById("searchColor");
  var searchChip = document.getElementById("searchChip");
  var searchColorLabel = document.getElementById("searchColorLabel");
  var searchReset = document.getElementById("searchReset");
  var clockEl = document.getElementById("clock");
  var clockTime = document.getElementById("clockTime");
  var clockSub = document.getElementById("clockSub");
  var clockToggle = document.getElementById("clockToggle");
  var clockSettings = document.getElementById("clockSettings");
  var clockPanel = document.getElementById("clockPanel");
  var clockOn = document.getElementById("clockOn");
  var clockSize = document.getElementById("clockSize");
  var clockSizeVal = document.getElementById("clockSizeVal");
  var clockModes = document.getElementById("clockModes");
  var clockColor = document.getElementById("clockColor");
  var clockChip = document.getElementById("clockChip");
  var clockColorLabel = document.getElementById("clockColorLabel");
  var clockSeconds = document.getElementById("clockSeconds");
  var clock24 = document.getElementById("clock24");
  var clockPosPanel = document.getElementById("clockPosPanel");
  var clockReset = document.getElementById("clockReset");

  var catToggle = document.getElementById("catToggle");
  var catCustom = document.getElementById("catCustom");
  var catPause = document.getElementById("catPause");
  var catPauseLabel = document.getElementById("catPauseLabel");
  var catOptions = document.getElementById("catOptions");
  var catSkinPanel = document.getElementById("catSkinPanel");
  var catOptPanel = document.getElementById("catOptPanel");
  var catSkins = document.getElementById("catSkins");
  var skinCustomThumb = document.getElementById("skinCustomThumb");
  var skinCustomName = document.getElementById("skinCustomName");
  var skinCustomPick = document.getElementById("skinCustomPick");
  var catSkinReset = document.getElementById("catSkinReset");
  var catSettings = document.getElementById("catSettings");
  var catSub = document.getElementById("catSub");
  var catFollow = document.getElementById("catFollow");
  var catMood = document.getElementById("catMood");
  var catMoodHint = document.getElementById("catMoodHint");
  var catNapTyping = document.getElementById("catNapTyping");
  var catToss = document.getElementById("catToss");
  var catPet = document.getElementById("catPet");
  var catBaby = document.getElementById("catBaby");
  var catTreat = document.getElementById("catTreat");
  var catBubbles = document.getElementById("catBubbles");
  var catSpot = document.getElementById("catSpot");
  var catAdjust = document.getElementById("catAdjust");
  var catAdjustHint = document.getElementById("catAdjustHint");
  var catSize = document.getElementById("catSize");
  var catSizeVal = document.getElementById("catSizeVal");
  var catOpacity = document.getElementById("catOpacity");
  var catOpacityVal = document.getElementById("catOpacityVal");
  var catTint = document.getElementById("catTint");
  var catTintVal = document.getElementById("catTintVal");
  var catSpeed = document.getElementById("catSpeed");
  var catSpeedVal = document.getElementById("catSpeedVal");
  var catDistance = document.getElementById("catDistance");
  var catDistanceVal = document.getElementById("catDistanceVal");
  var catReset = document.getElementById("catReset");
  var napZone = document.getElementById("napZone");

  var fontThumb = document.getElementById("fontThumb");
  var fontName = document.getElementById("fontName");
  var fontPick = document.getElementById("fontPick");
  var cursorThumb = document.getElementById("cursorThumb");
  var cursorName = document.getElementById("cursorName");
  var cursorPick = document.getElementById("cursorPick");
  var cursorAnimated = document.getElementById("cursorAnimated");
  var fontHint = document.getElementById("fontHint");
  var cursorHint = document.getElementById("cursorHint");
  var keybindInput = document.getElementById("keybind");
  var tutorialShow = document.getElementById("tutorialShow");
  var resetAll = document.getElementById("resetAll");

  var globalFont = document.getElementById("globalFont");
  var globalCursor = document.getElementById("globalCursor");
  var globalOneko = document.getElementById("globalOneko");
  var globalHint = document.getElementById("globalHint");
  var globalGrant = document.getElementById("globalGrant");
  var globalFontHint = document.getElementById("globalFontHint");
  var globalCursorHint = document.getElementById("globalCursorHint");
  var sitesBtn = document.getElementById("sitesBtn");
  var sitesSub = document.getElementById("sitesSub");
  var sitesPanel = document.getElementById("sitesPanel");
  var siteNow = document.getElementById("siteNow");
  var siteNowName = document.getElementById("siteNowName");
  var siteForm = document.getElementById("siteForm");
  var siteInput = document.getElementById("siteInput");
  var siteNote = document.getElementById("siteNote");
  var sitesList = document.getElementById("sitesList");
  var sitesEmpty = document.getElementById("sitesEmpty");
  var sitesReset = document.getElementById("sitesReset");

  var tutorial = document.getElementById("tutorial");
  var tutorialKey = document.getElementById("tutorialKey");
  var tutorialDone = document.getElementById("tutorialDone");
  var donebar = document.getElementById("donebar");
  var donebarBtn = document.getElementById("donebarBtn");
  var confirmBox = document.getElementById("confirmBox");
  var confirmTitle = document.getElementById("confirmTitle");
  var confirmText = document.getElementById("confirmText");
  var confirmWarn = document.getElementById("confirmWarn");
  var confirmCancel = document.getElementById("confirmCancel");
  var confirmGo = document.getElementById("confirmGo");

  var catSpriteFile = document.getElementById("catSpriteFile");
  var fontFile = document.getElementById("fontFile");
  var cursorFile = document.getElementById("cursorFile");

  var state = clone(DEFAULTS);
  var videoEl = null;
  var stillEl = null;
  var panelOpen = false;
  var openSubId = null;
  var hoverTimer = 0;
  var inZone = false;
  var FADE_MS = 460;
  var EDGE_PX = 46;
  var hasStoredMotion = false;
  var booted = false;
  var readyQueue = [];
  var changeListeners = [];
  var lastLocalWrite = 0;

  var panelParams = null;
  try { panelParams = new URLSearchParams(window.location.search); } catch (e) { }
  var panelMode = Boolean(panelParams && panelParams.get("panel") === "1");
  var panelStandalone = panelMode && panelParams.get("standalone") === "1";
  var panelEmbed = panelMode && !panelStandalone;
  var panelPreview = false;
  var panelToken = panelMode ? String(panelParams.get("token") || "") : "";
  var panelSiteRaw = panelMode ? String(panelParams.get("site") || "") : "";
  var panelSite = normalizeSiteOrigin(panelSiteRaw);
  var globalPermission = null;
  var globalBusy = false;

  var assets = { cat: null, font: null, cursor: null };
  var fontFace = null;
  var cursorEl = null;
  var cursorTracking = false;

  var posMode = false;
  var clockDrag = false;
  var posResume = null;

  var napEdit = false;
  var napDrag = null;

  var pickerTarget = "bg";

  function extApi() {
    if (typeof browser !== "undefined" && browser && browser.runtime) return browser;
    return typeof chrome !== "undefined" && chrome && chrome.runtime ? chrome : null;
  }

  function extApiUsesPromises() {
    return typeof browser !== "undefined" && Boolean(browser && browser.runtime);
  }

  function chromeStore() {
    if (typeof browser !== "undefined" && browser.storage && browser.storage.local) {
      return browser.storage.local;
    }
    return typeof chrome !== "undefined" && chrome.storage && chrome.storage.local
      ? chrome.storage.local
      : null;
  }

  function loadState() {
    var store = chromeStore();
    if (!store) {
      try {
        var raw = JSON.parse(localStorage.getItem("sp") || "null");
        if (raw) {
          extend(state, raw);
          if (typeof raw.motion === "boolean") hasStoredMotion = true;
        }
      } catch (e) { }
      return Promise.resolve();
    }
    return store.get(null).then(function (saved) {
      if (!saved) return;
      extend(state, saved);
      if (typeof saved.motion === "boolean") hasStoredMotion = true;
    }).catch(function () { });
  }

  var saveTimer = 0;

  function persist() {
    lastLocalWrite = Date.now();
    try { localStorage.setItem("sp", JSON.stringify(state)); } catch (e) { }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      var store = chromeStore();
      if (!store) return;
      var p = store.set(state);
      if (p && p.catch) p.catch(function () { });
    }, 150);
  }

  function notify() {
    for (var i = 0; i < changeListeners.length; i++) {
      try { changeListeners[i](state); } catch (e) { }
    }
  }

  function save() {
    persist();
    notify();
  }

  function flushReady() {
    var queue = readyQueue;
    readyQueue = [];
    for (var i = 0; i < queue.length; i++) {
      try { queue[i](); } catch (e) { }
    }
  }

  var LT = {
    state: state,
    assets: assets,
    save: save,
    commit: save,
    ready: function (fn) {
      if (typeof fn !== "function") return;
      if (booted) fn();
      else readyQueue.push(fn);
    },
    onChange: function (fn) {
      if (typeof fn === "function") changeListeners.push(fn);
    },
    openSub: function (id) { openSub(id); },
    closeSub: function () { closeSub(); },
    closeAll: function () { hideSub(); if (panelOpen) closePanel(); }
  };

  var MEDIA_DB = "lovelytabs-media";
  var LEGACY_DB = "motiontabs-media";
  var MEDIA_STORE = "media";
  var MEDIA_KEYS = ["image", "video"];
  var ASSET_KEYS = ["cat", "font", "cursor"];
  var ALL_SLOTS = MEDIA_KEYS.concat(ASSET_KEYS);
  var FALLBACK = { image: "assets/bg.webp", video: "assets/bg.mp4" };
  var IMAGE_TYPES = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/svg+xml": "svg"
  };
  var VIDEO_TYPES = {
    "video/mp4": "mp4",
    "image/gif": "gif",
    "image/apng": "apng"
  };

  var mediaUrls = { image: null, video: null };
  var mediaTypes = { image: null, video: null };
  var mediaNames = { image: "", video: "" };
  var mediaGuard = "";
  var dbPromise = null;

  function extOf(name) {
    var m = /\.([a-z0-9]+)$/i.exec(name || "");
    return m ? m[1].toLowerCase() : "";
  }

  function mimeFromExt(ext) {
    switch (ext) {
      case "png": return "image/png";
      case "jpg":
      case "jpeg": return "image/jpeg";
      case "webp": return "image/webp";
      case "svg": return "image/svg+xml";
      case "gif": return "image/gif";
      case "apng": return "image/apng";
      case "mp4": return "video/mp4";
      case "woff": return "font/woff";
      case "woff2": return "font/woff2";
      case "ttf": return "font/ttf";
      case "otf": return "font/otf";
      case "cur": return "image/x-icon";
      default: return "";
    }
  }

  function mediaTypeFor(file, slot) {
    var table = slot === "image" ? IMAGE_TYPES : VIDEO_TYPES;
    var type = (file.type || "").toLowerCase();
    if (Object.prototype.hasOwnProperty.call(table, type)) return type;
    var ext = extOf(file.name);
    var guess = mimeFromExt(ext);
    if (guess && Object.prototype.hasOwnProperty.call(table, guess)) return guess;
    return null;
  }

  function isAnimatedStill(type) {
    return type === "image/gif" || type === "image/apng";
  }

  function openMediaDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      var req = indexedDB.open(MEDIA_DB, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(MEDIA_STORE)) db.createObjectStore(MEDIA_STORE);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error("open failed")); };
      req.onblocked = function () { reject(new Error("open blocked")); };
    });
    return dbPromise;
  }

  function mediaTx(mode, work) {
    return openMediaDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(MEDIA_STORE, mode);
        var req = work(tx.objectStore(MEDIA_STORE));
        tx.oncomplete = function () { resolve(req.result); };
        tx.onerror = function () { reject(tx.error || new Error("tx failed")); };
        tx.onabort = function () { reject(tx.error || new Error("tx aborted")); };
      });
    });
  }

  function readMedia(slot) {
    return mediaTx("readonly", function (store) { return store.get(slot); });
  }

  function writeMedia(slot, rec) {
    return mediaTx("readwrite", function (store) { return store.put(rec, slot); });
  }

  function deleteSlot(slot) {
    return mediaTx("readwrite", function (store) { return store.delete(slot); }).catch(function () { });
  }

  function migrateLegacyMedia() {
    if (typeof indexedDB === "undefined") return Promise.resolve();
    return new Promise(function (resolve) {
      var req;
      try {
        req = indexedDB.open(LEGACY_DB);
      } catch (e) {
        resolve();
        return;
      }
      var done = false;
      var finish = function () {
        if (done) return;
        done = true;
        resolve();
      };
      req.onupgradeneeded = function () {
        try { req.transaction.abort(); } catch (e) { }
        finish();
      };
      req.onerror = finish;
      req.onsuccess = function () {
        if (done) return;
        var db = req.result;
        if (!db.objectStoreNames.contains(MEDIA_STORE)) {
          db.close();
          finish();
          return;
        }
        var tx = db.transaction(MEDIA_STORE, "readonly");
        var store = tx.objectStore(MEDIA_STORE);
        var jobs = MEDIA_KEYS.map(function (slot) {
          return new Promise(function (res) {
            var get = store.get(slot);
            get.onsuccess = function () { res({ slot: slot, rec: get.result }); };
            get.onerror = function () { res({ slot: slot, rec: null }); };
          });
        });
        Promise.all(jobs).then(function (rows) {
          db.close();
          var chain = Promise.resolve();
          rows.forEach(function (row) {
            if (!row.rec || !row.rec.blob) return;
            chain = chain.then(function () {
              return readMedia(row.slot).then(function (existing) {
                if (!existing) return writeMedia(row.slot, row.rec);
              }).catch(function () { });
            });
          });
          chain.then(finish, finish);
        }).catch(function () {
          db.close();
          finish();
        });
      };
    });
  }

  function adoptMedia(slot, rec) {
    if (mediaUrls[slot]) URL.revokeObjectURL(mediaUrls[slot]);
    mediaUrls[slot] = URL.createObjectURL(rec.blob);
    mediaTypes[slot] = rec.type || rec.blob.type || "";
    mediaNames[slot] = rec.name || "Custom file";
  }

  function forgetMedia(slot) {
    if (mediaUrls[slot]) URL.revokeObjectURL(mediaUrls[slot]);
    mediaUrls[slot] = null;
    mediaTypes[slot] = null;
    mediaNames[slot] = "";
  }

  function loadMedia() {
    return Promise.all(MEDIA_KEYS.map(function (slot) {
      return readMedia(slot).then(function (rec) {
        if (rec && rec.blob) adoptMedia(slot, rec);
        else forgetMedia(slot);
      }).catch(function () { forgetMedia(slot); });
    }));
  }

  function reloadMedia() {
    return loadMedia().then(function () {
      refreshLayers();
      refreshAdv();
    });
  }

  function replaceMedia(slot, file) {
    var type = mediaTypeFor(file, slot);
    if (!type) {
      flash(slot, slot === "image" ? "PNG, JPG, WebP or SVG only" : "MP4, GIF or APNG only");
      return Promise.resolve(false);
    }
    var rec = {
      blob: file,
      name: file.name,
      type: type,
      size: file.size,
      at: Date.now()
    };
    return writeMedia(slot, rec).then(function () {
      adoptMedia(slot, rec);
      if (!state.media || typeof state.media !== "object") state.media = {};
      state.media[slot] = { name: rec.name, type: rec.type, size: rec.size };
      mediaGuard = JSON.stringify(state.media);
      persist();
      refreshLayers();
      refreshAdv();
      return true;
    }).catch(function () {
      flash(slot, "Could not save that file");
      return false;
    });
  }

  function assetMeta(rec) {
    return {
      name: String(rec.name || "").slice(0, 160),
      type: String(rec.type || ""),
      size: typeof rec.size === "number" ? rec.size : 0,
      at: typeof rec.at === "number" ? rec.at : 0
    };
  }

  function cleanMeta(raw) {
    if (!raw || typeof raw !== "object") return null;
    if (typeof raw.name !== "string" || typeof raw.type !== "string") return null;
    return {
      name: raw.name.slice(0, 160),
      type: raw.type,
      size: typeof raw.size === "number" ? raw.size : 0,
      at: typeof raw.at === "number" ? raw.at : 0
    };
  }

  function loadAssets() {
    return Promise.all(ASSET_KEYS.map(function (slot) {
      return readMedia(slot).then(function (rec) {
        if (rec && rec.blob) {
          if (assets[slot] && assets[slot].url) URL.revokeObjectURL(assets[slot].url);
          assets[slot] = {
            url: URL.createObjectURL(rec.blob),
            name: rec.name || "",
            type: rec.type || rec.blob.type || ""
          };
          if (!state.assets || typeof state.assets !== "object") state.assets = {};
          if (!state.assets[slot]) state.assets[slot] = assetMeta(rec);
        } else {
          dropAssetMemory(slot);
        }
      }).catch(function () { dropAssetMemory(slot); });
    }));
  }

  function dropAssetMemory(slot) {
    if (assets[slot] && assets[slot].url) URL.revokeObjectURL(assets[slot].url);
    assets[slot] = null;
    if (state.assets && state.assets[slot]) delete state.assets[slot];
    if (slot === "cat") state.cat.custom = false;
    if (slot === "font") {
      state.font.custom = false;
      state.font.name = "";
      releaseFontFace();
    }
    if (slot === "cursor") {
      state.cursor.custom = false;
      state.cursor.name = "";
    }
  }

  function assetTypeFor(slot, file) {
    var type = (file.type || "").toLowerCase();
    var ext = extOf(file.name);
    if (slot === "cat") {
      if (type === "image/png" || ext === "png") return "image/png";
      if (type === "image/webp" || ext === "webp") return "image/webp";
      return null;
    }
    if (slot === "font") {
      if (ext === "woff2" || type === "font/woff2") return "font/woff2";
      if (ext === "woff" || type === "font/woff") return "font/woff";
      if (ext === "ttf" || type === "font/ttf" || type === "font/opentype") return "font/ttf";
      if (ext === "otf") return "font/otf";
      return null;
    }
    if (slot === "cursor") {
      if (ext === "gif" || type === "image/gif") return "image/gif";
      if (ext === "png" || type === "image/png") return "image/png";
      if (ext === "webp" || type === "image/webp") return "image/webp";
      if (ext === "svg" || type === "image/svg+xml") return "image/svg+xml";
      if (ext === "cur") return "image/x-icon";
      return null;
    }
    return null;
  }

  function storeAsset(slot, file) {
    var type = assetTypeFor(slot, file);
    var target = slot === "cat" ? skinCustomName : slot === "font" ? fontName : cursorName;
    if (!type) {
      assetWarn(target, slot === "cat" ? "PNG or WebP sheet only" : slot === "font" ? "WOFF, WOFF2, TTF, OTF only" : "PNG, GIF, WebP, SVG, CUR only");
      return Promise.resolve(false);
    }
    var rec = {
      blob: file,
      name: file.name,
      type: type,
      size: file.size,
      at: Date.now()
    };
    return writeMedia(slot, rec).then(function () {
      if (assets[slot] && assets[slot].url) URL.revokeObjectURL(assets[slot].url);
      assets[slot] = {
        url: URL.createObjectURL(rec.blob),
        name: rec.name,
        type: type
      };
      if (!state.assets || typeof state.assets !== "object") state.assets = {};
      state.assets[slot] = assetMeta(rec);
      if (slot === "cat") {
        state.cat.custom = true;
      } else if (slot === "font") {
        state.font.custom = true;
        state.font.name = rec.name;
        registerFont();
      } else {
        state.cursor.custom = true;
        state.cursor.name = rec.name;
        applyCursor();
      }
      persist();
      paintAssetUi();
      applyCat();
      return true;
    }).catch(function () {
      assetWarn(target, "Could not save that file");
      return false;
    });
  }

  function clearAsset(slot) {
    dropAssetMemory(slot);
    if (slot === "font" && state.global) state.global.font = false;
    if (slot === "cursor" && state.global) state.global.cursor = false;
    applyFont();
    applyCursor();
    applyCat();
    paintAssetUi();
    syncGlobalUi();
    persist();
    return deleteSlot(slot);
  }

  function assetWarn(el, message) {
    if (!el) return;
    el.textContent = message;
    window.setTimeout(paintAssetUi, 2400);
  }

  function registerFont() {
    releaseFontFace();
    if (!assets.font || !assets.font.url) return;
    if (typeof FontFace !== "function" || !document.fonts) return;
    try {
      var face = new FontFace("Lovely Custom", "url(\"" + assets.font.url + "\")");
      fontFace = face;
      document.fonts.add(face);
      face.load().then(function () { applyFont(); }).catch(function () { });
    } catch (e) {
      fontFace = null;
    }
  }

  function releaseFontFace() {
    if (fontFace && document.fonts) {
      try { document.fonts.delete(fontFace); } catch (e) { }
    }
    fontFace = null;
  }

  function applyFont() {
    var custom = state.font.custom && assets.font && assets.font.url;
    root.style.setProperty("--ui-font", custom ? "\"Lovely Custom\", " + FONT_STACK : FONT_STACK);
  }

  function trackCursor(e) {
    if (!cursorEl) return;
    cursorEl.style.left = e.clientX + "px";
    cursorEl.style.top = e.clientY + "px";
  }

  function applyCursor() {
    var body = document.body;
    body.classList.remove("lt-cursor");
    body.classList.remove("lt-cursor-anim");
    root.style.removeProperty("--cursor");
    if (cursorEl) {
      cursorEl.remove();
      cursorEl = null;
    }
    var custom = state.cursor.custom && assets.cursor && assets.cursor.url;
    if (!custom) return;
    if (state.cursor.animated) {
      body.classList.add("lt-cursor-anim");
      var img = document.createElement("img");
      img.className = "cursor-layer";
      img.alt = "";
      img.src = assets.cursor.url;
      img.style.left = "-100px";
      img.style.top = "-100px";
      document.body.appendChild(img);
      cursorEl = img;
      if (!cursorTracking) {
        document.addEventListener("mousemove", trackCursor, { passive: true });
        cursorTracking = true;
      }
    } else {
      root.style.setProperty("--cursor", "url(\"" + assets.cursor.url + "\") 4 4, auto");
      body.classList.add("lt-cursor");
    }
  }

  function applyTheme() {
    root.setAttribute("data-theme", state.theme);
    var picks = themes.querySelectorAll("[data-theme-pick]");
    for (var i = 0; i < picks.length; i++) {
      picks[i].setAttribute("aria-checked", String(picks[i].dataset.themePick === state.theme));
    }
  }

  function applyDim() {
    var value = state.bg === "color" ? 0 : state.dim / 100;
    root.style.setProperty("--dim", String(value));
    dimInput.value = state.dim;
    dimVal.textContent = state.dim + "%";
  }

  function hexAlpha(hex, alpha) {
    var c = hexToRgb(hex);
    return "rgba(" + c.r + ", " + c.g + ", " + c.b + ", " + alpha + ")";
  }

  function hexLum(hex) {
    var c = hexToRgb(hex);
    function lin(v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  }

  function searchInk(s) {
    var l1 = hexLum(s.c1);
    var l2 = hexLum(s.c2);
    var flat = s.mode === "solid";
    var lum = flat ? l1 : (l1 + l2) / 2;
    return lum > 0.45 ? "#121216" : "#f7f7fa";
  }

  function swatchCss(target, mode, c1, c2, angle) {
    if (target === "bg") {
      return mode === "gradient"
        ? "linear-gradient(" + angle + "deg, " + c1 + ", " + c2 + ")"
        : c1;
    }
    if (mode === "solid") return c1;
    if (target === "search") {
      if (mode === "frozen") {
        return "linear-gradient(105deg, " + c1 + ", color-mix(in srgb, " + c2 + " 55%, " + c1 + ") 54%, " + c1 + ")";
      }
      if (mode === "liquid") {
        return "linear-gradient(100deg, " + c1 + ", " + c2 + " 24%, " + c1 + " 42%, " + c2 + " 78%, " + c1 + ")";
      }
      return "linear-gradient(" + angle + "deg, " + c1 + ", " + c2 + ")";
    }
    if (mode === "frozen") {
      return "linear-gradient(180deg, #ffffff, " + c1 + " 40%, " + c2 + ")";
    }
    if (mode === "liquid") {
      return "linear-gradient(90deg, " + c1 + ", " + c2 + " 28%, " + c1 + " 52%, " + c2 + " 78%, " + c1 + ")";
    }
    return "linear-gradient(" + angle + "deg, " + c1 + ", " + c2 + ")";
  }

  function applySearch() {
    var s = state.search;
    var alpha = s.alpha / 100;
    var ink = searchInk(s);
    if (center) center.hidden = !s.on;
    root.style.setProperty("--search-w", s.width + "px");
    form.dataset.mode = s.mode;
    form.style.setProperty("--s-c1", s.c1);
    form.style.setProperty("--s-c2", s.c2);
    form.style.setProperty("--s-angle", s.angle + "deg");
    form.style.setProperty("--s-blur", s.blur + "px");
    form.style.setProperty("--s-fill", hexAlpha(s.c1, alpha));
    form.style.setProperty("--s-fill2", hexAlpha(s.c2, alpha));
    form.style.setProperty("--s-txt", ink);
    form.style.setProperty("--s-dim", hexAlpha(ink, 0.62));
    form.style.setProperty("--s-brd", hexAlpha(ink, 0.16));
    form.style.setProperty("--s-hi", "rgba(255, 255, 255, 0.10)");
    form.style.setProperty("--s-frz-brd", hexAlpha(s.c2, 0.58));
    form.style.setProperty("--s-frz-hi", hexAlpha(s.c2, 0.5));
    form.style.setProperty("--s-frz-glow", hexAlpha(s.c1, 0.2));
    form.style.setProperty("--s-shadow", ink === "#121216" ? "none" : "0 1px 2px rgba(0, 0, 0, 0.45)");
    searchToggle.setAttribute("aria-checked", String(s.on));
    searchToggle.setAttribute("aria-label", s.on ? "Search bar on" : "Search bar off");
    searchSub.textContent = SEARCH_LABELS[s.mode] + ", " + s.width + "px";
    searchWidth.value = s.width;
    searchWidthVal.textContent = s.width + "px";
    searchBlur.value = s.blur;
    searchBlurVal.textContent = s.blur + "px";
    searchAlpha.value = s.alpha;
    searchAlphaVal.textContent = s.alpha + "%";
    searchChip.style.background = swatchCss("search", s.mode, s.c1, s.c2, s.angle);
    searchColorLabel.textContent = s.mode === "solid" ? "Custom colour" : "Custom colours";
    var modeBtns = searchModes.querySelectorAll("[data-search-mode]");
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].setAttribute("aria-checked", String(modeBtns[i].dataset.searchMode === s.mode));
    }
    if (!s.on) hideSuggests();
  }

  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  function numIn(value, lo, hi, fallback) {
    if (typeof value !== "number" || !isFinite(value)) return fallback;
    return clamp(Math.round(value), lo, hi);
  }

  function fracIn(value, fallback) {
    if (typeof value !== "number" || !isFinite(value)) return fallback;
    return clamp(value, 0, 1);
  }

  function boolOf(value, fallback) {
    return typeof value === "boolean" ? value : fallback;
  }

  function normalizeSiteOrigin(value) {
    var text = String(value || "").trim().toLowerCase();
    if (!text) return "";
    if (!/^[a-z][a-z0-9+.-]*:\/\//.test(text)) text = "https://" + text;
    try {
      var u = new URL(text);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      return u.origin;
    } catch (e) {
      return "";
    }
  }

  function siteHost(origin) {
    try { return new URL(origin).host; } catch (e) { return String(origin || ""); }
  }

  function moodOf(cat) {
    if (cat.mood === "sleepy" || cat.mood === "curious" || cat.mood === "playful") return cat.mood;
    if (cat.sleep !== false) return "sleepy";
    if (cat.curious !== false) return "curious";
    if (cat.playful !== false) return "playful";
    return "sleepy";
  }

  function isHex(v) { return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v); }

  function hexToRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgbToHex(r, g, b) {
    var out = "#";
    [r, g, b].forEach(function (v) {
      var s = clamp(Math.round(v), 0, 255).toString(16);
      out += s.length < 2 ? "0" + s : s;
    });
    return out;
  }

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d) {
      if (mx === r) h = ((g - b) / d) % 6;
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    return { h: h, s: mx ? d / mx : 0, v: mx };
  }

  function hsvToRgb(h, s, v) {
    var c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
    var r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
  }

  function normalizeState() {
    if (state.theme !== "light") state.theme = "dark";
    if (state.bg !== "color") state.bg = "media";
    state.motion = boolOf(state.motion, DEFAULTS.motion);
    state.dim = numIn(state.dim, 0, 60, DEFAULTS.dim);

    var rawSearch = state.search && typeof state.search === "object" ? state.search : {};
    if (typeof state.width === "number" && typeof rawSearch.width !== "number") rawSearch.width = state.width;
    if (typeof state.blur === "number" && typeof rawSearch.blur !== "number") rawSearch.blur = state.blur;
    if (typeof state.searchOn === "boolean" && typeof rawSearch.on !== "boolean") rawSearch.on = state.searchOn;
    delete state.width;
    delete state.blur;
    delete state.searchOn;
    if (rawSearch.mode === "solid-liquid") rawSearch.mode = "liquid";
    if (rawSearch.mode === "solid-frozen") rawSearch.mode = "frozen";
    state.search = {
      on: boolOf(rawSearch.on, true),
      width: numIn(rawSearch.width, 360, 900, 600),
      blur: numIn(rawSearch.blur, 0, 40, 22),
      alpha: numIn(rawSearch.alpha, 0, 100, 52),
      mode: SEARCH_MODES.indexOf(rawSearch.mode) >= 0 ? rawSearch.mode : "solid",
      c1: isHex(rawSearch.c1) ? rawSearch.c1.toLowerCase() : "#1a1a1f",
      c2: isHex(rawSearch.c2) ? rawSearch.c2.toLowerCase() : "#ff5f9e",
      angle: typeof rawSearch.angle === "number" ? clamp(Math.round(rawSearch.angle), 0, 360) : 135
    };

    var c = state.color;
    if (!c || typeof c !== "object") c = {};
    state.color = {
      type: c.type === "gradient" ? "gradient" : "solid",
      c1: isHex(c.c1) ? c.c1.toLowerCase() : "#ffffff",
      c2: isHex(c.c2) ? c.c2.toLowerCase() : "#ff5f9e",
      angle: typeof c.angle === "number" ? clamp(Math.round(c.angle), 0, 360) : 135
    };

    var media = state.media && typeof state.media === "object" ? state.media : {};
    var clean = {};
    MEDIA_KEYS.forEach(function (slot) {
      var m = media[slot];
      if (!m || typeof m !== "object") return;
      if (typeof m.name !== "string" || typeof m.type !== "string") return;
      clean[slot] = {
        name: m.name.slice(0, 160),
        type: m.type,
        size: typeof m.size === "number" ? m.size : 0
      };
    });
    state.media = clean;

    var clock = state.clock && typeof state.clock === "object" ? state.clock : {};
    state.clock = {
      on: boolOf(clock.on, true),
      size: numIn(clock.size, 20, 110, 44),
      mode: CLOCK_MODES.indexOf(clock.mode) >= 0 ? clock.mode : "solid",
      c1: isHex(clock.c1) ? clock.c1.toLowerCase() : "#ffffff",
      c2: isHex(clock.c2) ? clock.c2.toLowerCase() : "#ff5f9e",
      angle: typeof clock.angle === "number" ? clamp(Math.round(clock.angle), 0, 360) : 135,
      x: fracIn(clock.x, 0.5),
      y: fracIn(clock.y, 0.11),
      seconds: boolOf(clock.seconds, false),
      h24: boolOf(clock.h24, true)
    };

    var cat = state.cat && typeof state.cat === "object" ? state.cat : {};
    var zone = cat.zone && typeof cat.zone === "object" ? cat.zone : {};
    var zw = clamp(fracIn(zone.w, 0.2), 0.01, 1);
    var zh = clamp(fracIn(zone.h, 0.2), 0.01, 1);
    state.cat = {
      on: boolOf(cat.on, true),
      paused: boolOf(cat.paused, false),
      skin: SKIN_IDS.indexOf(cat.skin) >= 0 ? cat.skin : "classic",
      custom: boolOf(cat.custom, false),
      size: numIn(cat.size, 20, 72, 32),
      opacity: numIn(cat.opacity, 20, 100, 100),
      tint: numIn(cat.tint, 0, 360, 0),
      follow: boolOf(cat.follow, true),
      mood: moodOf(cat),
      napTyping: boolOf(cat.napTyping, false),
      toss: boolOf(cat.toss, true),
      pet: boolOf(cat.pet, true),
      baby: boolOf(cat.baby, false),
      treat: boolOf(cat.treat, true),
      bubbles: boolOf(cat.bubbles, true),
      speed: numIn(cat.speed, 2, 24, 8),
      area: numIn(cat.area, 50, 10000, 240),
      spot: cat.spot === "custom" || cat.spot === "corner" ? "custom" : "search",
      zone: {
        x: clamp(fracIn(zone.x, 0.12), 0, 1 - zw),
        y: clamp(fracIn(zone.y, 0.62), 0, 1 - zh),
        w: zw,
        h: zh
      }
    };

    var font = state.font && typeof state.font === "object" ? state.font : {};
    state.font = {
      custom: boolOf(font.custom, false),
      name: typeof font.name === "string" ? font.name.slice(0, 120) : ""
    };

    var cursor = state.cursor && typeof state.cursor === "object" ? state.cursor : {};
    state.cursor = {
      custom: boolOf(cursor.custom, false),
      name: typeof cursor.name === "string" ? cursor.name.slice(0, 120) : "",
      animated: boolOf(cursor.animated, true)
    };

    state.keybind = typeof state.keybind === "string" && state.keybind ? state.keybind.slice(0, 40) : DEFAULTS.keybind;
    state.tutorialSeen = boolOf(state.tutorialSeen, false);

    if (state.auth !== null && (typeof state.auth !== "object" || !state.auth)) state.auth = null;

    var assetsIn = state.assets && typeof state.assets === "object" ? state.assets : {};
    var cleanAssets = {};
    ASSET_KEYS.forEach(function (slot) {
      var meta = cleanMeta(assetsIn[slot]);
      if (meta) cleanAssets[slot] = meta;
    });
    state.assets = cleanAssets;

    var globalIn = state.global && typeof state.global === "object" ? state.global : {};
    var siteRows = Array.isArray(globalIn.sites) ? globalIn.sites : [];
    var cleanSites = [];
    var seenSites = Object.create(null);
    for (var gi = 0; gi < siteRows.length && cleanSites.length < 500; gi++) {
      var row = siteRows[gi];
      if (!row || typeof row !== "object") continue;
      var origin = normalizeSiteOrigin(row.origin);
      if (!origin || seenSites[origin]) continue;
      seenSites[origin] = true;
      cleanSites.push({ origin: origin, mode: row.mode === "block" ? "block" : "allow" });
    }
    state.global = {
      font: boolOf(globalIn.font, false),
      cursor: boolOf(globalIn.cursor, false),
      oneko: boolOf(globalIn.oneko, false),
      sites: cleanSites
    };
  }

  function sceneCss(c) {
    if (c.type === "gradient") {
      return "linear-gradient(" + c.angle + "deg, " + c.c1 + " 0%, " + c.c2 + " 100%)";
    }
    return c.c1;
  }

  function syncBackgroundUi() {
    var c = state.color;
    var onColor = state.bg === "color";
    var isWhite = onColor && c.type === "solid" && c.c1 === "#ffffff";
    var isBlack = onColor && c.type === "solid" && c.c1 === "#000000";
    var cards = bgcards.querySelectorAll("[data-bg]");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var on = onColor && c.type === "solid" &&
        c.c1 === (card.dataset.bg === "white" ? "#ffffff" : "#000000");
      card.setAttribute("aria-pressed", String(on));
    }
    customBtn.classList.toggle("active", onColor && !isWhite && !isBlack);
    customChip.style.background = sceneCss(c);
    customLabel.textContent = c.type === "gradient" ? "Custom gradient" : "Custom color";

    useMediaBtn.hidden = !onColor;
    dimRow.classList.toggle("disabled", onColor);
    dimRow.inert = onColor;
  }

  function applyScene() {
    if (state.bg === "color") {
      root.style.setProperty("--scene", sceneCss(state.color));
      dropVideo();
      dropStill();
    } else {
      root.style.removeProperty("--scene");
      if (state.motion) showVideo();
      else showStill();
    }
    applyDim();
    syncBackgroundUi();
  }

  function refreshLayers() {
    dropVideo();
    dropStill();
    applyScene();
  }

  var draft = null;
  var activeStop = 0;
  var pHue = 0;
  var pSat = 1;
  var pVal = 1;
  var svDrag = false;

  function activeHex() { return activeStop === 0 ? draft.c1 : draft.c2; }

  function readStopIntoHsv() {
    var rgb = hexToRgb(activeHex());
    var hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    if (hsv.s > 0) pHue = hsv.h;
    pSat = hsv.s;
    pVal = hsv.v;
  }

  function writeActive(hex) {
    if (activeStop === 0) draft.c1 = hex.toLowerCase();
    else draft.c2 = hex.toLowerCase();
  }

  function pushHsv() {
    var rgb = hsvToRgb(pHue, pSat, pVal);
    writeActive(rgbToHex(rgb.r, rgb.g, rgb.b));
    renderPicker();
  }

  function renderPicker() {
    var hex = activeHex();
    sv.style.backgroundColor = "hsl(" + pHue + ", 100%, 50%)";
    svDot.style.left = 3 + pSat * 94 + "%";
    svDot.style.top = 3 + (1 - pVal) * 94 + "%";
    svDot.style.background = hex;
    hexChip.style.background = hex;
    if (document.activeElement !== hexInput) hexInput.value = hex.toUpperCase();
    hue.value = pHue;
    var previewMode = pickerTarget === "bg"
      ? draft.type
      : pickerTarget === "search" ? state.search.mode : state.clock.mode;
    pickerCard.dataset.mode = pickerTarget === "bg" ? draft.type : previewMode;
    pickerCard.dataset.stops = pickerTarget === "bg" || previewMode !== "solid" ? "2" : "1";
    stopA.style.background = draft.c1;
    stopB.style.background = draft.c2;
    gpreview.style.background = swatchCss(pickerTarget, previewMode, draft.c1, draft.c2, draft.angle);
    angleVal.textContent = draft.angle + "\u00b0";
    var chips = presets.querySelectorAll(".preset");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed", String(chips[i].dataset.color === hex));
    }
  }

  function openPicker(target) {
    pickerTarget = target === "clock" ? "clock" : target === "search" ? "search" : "bg";
    var source = pickerTarget === "search" ? state.search : pickerTarget === "clock" ? state.clock : state.color;
    draft = {
      type: pickerTarget === "bg" ? state.color.type : "gradient",
      c1: source.c1,
      c2: source.c2,
      angle: source.angle
    };
    activeStop = 0;
    pickerTitle.textContent = pickerTarget === "search"
      ? "Search bar colour"
      : pickerTarget === "clock" ? "Clock colour" : "Background";
    pickerCard.dataset.target = pickerTarget;
    tabs.style.display = pickerTarget === "bg" ? "" : "none";
    pickerCard.dataset.mode = draft.type;
    var tabBtns = tabs.querySelectorAll("[data-tab]");
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].setAttribute("aria-selected", String(tabBtns[i].dataset.tab === draft.type));
    }
    var stopBtns = stops.querySelectorAll("[data-stop]");
    for (var j = 0; j < stopBtns.length; j++) {
      stopBtns[j].setAttribute("aria-pressed", String(Number(stopBtns[j].dataset.stop) === 0));
    }
    angle.value = draft.angle;
    readStopIntoHsv();
    renderPicker();
    picker.inert = false;
    panel.inert = true;
    picker.classList.add("open");
    picker.setAttribute("aria-hidden", "false");
    pickerClose.focus();
  }

  function closePicker() {
    if (!picker.classList.contains("open")) return;
    picker.classList.remove("open");
    picker.setAttribute("aria-hidden", "true");
    picker.inert = true;
    panel.inert = !panelOpen;
    tabs.style.display = "";
    pickerTarget = "bg";
    if (panelOpen) customBtn.focus();
  }

  function pickBackground(card) {
    var hex = card.dataset.bg === "white" ? "#ffffff" : "#000000";
    state.bg = "color";
    state.color = {
      type: "solid",
      c1: hex,
      c2: state.color.c2,
      angle: state.color.angle
    };
    applyScene();
    save();
  }

  function motionIsStill() {
    return Boolean(mediaUrls.video) && isAnimatedStill(mediaTypes.video);
  }

  function ensureStill() {
    if (stillEl) return stillEl;
    var img = new Image();
    img.className = "layer";
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    img.src = mediaUrls.image || FALLBACK.image;
    stage.appendChild(img);
    stillEl = img;
    return img;
  }

  function ensureVideo() {
    if (videoEl) return videoEl;
    if (motionIsStill()) {
      var img = new Image();
      img.className = "layer";
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      img.src = mediaUrls.video;
      stage.appendChild(img);
      videoEl = img;
      return img;
    }
    var v = document.createElement("video");
    v.className = "layer";
    v.muted = true;
    v.loop = true;
    v.autoplay = true;
    v.playsInline = true;
    v.preload = "auto";
    v.disablePictureInPicture = true;
    v.draggable = false;
    v.src = mediaUrls.video || FALLBACK.video;
    stage.appendChild(v);
    videoEl = v;
    var p = v.play();
    if (p && p.catch) p.catch(function () { });
    return v;
  }

  function dropVideo() {
    if (!videoEl) return;
    var v = videoEl;
    var decoded = v.tagName === "VIDEO";
    videoEl = null;
    v.classList.remove("on");
    if (decoded) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
    setTimeout(function () {
      if (!decoded) v.removeAttribute("src");
      v.remove();
    }, FADE_MS);
  }

  function dropStill() {
    if (!stillEl) return;
    var img = stillEl;
    stillEl = null;
    img.classList.remove("on");
    setTimeout(function () {
      img.removeAttribute("src");
      img.remove();
    }, FADE_MS);
  }

  function showVideo() {
    var v = ensureVideo();
    var reveal = function () {
      if (!state.motion) return;
      v.classList.add("on");
      setTimeout(dropStill, FADE_MS);
    };
    if (v.tagName === "VIDEO") {
      if (v.readyState >= 3) reveal();
      else v.addEventListener("canplay", reveal, { once: true });
    } else if (v.complete && v.naturalWidth) {
      reveal();
    } else {
      v.addEventListener("load", reveal, { once: true });
    }
  }

  function showStill() {
    var img = ensureStill();
    var reveal = function () {
      if (state.motion) return;
      img.classList.add("on");
      setTimeout(dropVideo, FADE_MS);
    };
    if (img.complete && img.naturalWidth) reveal();
    else img.addEventListener("load", reveal, { once: true });
  }

  function setMotion(on) {
    state.motion = Boolean(on);
    motionBtn.setAttribute("aria-checked", String(state.motion));
    if (state.bg === "media") applyScene();
  }

  var HINTS = {
    image: { el: imageHint, text: imageHint.textContent, timer: 0 },
    video: { el: videoHint, text: videoHint.textContent, timer: 0 }
  };
  var pendingSlot = null;

  function flash(slot, message) {
    var hint = HINTS[slot];
    if (!hint) return;
    hint.el.textContent = message;
    hint.el.classList.add("warn");
    clearTimeout(hint.timer);
    hint.timer = setTimeout(function () {
      hint.el.textContent = hint.text;
      hint.el.classList.remove("warn");
    }, 2600);
  }

  function renderThumb(host, slot) {
    var src = mediaUrls[slot] || FALLBACK[slot];
    var type = mediaUrls[slot] ? mediaTypes[slot] : (slot === "image" ? "image/webp" : "video/mp4");
    var wantVideo = slot === "video" && !isAnimatedStill(type);
    var el = host.firstElementChild;

    if (el) {
      var sameKind = wantVideo ? el.tagName === "VIDEO" : el.tagName === "IMG";
      if (sameKind) {
        if (el.getAttribute("src") !== src) el.src = src;
        if (wantVideo && el.paused) {
          var again = el.play();
          if (again && again.catch) again.catch(function () { });
        }
        return;
      }
      host.removeChild(el);
    }

    var node;
    if (wantVideo) {
      node = document.createElement("video");
      node.muted = true;
      node.loop = true;
      node.autoplay = true;
      node.playsInline = true;
      node.preload = "metadata";
      node.src = src;
      var p = node.play();
      if (p && p.catch) p.catch(function () { });
    } else {
      node = document.createElement("img");
      node.alt = "";
      node.decoding = "async";
      node.src = src;
    }
    host.appendChild(node);
  }

  function setThumbBg(el, asset, size) {
    if (!el) return;
    if (asset && asset.url) {
      el.style.backgroundImage = "url(\"" + asset.url + "\")";
      el.style.backgroundSize = size;
      el.style.backgroundRepeat = "no-repeat";
      el.style.backgroundPosition = "center";
      el.classList.add("filled");
    } else {
      el.style.backgroundImage = "";
      el.classList.remove("filled");
    }
  }

  function paintAssetUi() {
    var hasCat = Boolean(assets.cat);
    var catLabel = state.cat.custom && hasCat ? (assets.cat.name || "Custom coat") : "Custom coat";
    if (skinCustomName) skinCustomName.textContent = catLabel;
    if (skinCustomName) skinCustomName.title = catLabel;
    setThumbBg(skinCustomThumb, assets.cat, "64px 32px");

    var hasFont = Boolean(assets.font);
    var fontLive = Boolean(state.font.custom && hasFont);
    if (fontName) fontName.textContent = fontLive ? (state.font.name || assets.font.name || "Custom font") : "System font";
    if (fontName) fontName.title = fontName.textContent;
    if (fontThumb) {
      fontThumb.style.fontFamily = fontLive ? "\"Lovely Custom\", " + FONT_STACK : "";
      fontThumb.classList.toggle("live", fontLive);
    }

    var hasCursor = Boolean(assets.cursor);
    if (cursorName) cursorName.textContent = state.cursor.custom && hasCursor ? (state.cursor.name || assets.cursor.name || "Custom cursor") : "System cursor";
    if (cursorName) cursorName.title = cursorName.textContent;
    setThumbBg(cursorThumb, state.cursor.custom && hasCursor ? assets.cursor : null, "contain");
  }

  function refreshAdv() {
    imageName.textContent = mediaUrls.image ? mediaNames.image : "Default image";
    videoName.textContent = mediaUrls.video ? mediaNames.video : "Default video";
    imageName.title = imageName.textContent;
    videoName.title = videoName.textContent;
    paintAssetUi();
    if (advBody.hidden) return;
    renderThumb(imageThumb, "image");
    renderThumb(videoThumb, "video");
  }

  function clearThumbs() {
    [imageThumb, videoThumb].forEach(function (host) {
      while (host.firstChild) {
        var node = host.firstChild;
        if (node.tagName === "VIDEO") {
          node.pause();
          node.removeAttribute("src");
          node.load();
        } else if (node.removeAttribute) {
          node.removeAttribute("src");
        }
        host.removeChild(node);
      }
    });
  }

  function setAdv(open) {
    advToggle.setAttribute("aria-expanded", String(open));
    advBody.hidden = !open;
    if (open) refreshAdv();
    else clearThumbs();
  }

  function pickFile(slot) {
    pendingSlot = slot;
    fileInput.accept = slot === "image"
      ? "image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg"
      : "video/mp4,image/gif,image/apng,.mp4,.gif,.apng";
    fileInput.value = "";
    fileInput.click();
  }

  function onFileChosen() {
    var file = fileInput.files && fileInput.files[0];
    var slot = pendingSlot;
    pendingSlot = null;
    if (!file || !slot) return;
    replaceMedia(slot, file);
  }

  function openPanel() {
    panelOpen = true;
    panel.inert = false;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    handle.setAttribute("aria-expanded", "true");
    handle.classList.add("show");
  }

  function closePanel(keepView) {
    panelOpen = false;
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true;
    handle.setAttribute("aria-expanded", "false");
    if (!inZone) handle.classList.remove("show");
    if (!keepView && panelPreview) {
      panelPreview = false;
      document.documentElement.removeAttribute("data-lt-panel");
      panel.scrollTop = 0;
    }
  }

  function togglePanel() {
    if (panelOpen) closePanel();
    else openPanel();
  }

  function hideSub() {
    if (!openSubId) return;
    var el = document.getElementById(openSubId);
    if (el) {
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
      el.inert = true;
    }
    if (openSubId === "catSkinPanel") document.body.classList.remove("cat-edit");
    if (openSubId === "catOptPanel") {
      document.body.classList.remove("nap-edit");
      napEdit = false;
    }
    openSubId = null;
  }

  function openSub(id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (openSubId === id) return;
    hideSub();
    if (panelOpen) closePanel(true);
    if (picker.classList.contains("open")) closePicker();
    openSubId = id;
    el.inert = false;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    if (id === "catSkinPanel") {
      document.body.classList.add("cat-edit");
      buildSkins();
    }
    if (id === "searchPanel") applySearch();
    if (id === "clockPanel") syncClockUi();
    if (id === "catOptPanel") syncCatUi();
  }

  function closeSub() {
    if (!openSubId) return;
    hideSub();
    openPanel();
  }

  function toggleSettings() {
    if (openSubId) {
      hideSub();
      openPanel();
      return;
    }
    togglePanel();
  }

  function dismissPanel() {
    if (panelEmbed) {
      if (!panelToken) return;
      try {
        window.parent.postMessage({ type: "lt-panel-close", token: panelToken }, "*");
      } catch (e) { }
      return;
    }
    if (panelOpen) closePanel();
  }

  function openGlobalPanel() {
    if (openSubId) hideSub();
    if (!panelMode) {
      panelPreview = true;
      document.documentElement.setAttribute("data-lt-panel", "standalone");
    }
    panel.scrollTop = 0;
    refreshPermission();
    openPanel();
  }

  function requestAllSites() {
    var api = extApi();
    if (!api || !api.permissions || !api.permissions.request) return Promise.resolve(false);
    try {
      if (extApiUsesPromises()) {
        return api.permissions.request({ origins: ["<all_urls>"] }).then(function (granted) {
          return Boolean(granted);
        }, function () {
          return false;
        });
      }
      return new Promise(function (resolve) {
        api.permissions.request({ origins: ["<all_urls>"] }, function (granted) {
          resolve(!api.runtime.lastError && Boolean(granted));
        });
      });
    } catch (e) {
      return Promise.resolve(false);
    }
  }

  function refreshPermission() {
    var api = extApi();
    if (!api || !api.permissions || !api.permissions.contains) {
      globalPermission = false;
      syncGlobalUi();
      return;
    }
    if (extApiUsesPromises()) {
      api.permissions.contains({ origins: ["<all_urls>"] }).then(function (granted) {
        globalPermission = Boolean(granted);
        syncGlobalUi();
      }, function () {
        globalPermission = false;
        syncGlobalUi();
      });
      return;
    }
    try {
      api.permissions.contains({ origins: ["<all_urls>"] }, function (granted) {
        if (api.runtime.lastError) granted = false;
        globalPermission = Boolean(granted);
        syncGlobalUi();
      });
    } catch (e) {
      globalPermission = false;
      syncGlobalUi();
    }
  }

  function syncBackground() {
    var api = extApi();
    if (!api || !api.runtime || !api.runtime.sendMessage) return;
    try {
      if (extApiUsesPromises()) {
        api.runtime.sendMessage({ type: "lt-sync" }).catch(function () { });
        return;
      }
      api.runtime.sendMessage({ type: "lt-sync" }, function () {
        if (api.runtime.lastError) { /* background asleep */ }
      });
    } catch (e) { }
  }

  function globalHasAny() {
    return Boolean(state.global.font || state.global.cursor || state.global.oneko);
  }

  function siteModeFor(origin) {
    for (var i = 0; i < state.global.sites.length; i++) {
      if (state.global.sites[i].origin === origin) return state.global.sites[i].mode;
    }
    return "";
  }

  function updateSiteNow() {
    if (!siteNow) return;
    if (!panelSite) {
      siteNow.hidden = true;
      return;
    }
    siteNow.hidden = false;
    if (siteNowName) siteNowName.textContent = siteHost(panelSite);
    var mode = siteModeFor(panelSite);
    var buttons = siteNow.querySelectorAll("[data-site-now]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].dataset.siteNow === mode;
      buttons[i].setAttribute("aria-checked", String(on));
      buttons[i].classList.toggle("active", on);
    }
  }

  function syncGlobalUi() {
    var hasFont = Boolean(assets.font);
    var hasCursor = Boolean(assets.cursor);

    if (globalFont) {
      globalFont.setAttribute("aria-checked", String(state.global.font));
      globalFont.disabled = globalBusy || !hasFont;
      globalFont.setAttribute("aria-disabled", String(globalBusy || !hasFont));
    }
    if (globalCursor) {
      globalCursor.setAttribute("aria-checked", String(state.global.cursor));
      globalCursor.disabled = globalBusy || !hasCursor;
      globalCursor.setAttribute("aria-disabled", String(globalBusy || !hasCursor));
    }
    if (globalOneko) {
      globalOneko.setAttribute("aria-checked", String(state.global.oneko));
      globalOneko.disabled = globalBusy;
      globalOneko.setAttribute("aria-disabled", String(globalBusy));
    }

    if (globalFontHint) {
      globalFontHint.textContent = hasFont
        ? (state.global.font ? "On for every site" : "Uses your font file")
        : "Add a font file first";
    }
    if (globalCursorHint) {
      globalCursorHint.textContent = hasCursor
        ? (state.global.cursor ? "On for every site" : "Uses your cursor file")
        : "Add a cursor file first";
    }
    if (fontHint) {
      fontHint.textContent = "WOFF, WOFF2, TTF, OTF" + (state.global.font ? " \u00b7 used everywhere" : "");
    }
    if (cursorHint) {
      cursorHint.textContent = "PNG, GIF, WebP, CUR" + (state.global.cursor ? " \u00b7 used everywhere" : "");
    }

    var rules = state.global.sites.length;
    var allowRules = state.global.sites.some(function (site) { return site.mode === "allow"; });
    if (sitesSub) {
      sitesSub.textContent = rules
        ? rules + (rules === 1 ? " site rule" : " site rules")
        : "No site rules";
    }

    var needAccess = globalHasAny() || allowRules;
    if (globalHint) {
      if (globalBusy) {
        globalHint.textContent = "Waiting for the browser\u2026";
      } else if (globalPermission === null) {
        globalHint.textContent = "Checking site access\u2026";
      } else if (!globalPermission) {
        globalHint.textContent = needAccess
          ? "Access to all sites is off, so nothing runs yet."
          : "The browser asks for access the first time you turn one on.";
      } else {
        globalHint.textContent = "Effects follow these switches and the site rules below.";
      }
    }
    if (globalGrant) globalGrant.hidden = !(needAccess && globalPermission === false && !globalBusy);

    updateSiteNow();
  }

  function setGlobalEffect(key) {
    if (globalBusy) return;
    var next = !state.global[key];
    if (!next) {
      state.global[key] = false;
      syncGlobalUi();
      save();
      syncBackground();
      return;
    }
    if (key === "font" && !assets.font) {
      if (globalHint) globalHint.textContent = "Add a font file in Advance settings first.";
      return;
    }
    if (key === "cursor" && !assets.cursor) {
      if (globalHint) globalHint.textContent = "Add a cursor file in Advance settings first.";
      return;
    }
    globalBusy = true;
    syncGlobalUi();
    requestAllSites().then(function (granted) {
      globalBusy = false;
      globalPermission = granted;
      if (!granted) {
        syncGlobalUi();
        if (globalHint) globalHint.textContent = "The browser did not grant access, so nothing was turned on.";
        return;
      }
      state.global[key] = true;
      syncGlobalUi();
      save();
      syncBackground();
    });
  }

  function addSiteRule(value, mode, quiet) {
    var origin = normalizeSiteOrigin(value);
    if (!origin) {
      if (!quiet && siteNote) {
        siteNote.textContent = "Enter a website such as example.com.";
        siteNote.classList.add("warn");
      }
      return false;
    }
    var row = null;
    for (var i = 0; i < state.global.sites.length; i++) {
      if (state.global.sites[i].origin === origin) {
        row = state.global.sites[i];
        break;
      }
    }
    if (row) {
      row.mode = mode === "block" ? "block" : "allow";
    } else {
      if (state.global.sites.length >= 500) {
        if (!quiet && siteNote) {
          siteNote.textContent = "The site list is full.";
          siteNote.classList.add("warn");
        }
        return false;
      }
      state.global.sites.push({
        origin: origin,
        mode: mode === "block" ? "block" : "allow"
      });
    }
    if (!quiet && siteNote) {
      siteNote.textContent = "Saved " + siteHost(origin) + ".";
      siteNote.classList.remove("warn");
    }
    renderSites();
    syncGlobalUi();
    save();
    syncBackground();
    return true;
  }

  function removeSiteRule(origin) {
    var next = state.global.sites.filter(function (site) { return site.origin !== origin; });
    if (next.length === state.global.sites.length) return;
    state.global.sites = next;
    renderSites();
    syncGlobalUi();
    save();
    syncBackground();
  }

  function renderSites() {
    if (!sitesList) return;
    while (sitesList.firstChild) sitesList.removeChild(sitesList.firstChild);
    var rows = state.global.sites.slice().sort(function (a, b) {
      return siteHost(a.origin).localeCompare(siteHost(b.origin));
    });

    if (sitesEmpty) sitesEmpty.hidden = rows.length > 0;
    if (sitesReset) sitesReset.hidden = rows.length === 0;

    rows.forEach(function (site) {
      var row = document.createElement("div");
      row.className = "site-row";
      if (site.origin === panelSite) row.classList.add("current");

      var name = document.createElement("span");
      name.className = "site-name";
      name.textContent = siteHost(site.origin);
      name.title = site.origin;
      if (site.origin === panelSite) {
        var tag = document.createElement("small");
        tag.textContent = "This site";
        name.appendChild(tag);
      }
      row.appendChild(name);

      var modes = document.createElement("div");
      modes.className = "site-modes";
      modes.setAttribute("role", "radiogroup");
      modes.setAttribute("aria-label", "Effects on " + siteHost(site.origin));
      ["allow", "block"].forEach(function (mode) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "site-mode";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", String(site.mode === mode));
        btn.setAttribute("data-site-mode", mode);
        btn.setAttribute("data-site-origin", site.origin);
        btn.textContent = mode === "allow" ? "Allow" : "Block";
        modes.appendChild(btn);
      });
      row.appendChild(modes);

      var del = document.createElement("button");
      del.type = "button";
      del.className = "site-del";
      del.setAttribute("data-site-del", site.origin);
      del.setAttribute("aria-label", "Remove rule for " + siteHost(site.origin));
      del.innerHTML = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></svg>";
      row.appendChild(del);

      sitesList.appendChild(row);
    });
  }

  themes.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-pick]");
    if (!btn) return;
    state.theme = btn.dataset.themePick;
    applyTheme();
    save();
  });

  motionBtn.addEventListener("click", function () {
    state.bg = "media";
    setMotion(!state.motion);
    save();
  });

  bgcards.addEventListener("click", function (e) {
    var card = e.target.closest("[data-bg]");
    if (!card) return;
    pickBackground(card);
  });

  useMediaBtn.addEventListener("click", function () {
    state.bg = "media";
    applyScene();
    save();
  });

  customBtn.addEventListener("click", function () { openPicker("bg"); });
  pickerClose.addEventListener("click", closePicker);
  cancelBtn.addEventListener("click", closePicker);

  applyBtn.addEventListener("click", function () {
    if (pickerTarget === "clock") {
      state.clock.c1 = draft.c1;
      state.clock.c2 = draft.c2;
      state.clock.angle = draft.angle;
      applyClock();
    } else if (pickerTarget === "search") {
      state.search.c1 = draft.c1;
      state.search.c2 = draft.c2;
      state.search.angle = draft.angle;
      applySearch();
    } else {
      state.bg = "color";
      state.color = {
        type: draft.type,
        c1: draft.c1,
        c2: draft.c2,
        angle: draft.angle
      };
      applyScene();
    }
    save();
    closePicker();
  });

  picker.addEventListener("pointerdown", function (e) {
    if (e.target === picker) closePicker();
  });

  tabs.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-tab]");
    if (!btn) return;
    draft.type = btn.dataset.tab;
    pickerCard.dataset.mode = draft.type;
    var all = tabs.querySelectorAll("[data-tab]");
    for (var i = 0; i < all.length; i++) {
      all[i].setAttribute("aria-selected", String(all[i] === btn));
    }
    renderPicker();
  });

  stops.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-stop]");
    if (!btn) return;
    activeStop = Number(btn.dataset.stop);
    var all = stops.querySelectorAll("[data-stop]");
    for (var i = 0; i < all.length; i++) {
      all[i].setAttribute("aria-pressed", String(all[i] === btn));
    }
    readStopIntoHsv();
    renderPicker();
  });

  hue.addEventListener("input", function () {
    pHue = Number(hue.value);
    pushHsv();
  });

  angle.addEventListener("input", function () {
    draft.angle = Number(angle.value);
    renderPicker();
  });

  hexInput.addEventListener("input", function () {
    var v = hexInput.value.trim();
    if (!/^#?[0-9a-f]{6}$/i.test(v)) return;
    if (v.charAt(0) !== "#") v = "#" + v;
    writeActive(v);
    readStopIntoHsv();
    renderPicker();
  });

  hexInput.addEventListener("blur", function () {
    hexInput.value = activeHex().toUpperCase();
  });

  function svSet(e) {
    var r = sv.getBoundingClientRect();
    pSat = clamp((e.clientX - r.left) / r.width, 0, 1);
    pVal = 1 - clamp((e.clientY - r.top) / r.height, 0, 1);
    pushHsv();
  }

  sv.addEventListener("pointerdown", function (e) {
    svDrag = true;
    if (sv.setPointerCapture) sv.setPointerCapture(e.pointerId);
    svSet(e);
    e.preventDefault();
  });

  sv.addEventListener("pointermove", function (e) {
    if (svDrag) svSet(e);
  });

  sv.addEventListener("pointerup", function () { svDrag = false; });
  sv.addEventListener("pointercancel", function () { svDrag = false; });

  sv.addEventListener("keydown", function (e) {
    var step = 0.02;
    if (e.key === "ArrowLeft") pSat = clamp(pSat - step, 0, 1);
    else if (e.key === "ArrowRight") pSat = clamp(pSat + step, 0, 1);
    else if (e.key === "ArrowUp") pVal = clamp(pVal + step, 0, 1);
    else if (e.key === "ArrowDown") pVal = clamp(pVal - step, 0, 1);
    else return;
    e.preventDefault();
    pushHsv();
  });

  var PRESETS = ["#ffffff", "#000000", "#ff5f9e", "#7c5cff", "#4cc2ff", "#ffd166", "#34d399", "#ff6b6b"];
  PRESETS.forEach(function (hex) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "preset";
    b.dataset.color = hex;
    b.style.background = hex;
    b.setAttribute("aria-label", hex);
    presets.appendChild(b);
  });

  presets.addEventListener("click", function (e) {
    var b = e.target.closest(".preset");
    if (!b) return;
    writeActive(b.dataset.color);
    readStopIntoHsv();
    renderPicker();
  });

  if (window.EyeDropper) {
    eyedrop.hidden = false;
    eyedrop.addEventListener("click", function () {
      new window.EyeDropper().open().then(function (res) {
        writeActive(res.sRGBHex);
        readStopIntoHsv();
        renderPicker();
      }).catch(function () { });
    });
  }

  searchToggle.addEventListener("click", function () {
    state.search.on = !state.search.on;
    applySearch();
    save();
  });

  searchSettings.addEventListener("click", function () { openSub("searchPanel"); });

  searchWidth.addEventListener("input", function () {
    state.search.width = Number(searchWidth.value);
    applySearch();
    persist();
  });

  searchBlur.addEventListener("input", function () {
    state.search.blur = Number(searchBlur.value);
    applySearch();
    persist();
  });

  searchAlpha.addEventListener("input", function () {
    state.search.alpha = Number(searchAlpha.value);
    applySearch();
    persist();
  });

  searchModes.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-search-mode]");
    if (!btn) return;
    state.search.mode = SEARCH_MODES.indexOf(btn.dataset.searchMode) >= 0 ? btn.dataset.searchMode : "solid";
    applySearch();
    save();
  });

  searchColor.addEventListener("click", function () { openPicker("search"); });

  searchReset.addEventListener("click", function () { askReset("search"); });

  dimInput.addEventListener("input", function () {
    state.dim = Number(dimInput.value);
    applyDim();
    persist();
  });

  advToggle.addEventListener("click", function () {
    setAdv(advBody.hidden);
  });

  globalFont.addEventListener("click", function () { setGlobalEffect("font"); });
  globalCursor.addEventListener("click", function () { setGlobalEffect("cursor"); });
  globalOneko.addEventListener("click", function () { setGlobalEffect("oneko"); });

  globalGrant.addEventListener("click", function () {
    if (globalBusy) return;
    globalBusy = true;
    syncGlobalUi();
    requestAllSites().then(function (granted) {
      globalBusy = false;
      globalPermission = granted;
      syncGlobalUi();
      if (granted) syncBackground();
    });
  });

  function openSitesPanel() {
    if (siteNote) {
      siteNote.textContent = "Rules are stored by site origin.";
      siteNote.classList.remove("warn");
    }
    if (siteInput) siteInput.value = panelSite ? siteHost(panelSite) : "";
    renderSites();
    openSub("sitesPanel");
  }

  sitesBtn.addEventListener("click", openSitesPanel);

  siteNow.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-site-now]");
    if (!btn || !panelSite) return;
    addSiteRule(panelSite, btn.dataset.siteNow === "block" ? "block" : "allow", false);
  });

  siteForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = siteInput ? siteInput.value : "";
    if (addSiteRule(value, "allow", false) && siteInput) {
      siteInput.value = "";
      siteInput.focus();
    }
  });

  sitesList.addEventListener("click", function (e) {
    var modeBtn = e.target.closest("[data-site-mode]");
    if (modeBtn) {
      addSiteRule(modeBtn.dataset.siteOrigin, modeBtn.dataset.siteMode, false);
      return;
    }
    var del = e.target.closest("[data-site-del]");
    if (del) removeSiteRule(del.dataset.siteDel);
  });

  sitesReset.addEventListener("click", function () { askReset("sites"); });

  var eventApi = extApi();
  if (eventApi && eventApi.permissions) {
    if (eventApi.permissions.onAdded) eventApi.permissions.onAdded.addListener(refreshPermission);
    if (eventApi.permissions.onRemoved) eventApi.permissions.onRemoved.addListener(refreshPermission);
  }

  if (eventApi && eventApi.runtime && eventApi.runtime.onMessage) {
    eventApi.runtime.onMessage.addListener(function (message, sender, sendResponse) {
      if (!message || message.type !== "lt-open-panel") return;
      if (panelEmbed) return;
      openGlobalPanel();
      sendResponse({ ok: true });
    });
  }

  imagePick.addEventListener("click", function () { pickFile("image"); });
  videoPick.addEventListener("click", function () { pickFile("video"); });
  fileInput.addEventListener("change", onFileChosen);

  handle.addEventListener("click", togglePanel);
  closeBtn.addEventListener("click", dismissPanel);

  document.addEventListener("pointerdown", function (e) {
    if (posMode) return;
    if (e.target.closest && e.target.closest(".subpanel, .donebar, .tutorial, .oneko, .nap-zone, .handle, .picker")) return;
    if (openSubId) {
      if (napEdit) return;
      closeSub();
      return;
    }
    if (!panelOpen) return;
    if (panel.contains(e.target)) return;
    dismissPanel();
  });

  var closerButtons = document.querySelectorAll("[data-close-sub]");
  for (var ci = 0; ci < closerButtons.length; ci++) {
    closerButtons[ci].addEventListener("click", function (e) {
      if (e.currentTarget.id === "authBack" && window.LTAuth && window.LTAuth.back && window.LTAuth.back()) return;
      closeSub();
    });
  }

  document.addEventListener("mousemove", function (e) {
    var inside = e.clientX >= window.innerWidth - EDGE_PX;
    if (inside === inZone) return;
    inZone = inside;
    clearTimeout(hoverTimer);
    if (inside) {
      hoverTimer = setTimeout(function () { handle.classList.add("show"); }, 2000);
    } else if (!panelOpen) {
      handle.classList.remove("show");
    }
  });

  document.documentElement.addEventListener("mouseleave", function () {
    inZone = false;
    clearTimeout(hoverTimer);
    if (!panelOpen) handle.classList.remove("show");
  });

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function clockText() {
    var now = new Date();
    var h = now.getHours();
    var m = now.getMinutes();
    var s = now.getSeconds();
    var suffix = "";
    if (!state.clock.h24) {
      suffix = h >= 12 ? " PM" : " AM";
      h = h % 12;
      if (h === 0) h = 12;
    }
    var text = (state.clock.h24 ? pad2(h) : String(h)) + ":" + pad2(m);
    if (state.clock.seconds) text += ":" + pad2(s);
    return text + suffix;
  }

  function clockSubtitle() {
    var bits = [];
    bits.push(state.clock.h24 ? "24-hour" : "12-hour");
    bits.push(state.clock.size + "px");
    if (state.clock.seconds) bits.push("seconds");
    return bits.join(", ");
  }

  function syncClockUi() {
    clockToggle.setAttribute("aria-checked", String(state.clock.on));
    clockOn.setAttribute("aria-checked", String(state.clock.on));
    clockSize.value = state.clock.size;
    clockSizeVal.textContent = state.clock.size + "px";
    var modeBtns = clockModes.querySelectorAll("[data-clock-mode]");
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].setAttribute("aria-checked", String(modeBtns[i].dataset.clockMode === state.clock.mode));
    }
    clockChip.style.background = swatchCss("clock", state.clock.mode, state.clock.c1, state.clock.c2, state.clock.angle);
    clockColorLabel.textContent = state.clock.mode === "solid" ? "Custom colour" : "Custom colours";
    clockSeconds.setAttribute("aria-checked", String(state.clock.seconds));
    clock24.setAttribute("aria-checked", String(state.clock.h24));
    clockSub.textContent = clockSubtitle();
  }

  function setClockPosition(fx, fy) {
    if (!clockEl || clockEl.hidden) return;
    var rect = clockEl.getBoundingClientRect();
    var hw = (rect.width / 2 + 10) / window.innerWidth;
    var hh = (rect.height / 2 + 10) / window.innerHeight;
    state.clock.x = clamp(fx, hw, 1 - hw);
    state.clock.y = clamp(fy, hh, 1 - hh);
    clockEl.style.left = (state.clock.x * 100) + "%";
    clockEl.style.top = (state.clock.y * 100) + "%";
  }

  function applyClock() {
    clockEl.hidden = !state.clock.on && !posMode;
    root.style.setProperty("--clock-size", state.clock.size + "px");
    root.style.setProperty("--clock-c1", state.clock.c1);
    root.style.setProperty("--clock-c2", state.clock.c2);
    root.style.setProperty("--clock-angle", state.clock.angle + "deg");
    clockEl.dataset.mode = state.clock.mode;
    clockTime.textContent = clockText();
    if (!clockEl.hidden) setClockPosition(state.clock.x, state.clock.y);
    syncClockUi();
  }

  function tickClock() {
    if (clockEl.hidden) return;
    clockTime.textContent = clockText();
  }

  function beginClockPos() {
    if (posMode) return;
    posMode = true;
    posResume = {
      panel: panelOpen,
      sub: openSubId,
      hidden: !state.clock.on
    };
    if (openSubId) hideSub();
    if (panelOpen) closePanel();
    clockEl.hidden = false;
    clockEl.classList.add("setpos");
    donebar.hidden = false;
    applyClock();
  }

  function endClockPos() {
    if (!posMode) return;
    posMode = false;
    clockDrag = false;
    clockEl.classList.remove("setpos");
    donebar.hidden = true;
    applyClock();
    persist();
    var resume = posResume;
    posResume = null;
    if (resume && resume.sub) openSub(resume.sub);
    else if (resume && resume.panel) openPanel();
  }

  clockEl.addEventListener("pointerdown", function (e) {
    if (!posMode || e.button !== 0) return;
    clockDrag = true;
    if (clockEl.setPointerCapture) clockEl.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  clockEl.addEventListener("pointermove", function (e) {
    if (!clockDrag) return;
    setClockPosition(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
  });

  clockEl.addEventListener("pointerup", function (e) {
    if (!clockDrag) return;
    clockDrag = false;
    if (clockEl.hasPointerCapture && clockEl.hasPointerCapture(e.pointerId)) clockEl.releasePointerCapture(e.pointerId);
  });

  clockEl.addEventListener("pointercancel", function () { clockDrag = false; });

  donebarBtn.addEventListener("click", endClockPos);

  clockToggle.addEventListener("click", function () {
    state.clock.on = !state.clock.on;
    applyClock();
    save();
  });

  clockSettings.addEventListener("click", function () { openSub("clockPanel"); });

  clockOn.addEventListener("click", function () {
    state.clock.on = !state.clock.on;
    applyClock();
    save();
  });

  clockSize.addEventListener("input", function () {
    state.clock.size = Number(clockSize.value);
    clockSizeVal.textContent = state.clock.size + "px";
    applyClock();
    persist();
  });

  clockModes.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-clock-mode]");
    if (!btn) return;
    state.clock.mode = btn.dataset.clockMode;
    applyClock();
    save();
  });

  clockColor.addEventListener("click", function () { openPicker("clock"); });

  clockSeconds.addEventListener("click", function () {
    state.clock.seconds = !state.clock.seconds;
    applyClock();
    save();
  });

  clock24.addEventListener("click", function () {
    state.clock.h24 = !state.clock.h24;
    applyClock();
    save();
  });

  clockPosPanel.addEventListener("click", beginClockPos);
  clockReset.addEventListener("click", function () { askReset("clock"); });

  function buildSkins() {
    if (!catSkins || catSkins.childElementCount) return;
    if (!window.Oneko || !window.Oneko.skins) return;
    var list = window.Oneko.skins;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < list.length; i++) {
      var skin = list[i];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skin";
      btn.dataset.skin = skin.id;
      btn.setAttribute("aria-pressed", "false");
      var mark = document.createElement("i");
      mark.style.backgroundImage = "url(\"" + skin.src + "\")";
      mark.style.backgroundSize = "256px 128px";
      mark.style.backgroundPosition = "-96px -96px";
      mark.style.backgroundRepeat = "no-repeat";
      var text = document.createElement("span");
      text.textContent = skin.name;
      btn.appendChild(mark);
      btn.appendChild(text);
      frag.appendChild(btn);
    }
    catSkins.appendChild(frag);
  }

  function catSkinName() {
    var list = window.Oneko && window.Oneko.skins ? window.Oneko.skins : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.cat.skin) return list[i].name;
    }
    return "Classic";
  }

  function napZoneRect() {
    var z = state.cat.zone;
    var w = window.innerWidth;
    var h = window.innerHeight;
    return {
      left: Math.round(z.x * w),
      top: Math.round(z.y * h),
      width: Math.round(z.w * w),
      height: Math.round(z.h * h)
    };
  }

  function followLimit() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    return Math.max(50, Math.ceil(Math.sqrt(w * w + h * h)));
  }

  function syncFollowLimit() {
    if (!catDistance) return;
    var max = Math.max(followLimit(), state.cat.area);
    catDistance.max = String(max);
    if (Number(catDistance.value) > max) catDistance.value = String(max);
  }

  function paintNapZone() {
    if (!napZone) return;
    var r = napZoneRect();
    napZone.style.left = r.left + "px";
    napZone.style.top = r.top + "px";
    napZone.style.width = r.width + "px";
    napZone.style.height = r.height + "px";
  }

  function setNapEdit(on) {
    napEdit = Boolean(on);
    document.body.classList.toggle("nap-edit", napEdit);
    if (catAdjust) catAdjust.textContent = napEdit ? "Done adjusting" : "Adjust nap area";
    paintNapZone();
    if (window.Oneko && window.Oneko.sync) window.Oneko.sync();
  }

  function syncCatUi() {
    syncFollowLimit();
    catToggle.setAttribute("aria-checked", String(state.cat.on));
    catPauseLabel.textContent = state.cat.paused ? "Resume" : "Pause";
    var pauseIcon = catPause.querySelector(".ico-pause");
    var playIcon = catPause.querySelector(".ico-play");
    if (pauseIcon) pauseIcon.toggleAttribute("hidden", state.cat.paused);
    if (playIcon) playIcon.toggleAttribute("hidden", !state.cat.paused);
    catPause.setAttribute("aria-label", state.cat.paused ? "Resume Oneko" : "Pause Oneko");
    catFollow.setAttribute("aria-checked", String(state.cat.follow));
    var moods = catMood.querySelectorAll("[data-cat-mood]");
    for (var m = 0; m < moods.length; m++) {
      moods[m].setAttribute("aria-checked", String(moods[m].dataset.catMood === state.cat.mood));
    }
    if (catMoodHint) {
      catMoodHint.textContent = state.cat.mood === "curious"
        ? "Curious explores more, dozes on the spot, then explores again."
        : state.cat.mood === "playful"
          ? "Playful never sleeps, roams further, and chases the kitten."
          : "Sleepy dozes off on the nap spot when you leave the pointer still.";
    }
    catNapTyping.setAttribute("aria-checked", String(state.cat.napTyping));
    catToss.setAttribute("aria-checked", String(state.cat.toss));
    catPet.setAttribute("aria-checked", String(state.cat.pet));
    catBaby.setAttribute("aria-checked", String(state.cat.baby));
    catTreat.setAttribute("aria-checked", String(state.cat.treat));
    catBubbles.setAttribute("aria-checked", String(state.cat.bubbles));
    var spots = catSpot.querySelectorAll("[data-cat-spot]");
    for (var i = 0; i < spots.length; i++) {
      spots[i].setAttribute("aria-checked", String(spots[i].dataset.catSpot === state.cat.spot));
    }
    var custom = state.cat.spot === "custom";
    catAdjust.disabled = !custom;
    catAdjustHint.textContent = !custom
      ? "Custom nap area is off. Adjust is available when Custom is selected."
      : napEdit
        ? "Drag the box or its corners. Press Done when it fits."
        : "Press Adjust, then drag the box or its corners.";
    if (!custom && napEdit) setNapEdit(false);
    catSize.value = state.cat.size;
    catSizeVal.textContent = state.cat.size + "px";
    catOpacity.value = state.cat.opacity;
    catOpacityVal.textContent = state.cat.opacity + "%";
    catTint.value = state.cat.tint;
    catTintVal.textContent = state.cat.tint + "\u00b0";
    catSpeed.value = state.cat.speed;
    catSpeedVal.textContent = String(state.cat.speed);
    catDistance.value = state.cat.area;
    catDistanceVal.textContent = state.cat.area + "px";
    catSub.textContent = (state.cat.custom ? "Custom" : catSkinName()) + ", " + state.cat.size + "px";
    if (catSkins) {
      var skins = catSkins.querySelectorAll("[data-skin]");
      for (var j = 0; j < skins.length; j++) {
        var on = !state.cat.custom && skins[j].dataset.skin === state.cat.skin;
        skins[j].setAttribute("aria-pressed", String(on));
      }
    }
  }

  function applyCat() {
    buildSkins();
    paintNapZone();
    syncCatUi();
    if (window.Oneko && window.Oneko.sync) window.Oneko.sync();
  }

  function setCatFlag(key, value) {
    state.cat[key] = value;
    applyCat();
    save();
  }

  function setCatNum(key, el, out, unit) {
    state.cat[key] = Number(el.value);
    if (out) out.textContent = state.cat[key] + unit;
    if (key === "size") catSub.textContent = (state.cat.custom ? "Custom" : catSkinName()) + ", " + state.cat.size + "px";
    applyCat();
    persist();
  }

  function zoneFromRect(rect) {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var x = clamp(rect.left / w, 0, 0.95);
    var y = clamp(rect.top / h, 0, 0.95);
    var zw = clamp(rect.width / w, 0.01, 1 - x);
    var zh = clamp(rect.height / h, 0.01, 1 - y);
    state.cat.zone = { x: x, y: y, w: zw, h: zh };
  }

  catToggle.addEventListener("click", function () {
    state.cat.on = !state.cat.on;
    applyCat();
    save();
  });

  catPause.addEventListener("click", function () {
    state.cat.paused = !state.cat.paused;
    applyCat();
    save();
  });

  catCustom.addEventListener("click", function () {
    buildSkins();
    openSub("catSkinPanel");
  });

  catSettings.addEventListener("click", function () {
    buildSkins();
    openSub("catSkinPanel");
  });

  catOptions.addEventListener("click", function () { openSub("catOptPanel"); });

  catSkins.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-skin]");
    if (!btn) return;
    state.cat.skin = btn.dataset.skin;
    state.cat.custom = false;
    applyCat();
    paintAssetUi();
    save();
  });

  skinCustomPick.addEventListener("click", function () {
    catSpriteFile.value = "";
    catSpriteFile.click();
  });

  catSpriteFile.addEventListener("change", function () {
    var file = catSpriteFile.files && catSpriteFile.files[0];
    if (!file) return;
    storeAsset("cat", file);
  });

  catSkinReset.addEventListener("click", function () { askReset("coat"); });

  catFollow.addEventListener("click", function () { setCatFlag("follow", !state.cat.follow); });
  catMood.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cat-mood]");
    if (!btn) return;
    state.cat.mood = btn.dataset.catMood;
    applyCat();
    save();
  });
  catNapTyping.addEventListener("click", function () { setCatFlag("napTyping", !state.cat.napTyping); });
  catToss.addEventListener("click", function () { setCatFlag("toss", !state.cat.toss); });
  catPet.addEventListener("click", function () { setCatFlag("pet", !state.cat.pet); });
  catBaby.addEventListener("click", function () { setCatFlag("baby", !state.cat.baby); });
  catTreat.addEventListener("click", function () { setCatFlag("treat", !state.cat.treat); });
  catBubbles.addEventListener("click", function () { setCatFlag("bubbles", !state.cat.bubbles); });

  catSpot.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cat-spot]");
    if (!btn) return;
    state.cat.spot = btn.dataset.catSpot === "custom" ? "custom" : "search";
    if (state.cat.spot !== "custom") setNapEdit(false);
    applyCat();
    save();
  });

  catAdjust.addEventListener("click", function () {
    if (state.cat.spot !== "custom") return;
    setNapEdit(!napEdit);
    applyCat();
    save();
  });

  catSize.addEventListener("input", function () { setCatNum("size", catSize, catSizeVal, "px"); });
  catOpacity.addEventListener("input", function () { setCatNum("opacity", catOpacity, catOpacityVal, "%"); });
  catTint.addEventListener("input", function () { setCatNum("tint", catTint, catTintVal, "\u00b0"); });
  catSpeed.addEventListener("input", function () { setCatNum("speed", catSpeed, catSpeedVal, ""); });
  catDistance.addEventListener("input", function () {
    setCatNum("area", catDistance, catDistanceVal, "px");
    if (window.Oneko && window.Oneko.showRange) window.Oneko.showRange(1100);
  });

  napZone.addEventListener("pointerdown", function (e) {
    if (!napEdit || state.cat.spot !== "custom" || e.button !== 0) return;
    var grip = e.target.closest("[data-nap-grip]");
    napDrag = {
      grip: grip ? grip.dataset.napGrip : "move",
      sx: e.clientX,
      sy: e.clientY,
      rect: napZoneRect()
    };
    if (napZone.setPointerCapture) {
      try { napZone.setPointerCapture(e.pointerId); } catch (err) { }
    }
    e.preventDefault();
  });

  napZone.addEventListener("pointermove", function (e) {
    if (!napDrag) return;
    var dx = e.clientX - napDrag.sx;
    var dy = e.clientY - napDrag.sy;
    var g = napDrag.grip;
    var minW = 20;
    var minH = 20;
    var r = {
      left: napDrag.rect.left,
      top: napDrag.rect.top,
      width: napDrag.rect.width,
      height: napDrag.rect.height
    };
    if (g === "move") {
      r.left += dx;
      r.top += dy;
    }
    if (g === "nw" || g === "sw") {
      r.left += dx;
      r.width -= dx;
    }
    if (g === "ne" || g === "se") r.width += dx;
    if (g === "nw" || g === "ne") {
      r.top += dy;
      r.height -= dy;
    }
    if (g === "sw" || g === "se") r.height += dy;
    if (r.width < minW) {
      if (g === "nw" || g === "sw") r.left += r.width - minW;
      r.width = minW;
    }
    if (r.height < minH) {
      if (g === "nw" || g === "ne") r.top += r.height - minH;
      r.height = minH;
    }
    r.left = clamp(r.left, 0, window.innerWidth - minW);
    r.top = clamp(r.top, 0, window.innerHeight - minH);
    r.width = clamp(r.width, minW, window.innerWidth - r.left);
    r.height = clamp(r.height, minH, window.innerHeight - r.top);
    zoneFromRect(r);
    paintNapZone();
    if (window.Oneko && window.Oneko.sync) window.Oneko.sync();
    e.preventDefault();
  });

  function endNapDrag(e) {
    if (!napDrag) return;
    napDrag = null;
    if (napZone.hasPointerCapture && napZone.hasPointerCapture(e.pointerId)) {
      try { napZone.releasePointerCapture(e.pointerId); } catch (err) { }
    }
    persist();
  }

  napZone.addEventListener("pointerup", endNapDrag);
  napZone.addEventListener("pointercancel", endNapDrag);

  catReset.addEventListener("click", function () { askReset("cat"); });

  fontPick.addEventListener("click", function () {
    fontFile.value = "";
    fontFile.click();
  });

  cursorPick.addEventListener("click", function () {
    cursorFile.value = "";
    cursorFile.click();
  });

  fontFile.addEventListener("change", function () {
    var file = fontFile.files && fontFile.files[0];
    if (!file) return;
    storeAsset("font", file).then(function (ok) {
      if (ok) applyFont();
    });
  });

  cursorFile.addEventListener("change", function () {
    var file = cursorFile.files && cursorFile.files[0];
    if (!file) return;
    storeAsset("cursor", file);
  });

  cursorAnimated.addEventListener("change", function () {
    state.cursor.animated = cursorAnimated.checked;
    applyCursor();
    save();
  });

  function keyFromEvent(e) {
    var parts = [];
    if (e.ctrlKey) parts.push("Ctrl");
    if (e.altKey) parts.push("Alt");
    if (e.shiftKey) parts.push("Shift");
    if (e.metaKey) parts.push("Meta");
    var key = e.key;
    if (!key || key === "Control" || key === "Alt" || key === "Shift" || key === "Meta") return null;
    if (key === " ") key = "Space";
    if (key.length === 1) key = key.toUpperCase();
    parts.push(key);
    return parts.join("+");
  }

  function applyKeybind() {
    keybindInput.value = state.keybind;
    tutorialKey.textContent = state.keybind;
  }

  keybindInput.addEventListener("focus", function () {
    keybindInput.value = "Press keys...";
  });

  keybindInput.addEventListener("blur", function () {
    keybindInput.value = state.keybind;
  });

  keybindInput.addEventListener("keydown", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (e.key === "Escape") {
      keybindInput.blur();
      return;
    }
    var combo = keyFromEvent(e);
    if (!combo) return;
    state.keybind = combo;
    applyKeybind();
    save();
    keybindInput.blur();
  });

  function openTutorial() {
    tutorial.classList.add("open");
    tutorial.setAttribute("aria-hidden", "false");
    tutorial.inert = false;
    window.setTimeout(function () { tutorialDone.focus(); }, 60);
  }

  function closeTutorial() {
    tutorial.classList.remove("open");
    tutorial.setAttribute("aria-hidden", "true");
    tutorial.inert = true;
    if (!state.tutorialSeen) {
      state.tutorialSeen = true;
      persist();
    }
  }

  tutorialDone.addEventListener("click", closeTutorial);

  tutorialShow.addEventListener("click", function () {
    openTutorial();
  });

  function resetLook() {
    state.theme = DEFAULTS.theme;
    state.dim = DEFAULTS.dim;
    state.search = clone(DEFAULTS.search);
    state.bg = DEFAULTS.bg;
    state.color = clone(DEFAULTS.color);
    state.motion = DEFAULTS.motion;
    applyAll();
    save();
  }

  function resetClock() {
    state.clock = clone(DEFAULTS.clock);
    applyClock();
    save();
  }

  function resetCat() {
    state.cat = clone(DEFAULTS.cat);
    setNapEdit(false);
    applyCat();
    save();
  }

  function resetSearch() {
    state.search = clone(DEFAULTS.search);
    applySearch();
    save();
  }

  function resetCoat() {
    state.cat.skin = "classic";
    state.cat.custom = false;
    clearAsset("cat");
    applyCat();
    paintAssetUi();
    save();
  }

  function resetText() {
    state.font = clone(DEFAULTS.font);
    if (state.global) state.global.font = false;
    clearAsset("font");
    applyFont();
    paintAssetUi();
    save();
  }

  function resetCursor() {
    state.cursor = clone(DEFAULTS.cursor);
    if (state.global) state.global.cursor = false;
    clearAsset("cursor");
    applyCursor();
    paintAssetUi();
    save();
  }

  function resetEverything() {
    var auth = state.auth;
    var tutorialSeen = state.tutorialSeen;
    state = clone(DEFAULTS);
    state.auth = auth;
    state.tutorialSeen = tutorialSeen;
    LT.state = state;
    clearAsset("cat");
    clearAsset("font");
    clearAsset("cursor");
    deleteSlot("image");
    deleteSlot("video");
    forgetMedia("image");
    forgetMedia("video");
    mediaGuard = "";
    applyAll();
    save();
  }

  var confirmAction = null;
  var confirmReturnFocus = null;

  function openConfirm(opts, action) {
    confirmAction = action;
    confirmReturnFocus = document.activeElement;
    confirmTitle.textContent = opts.title || "Are you sure?";
    confirmText.textContent = opts.text || "This reset cannot be undone.";
    confirmWarn.textContent = opts.warn || "This cannot be reverted.";
    confirmGo.textContent = opts.button || "Reset";
    confirmBox.inert = false;
    confirmBox.classList.add("open");
    confirmBox.setAttribute("aria-hidden", "false");
    window.setTimeout(function () { confirmCancel.focus(); }, 60);
  }

  function closeConfirm(run) {
    if (!confirmBox.classList.contains("open")) return;
    confirmBox.classList.remove("open");
    confirmBox.setAttribute("aria-hidden", "true");
    confirmBox.inert = true;
    var action = confirmAction;
    confirmAction = null;
    var back = confirmReturnFocus;
    confirmReturnFocus = null;
    if (back && back.focus) window.setTimeout(function () { back.focus(); }, 40);
    if (run && action) action();
  }

  confirmCancel.addEventListener("click", function () { closeConfirm(false); });
  confirmGo.addEventListener("click", function () { closeConfirm(true); });
  confirmBox.addEventListener("click", function (e) {
    if (e.target === confirmBox) closeConfirm(false);
  });

  var resetCopy = {
    look: { text: "This resets the theme, background, animation and the whole search bar, including its custom colours." },
    clock: { text: "This resets the clock style, colours, size and position." },
    cat: { text: "This resets the cat coat, behaviour, nap spot and kitten." },
    coat: { text: "This removes the custom coat and returns Oneko to the classic coat." },
    search: { text: "This resets the search bar width, blur, opacity, style and colours." },
    text: { text: "This removes the custom font and goes back to the system font." },
    cursor: { text: "This removes the custom cursor and goes back to the system cursor." },
    sites: { text: "This clears every site rule. The Everywhere switches stay as they are." },
    all: {
      text: "This resets every setting and removes every custom file.",
      warn: "This cannot be reverted. Your authenticator and its key are kept.",
      button: "Reset everything"
    }
  };

  function runReset(kind) {
    if (kind === "look") resetLook();
    else if (kind === "clock") resetClock();
    else if (kind === "cat") resetCat();
    else if (kind === "coat") resetCoat();
    else if (kind === "search") resetSearch();
    else if (kind === "text") resetText();
    else if (kind === "cursor") resetCursor();
    else if (kind === "sites") {
      state.global.sites = [];
      renderSites();
      syncGlobalUi();
      save();
      syncBackground();
    }
    else if (kind === "all") resetEverything();
  }

  function askReset(kind) {
    var copy = resetCopy[kind] || resetCopy.all;
    openConfirm({
      title: "Are you sure?",
      text: copy.text,
      warn: copy.warn,
      button: copy.button || "Reset"
    }, function () { runReset(kind); });
  }

  var resetButtons = document.querySelectorAll("[data-reset]");
  for (var ri = 0; ri < resetButtons.length; ri++) {
    resetButtons[ri].addEventListener("click", function (e) {
      askReset(e.currentTarget.dataset.reset);
    });
  }

  resetAll.addEventListener("click", function () { askReset("all"); });

  function applyAll() {
    applyTheme();
    applyDim();
    applySearch();
    motionBtn.setAttribute("aria-checked", String(state.motion));
    if (panelEmbed) {
      syncClockUi();
      syncCatUi();
    } else {
      applyScene();
      applyClock();
      applyCat();
      applyFont();
      applyCursor();
    }
    applyKeybind();
    paintAssetUi();
    syncGlobalUi();
    if (tutorialShow) tutorialShow.disabled = panelEmbed;
    if (cursorAnimated) cursorAnimated.checked = state.cursor.animated;
    refreshAdv();
  }

  var SUGGEST_URL = "https://suggestqueries.google.com/complete/search";
  var SUGGEST_MAX = 8;
  var SUGGEST_DEBOUNCE = 140;

  var suggestTimer = 0;
  var suggestSeq = 0;
  var suggestCtl = null;
  var suggestItems = [];
  var suggestActive = -1;

  function hideSuggests() {
    clearTimeout(suggestTimer);
    suggestTimer = 0;
    if (suggestCtl) {
      suggestCtl.abort();
      suggestCtl = null;
    }
    suggestSeq++;
    suggestItems = [];
    suggestActive = -1;
    suggests.hidden = true;
    suggests.textContent = "";
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }

  function paintActive() {
    var rows = suggests.children;
    for (var i = 0; i < rows.length; i++) {
      var on = i === suggestActive;
      rows[i].classList.toggle("active", on);
      rows[i].setAttribute("aria-selected", on ? "true" : "false");
    }
    var row = suggestActive >= 0 ? rows[suggestActive] : null;
    if (!row) {
      input.removeAttribute("aria-activedescendant");
      return;
    }
    input.setAttribute("aria-activedescendant", row.id);
    row.scrollIntoView({ block: "nearest" });
  }

  function renderSuggests(list, query) {
    var frag = document.createDocumentFragment();
    var lower = query.toLowerCase();
    for (var i = 0; i < list.length; i++) {
      var node = suggestTpl.content.firstElementChild.cloneNode(true);
      node.id = "sug-" + i;
      var text = node.querySelector(".suggest-text");
      var item = list[i];
      if (lower && item.toLowerCase().indexOf(lower) === 0) {
        var mark = document.createElement("b");
        mark.textContent = item.slice(0, query.length);
        text.appendChild(mark);
        text.appendChild(document.createTextNode(item.slice(query.length)));
      } else {
        text.textContent = item;
      }
      frag.appendChild(node);
    }
    suggests.textContent = "";
    suggests.appendChild(frag);
    suggestItems = list;
    suggestActive = -1;
    suggests.hidden = list.length === 0;
    suggests.scrollTop = 0;
    input.setAttribute("aria-expanded", list.length ? "true" : "false");
    input.removeAttribute("aria-activedescendant");
  }

  function fetchSuggests(query) {
    suggestSeq++;
    var seq = suggestSeq;
    if (suggestCtl) suggestCtl.abort();
    suggestCtl = null;

    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    if (ctl) suggestCtl = ctl;

    var hl = (navigator.language || "en").split("-")[0];
    var url = SUGGEST_URL +
      "?client=chrome&hl=" + encodeURIComponent(hl) +
      "&q=" + encodeURIComponent(query);

    fetch(url, { credentials: "omit", signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (seq !== suggestSeq || input.value.trim() !== query) return;
        var raw = data && Array.isArray(data[1]) ? data[1] : [];
        var list = [];
        for (var i = 0; i < raw.length && list.length < SUGGEST_MAX; i++) {
          if (typeof raw[i] === "string" && raw[i]) list.push(raw[i]);
        }
        if (!list.length) {
          hideSuggests();
          return;
        }
        renderSuggests(list, query);
      })
      .catch(function () {
        if (seq === suggestSeq) hideSuggests();
      });
  }

  input.addEventListener("input", function () {
    var q = input.value.trim();
    if (!q) {
      hideSuggests();
      return;
    }
    clearTimeout(suggestTimer);
    suggestTimer = setTimeout(function () { fetchSuggests(q); }, SUGGEST_DEBOUNCE);
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") {
      if (!suggestItems.length) return;
      e.preventDefault();
      suggestActive = (suggestActive + 1) % suggestItems.length;
      paintActive();
    } else if (e.key === "ArrowUp") {
      if (!suggestItems.length) return;
      e.preventDefault();
      suggestActive = suggestActive <= 0 ? suggestItems.length - 1 : suggestActive - 1;
      paintActive();
    } else if (e.key === "Tab" && suggestActive >= 0) {
      e.preventDefault();
      input.value = suggestItems[suggestActive];
      hideSuggests();
    } else if (e.key === "Enter") {
      if (suggestActive >= 0 && suggestItems[suggestActive]) {
        input.value = suggestItems[suggestActive];
      }
      hideSuggests();
    }
  });

  suggests.addEventListener("pointerdown", function (e) {
    var row = e.target.closest ? e.target.closest(".suggest") : null;
    if (!row) return;
    e.preventDefault();
    var idx = Array.prototype.indexOf.call(suggests.children, row);
    if (idx < 0 || !suggestItems[idx]) return;
    input.value = suggestItems[idx];
    hideSuggests();
    input.focus();
    if (form.requestSubmit) form.requestSubmit();
    else form.submit();
  });

  document.addEventListener("pointerdown", function (e) {
    if (suggests.hidden) return;
    if (searchbox && searchbox.contains(e.target)) return;
    hideSuggests();
  }, true);

  input.addEventListener("blur", function () {
    setTimeout(function () {
      if (document.activeElement !== input) hideSuggests();
    }, 0);
  });

  form.addEventListener("submit", function (e) {
    hideSuggests();
    if (!input.value.trim()) {
      e.preventDefault();
      input.focus();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (confirmBox.classList.contains("open")) {
        closeConfirm(false);
        return;
      }
      if (tutorial.classList.contains("open")) {
        closeTutorial();
        return;
      }
      if (!suggests.hidden) hideSuggests();
      else if (picker.classList.contains("open")) closePicker();
      else if (napEdit) {
        setNapEdit(false);
        applyCat();
        save();
      }
      else if (posMode) endClockPos();
      else if (openSubId) closeSub();
      else if (panelOpen) dismissPanel();
      else if (document.activeElement === input) input.blur();
      return;
    }
    if (panelEmbed) return;
    var combo = keyFromEvent(e);
    if (combo && combo === state.keybind) {
      e.preventDefault();
      toggleSettings();
      return;
    }
    var el = document.activeElement;
    var typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" ||
      el.tagName === "SELECT" || el.isContentEditable);
    if (e.key === "/" && !typing && state.search.on) {
      e.preventDefault();
      input.focus();
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (!videoEl || videoEl.tagName !== "VIDEO") return;
    if (document.hidden) {
      videoEl.pause();
    } else if (state.motion) {
      var p = videoEl.play();
      if (p && p.catch) p.catch(function () { });
    }
  });

  document.addEventListener("pointerdown", function retry() {
    if (state.motion && videoEl && videoEl.tagName === "VIDEO" && videoEl.paused) {
      var p = videoEl.play();
      if (p && p.catch) p.catch(function () { });
    }
    document.removeEventListener("pointerdown", retry);
  });

  window.addEventListener("resize", function () {
    if (!clockEl.hidden) setClockPosition(state.clock.x, state.clock.y);
    syncFollowLimit();
    paintNapZone();
    if (window.Oneko && window.Oneko.sync) window.Oneko.sync();
  });

  function watchStorage() {
    var store = chromeStore();
    if (!store || !chrome.storage.onChanged) return;
    chrome.storage.onChanged.addListener(function (changes, area) {
      if (area !== "local") return;
      if (Date.now() - lastLocalWrite < 500) return;
      var touched = false;
      for (var key in changes) {
        if (key === "media" || Object.prototype.hasOwnProperty.call(DEFAULTS, key)) touched = true;
      }
      if (!touched) return;
      var mediaChanged = false;
      if (changes.media) {
        var next = JSON.stringify(changes.media.newValue || {});
        if (next !== JSON.stringify(state.media || {})) mediaChanged = true;
      }
      loadState().then(function () {
        normalizeState();
        applyAll();
        if (mediaChanged) reloadMedia();
        return loadAssets();
      }).then(function () {
        registerFont();
        applyAll();
      }).catch(function () { });
    });
  }

  function buildPreviews() {
    if (!miniTpl || !miniTpl.content) return;
    var cards = bgcards.querySelectorAll("[data-bg]");
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].querySelector(".mini")) continue;
      cards[i].appendChild(miniTpl.content.cloneNode(true));
    }
  }

  window.LT = LT;

  buildPreviews();

  loadState().then(function () {
    normalizeState();
    return loadMedia();
  }).then(function () {
    return migrateLegacyMedia();
  }).then(function () {
    return loadMedia();
  }).then(function () {
    return loadAssets();
  }).then(function () {
    if (!hasStoredMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.motion = false;
    }
    normalizeState();
    registerFont();
    applyAll();
    renderSites();
    refreshPermission();
    if (!panelEmbed) window.setInterval(tickClock, 1000);
    root.classList.add("lt-ready");
    booted = true;
    flushReady();
    notify();
    if (panelMode) window.setTimeout(openPanel, 30);
    else if (!state.tutorialSeen) openTutorial();
    watchStorage();
  }).catch(function () {
    normalizeState();
    applyAll();
    renderSites();
    refreshPermission();
    root.classList.add("lt-ready");
    booted = true;
    flushReady();
    notify();
    if (panelMode) window.setTimeout(openPanel, 30);
    watchStorage();
  });
})();
