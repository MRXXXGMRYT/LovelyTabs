/* Animated Start — new tab controller */
(function () {
  "use strict";

  var DEFAULTS = {
    theme: "dark",
    motion: true,
    blur: 22,
    dim: 18,
    width: 600,
    bg: "media",
    color: { type: "solid", c1: "#ffffff", c2: "#ff5f9e", angle: 135 },
    media: null
  };

  var root = document.documentElement;
  var stage = document.getElementById("stage");
  var scrim = document.getElementById("scrim");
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
  var blurInput = document.getElementById("blur");
  var dimInput = document.getElementById("dim");
  var widthInput = document.getElementById("width");
  var dimRow = document.getElementById("dimRow");
  var blurVal = document.getElementById("blurVal");
  var dimVal = document.getElementById("dimVal");
  var widthVal = document.getElementById("widthVal");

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

  var state = Object.assign({}, DEFAULTS);
  var videoEl = null;
  var stillEl = null;
  var panelOpen = false;
  var hoverTimer = 0;
  var inZone = false;
  var FADE_MS = 460;
  var EDGE_PX = 46;
  var hasStoredMotion = false;

  /* ---------- storage ---------- */

  function chromeStore() {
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
          Object.assign(state, raw);
          if (typeof raw.motion === "boolean") hasStoredMotion = true;
        }
      } catch (e) { /* corrupt mirror, keep defaults */ }
      return Promise.resolve();
    }
    return store.get(null).then(function (saved) {
      if (!saved) return;
      Object.assign(state, saved);
      if (typeof saved.motion === "boolean") hasStoredMotion = true;
    }).catch(function () { /* storage unavailable, keep defaults */ });
  }

  var saveTimer = 0;

  function saveState() {
    try { localStorage.setItem("sp", JSON.stringify(state)); } catch (e) { /* quota / private mode */ }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      var store = chromeStore();
      if (!store) return;
      var p = store.set(state);
      if (p && p.catch) p.catch(function () { /* write failed, mirror still holds it */ });
    }, 150);
  }

  /* ---------- media store ----------
     Custom files are Blobs in IndexedDB. Base64 in chrome.storage would inflate
     a 5 MB clip to ~7 MB of string and stall the panel while it parses.
     Only the metadata rides along in the settings object. */

  var MEDIA_DB = "motiontabs-media";
  var MEDIA_STORE = "media";
  var MEDIA_KEYS = ["image", "video"];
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
      default: return "";
    }
  }

  // Returns a MIME string when the file belongs to the slot, null otherwise.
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
      saveState();
      refreshLayers();
      refreshAdv();
      return true;
    }).catch(function () {
      flash(slot, "Could not save that file");
      return false;
    });
  }

  /* ---------- appearance ---------- */

  function applyTheme() {
    root.setAttribute("data-theme", state.theme);
    var picks = themes.querySelectorAll("[data-theme-pick]");
    for (var i = 0; i < picks.length; i++) {
      picks[i].setAttribute("aria-checked", String(picks[i].dataset.themePick === state.theme));
    }
  }

  function applyBlur() {
    root.style.setProperty("--glass-blur", state.blur + "px");
    blurInput.value = state.blur;
    blurVal.textContent = state.blur + "px";
  }

  function applyDim() {
    var value = state.bg === "color" ? 0 : state.dim / 100;
    root.style.setProperty("--dim", String(value));
    dimInput.value = state.dim;
    dimVal.textContent = state.dim + "%";
  }

  function applyWidth() {
    root.style.setProperty("--search-w", state.width + "px");
    widthInput.value = state.width;
    widthVal.textContent = state.width + "px";
  }

  /* ---------- colour + gradient background ---------- */

  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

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
    var c = state.color;
    if (!c || typeof c !== "object") c = {};
    state.color = {
      type: c.type === "gradient" ? "gradient" : "solid",
      c1: isHex(c.c1) ? c.c1.toLowerCase() : "#ffffff",
      c2: isHex(c.c2) ? c.c2.toLowerCase() : "#ff5f9e",
      angle: typeof c.angle === "number" ? clamp(Math.round(c.angle), 0, 360) : 135
    };
    // Always a fresh object: DEFAULTS.media is shared and must stay untouched.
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
    // Only useful while a flat fill is on screen.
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

  // A replaced file must not reuse the element holding the old source.
  function refreshLayers() {
    dropVideo();
    dropStill();
    applyScene();
  }

  /* ---------- picker ---------- */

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
    stopA.style.background = draft.c1;
    stopB.style.background = draft.c2;
    gpreview.style.background =
      "linear-gradient(" + draft.angle + "deg, " + draft.c1 + ", " + draft.c2 + ")";
    angleVal.textContent = draft.angle + "\u00b0";
    var chips = presets.querySelectorAll(".preset");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed", String(chips[i].dataset.color === hex));
    }
  }

  function openPicker() {
    draft = {
      type: state.color.type,
      c1: state.color.c1,
      c2: state.color.c2,
      angle: state.color.angle
    };
    activeStop = 0;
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
    saveState();
  }

  /* ---------- media layers ---------- */

  // GIF and APNG play in an <img>; only MP4 goes through the video decoder.
  function motionIsStill() {
    return Boolean(mediaUrls.video) && isAnimatedStill(mediaTypes.video);
  }

  function ensureStill() {
    if (stillEl) return stillEl;
    var img = new Image();
    img.className = "layer";
    img.alt = "";
    img.decoding = "async";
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
    v.src = mediaUrls.video || FALLBACK.video;
    stage.appendChild(v);
    videoEl = v;
    var p = v.play();
    if (p && p.catch) p.catch(function () { /* retried on first gesture */ });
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
      v.load(); // frees the decoder and buffered data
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

  /* ---------- advanced settings: custom media ---------- */

  var HINTS = {
    image: { el: imageHint, text: imageHint.textContent, timer: 0 },
    video: { el: videoHint, text: videoHint.textContent, timer: 0 }
  };
  var pendingSlot = null;

  // Format errors land on the slot's own hint line, then it reverts.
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
          if (again && again.catch) again.catch(function () { /* preview stays paused */ });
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
      if (p && p.catch) p.catch(function () { /* preview stays paused */ });
    } else {
      node = document.createElement("img");
      node.alt = "";
      node.decoding = "async";
      node.src = src;
    }
    host.appendChild(node);
  }

  function refreshAdv() {
    imageName.textContent = mediaUrls.image ? mediaNames.image : "Default image";
    videoName.textContent = mediaUrls.video ? mediaNames.video : "Default video";
    imageName.title = imageName.textContent;
    videoName.title = videoName.textContent;
    if (advBody.hidden) return;
    renderThumb(imageThumb, "image");
    renderThumb(videoThumb, "video");
  }

  function clearThumbs() {
    [imageThumb, videoThumb].forEach(function (host) {
      while (host.firstChild) host.removeChild(host.firstChild);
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

  /* ---------- panel + edge ---------- */

  function openPanel() {
    panelOpen = true;
    panel.inert = false;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    handle.setAttribute("aria-expanded", "true");
    handle.classList.add("show");
  }

  function closePanel() {
    panelOpen = false;
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true;
    handle.setAttribute("aria-expanded", "false");
    if (!inZone) handle.classList.remove("show");
  }

  function togglePanel() {
    if (panelOpen) closePanel();
    else openPanel();
  }

  /* ---------- wiring ---------- */

  themes.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-pick]");
    if (!btn) return;
    state.theme = btn.dataset.themePick;
    applyTheme();
    saveState();
  });

  motionBtn.addEventListener("click", function () {
    state.bg = "media";
    setMotion(!state.motion);
    saveState();
  });

  bgcards.addEventListener("click", function (e) {
    var card = e.target.closest("[data-bg]");
    if (!card) return;
    pickBackground(card);
  });

  useMediaBtn.addEventListener("click", function () {
    state.bg = "media";
    applyScene();
    saveState();
  });

  customBtn.addEventListener("click", openPicker);
  pickerClose.addEventListener("click", closePicker);
  cancelBtn.addEventListener("click", closePicker);

  applyBtn.addEventListener("click", function () {
    state.bg = "color";
    state.color = {
      type: draft.type,
      c1: draft.c1,
      c2: draft.c2,
      angle: draft.angle
    };
    applyScene();
    saveState();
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
      }).catch(function () { /* cancelled */ });
    });
  }

  blurInput.addEventListener("input", function () {
    state.blur = Number(blurInput.value);
    applyBlur();
    saveState();
  });

  dimInput.addEventListener("input", function () {
    state.dim = Number(dimInput.value);
    applyDim();
    saveState();
  });

  widthInput.addEventListener("input", function () {
    state.width = Number(widthInput.value);
    applyWidth();
    saveState();
  });

  advToggle.addEventListener("click", function () {
    setAdv(advBody.hidden);
  });

  imagePick.addEventListener("click", function () { pickFile("image"); });
  videoPick.addEventListener("click", function () { pickFile("video"); });
  fileInput.addEventListener("change", onFileChosen);

  handle.addEventListener("click", togglePanel);
  closeBtn.addEventListener("click", closePanel);

  document.addEventListener("pointerdown", function (e) {
    if (!panelOpen) return;
    if (panel.contains(e.target) || handle.contains(e.target)) return;
    if (picker.contains(e.target)) return;
    closePanel();
  });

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

  /* ---------- search suggestions ---------- */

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

  // Remote text: every row is cloned from the template and filled with textContent.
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
        // Offline, blocked, or superseded: the dropdown just stays closed.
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

  // pointerdown fires before blur, so the click lands before focus leaves the bar.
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
      if (!suggests.hidden) hideSuggests();
      else if (picker.classList.contains("open")) closePicker();
      else if (panelOpen) closePanel();
      else if (document.activeElement === input) input.blur();
      return;
    }
    var el = document.activeElement;
    var typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" ||
                        el.tagName === "SELECT" || el.isContentEditable);
    if (e.key === "/" && !typing) {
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
      if (p && p.catch) p.catch(function () { /* stays paused until gesture */ });
    }
  });

  // Some Chrome builds gate autoplay on the first interaction.
  document.addEventListener("pointerdown", function retry() {
    if (state.motion && videoEl && videoEl.tagName === "VIDEO" && videoEl.paused) {
      var p = videoEl.play();
      if (p && p.catch) p.catch(function () { /* ignore */ });
    }
    document.removeEventListener("pointerdown", retry);
  });

  /* ---------- cross-tab sync ---------- */

  function watchStorage() {
    if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.onChanged) return;
    chrome.storage.onChanged.addListener(function (changes, area) {
      if (area !== "local") return;
      var mediaChanged = false;
      if (changes.media) {
        // Our own write echoes back; the blobs are already loaded, so skip the reload.
        if (JSON.stringify(changes.media.newValue || {}) === mediaGuard) mediaGuard = "";
        else mediaChanged = true;
      }
      Object.keys(changes).forEach(function (key) {
        if (!(key in state)) return;
        var next = changes[key].newValue;
        if (next === undefined) return;
        state[key] = next;
      });
      normalizeState();
      applyTheme();
      applyBlur();
      applyDim();
      applyWidth();
      motionBtn.setAttribute("aria-checked", String(state.motion));
      if (mediaChanged) reloadMedia();
      else {
        applyScene();
        refreshAdv();
      }
    });
  }

  /* ---------- boot ---------- */

  // Both background cards carry the same scaled browser chrome.
  function buildPreviews() {
    if (!miniTpl || !miniTpl.content) return;
    var cards = bgcards.querySelectorAll("[data-bg]");
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].querySelector(".mini")) continue;
      cards[i].appendChild(miniTpl.content.cloneNode(true));
    }
  }

  buildPreviews();

  loadState().then(loadMedia).then(function () {
    if (!hasStoredMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.motion = false;
    }
    normalizeState();
    applyTheme();
    applyBlur();
    applyDim();
    applyWidth();
    motionBtn.setAttribute("aria-checked", String(state.motion));
    applyScene();
    refreshAdv();
    watchStorage();
  });
})();
