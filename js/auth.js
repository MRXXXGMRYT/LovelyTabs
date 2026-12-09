(function () {
  "use strict";

  var KEY_SLOT = "lt_auth_key";
  var PANEL_ID = "authPanel";
  var PERIODS = [15, 30, 60];
  var PBKDF2_ITER = 120000;

  var panel = null;
  var listEl = null;
  var emptyEl = null;
  var lockEl = null;
  var mainEl = null;
  var formEl = null;
  var securityEl = null;
  var toolbarEl = null;
  var tpl = null;

  var vault = { entries: [], pass: null };
  var unlocked = false;
  var ready = false;
  var view = "list";
  var editingId = null;
  var rowMap = {};
  var tickSeq = 0;
  var tickTimer = 0;
  var lastBlob = "";
  var qrPromise = null;
  var keyPromise = null;

  function $(id) {
    return document.getElementById(id);
  }

  function enc(text) {
    return new TextEncoder().encode(text);
  }

  function dec(buf) {
    return new TextDecoder().decode(buf);
  }

  function toB64(bytes) {
    var binary = "";
    var chunk = 0x8000;
    var arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    for (var i = 0; i < arr.length; i += chunk) {
      binary += String.fromCharCode.apply(null, arr.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function fromB64(text) {
    var binary = atob(text);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function getKey() {
    if (keyPromise) return keyPromise;
    keyPromise = new Promise(function (resolve, reject) {
      if (!window.crypto || !window.crypto.subtle) {
        reject(new Error("Encryption unavailable"));
        return;
      }
      var raw = localStorage.getItem(KEY_SLOT);
      if (!raw) {
        var bytes = new Uint8Array(32);
        window.crypto.getRandomValues(bytes);
        raw = toB64(bytes);
        localStorage.setItem(KEY_SLOT, raw);
      }
      window.crypto.subtle.importKey("raw", fromB64(raw), { name: "AES-GCM" }, false, ["encrypt", "decrypt"])
        .then(resolve).catch(reject);
    });
    return keyPromise;
  }

  function seal(value) {
    return getKey().then(function (key) {
      var iv = new Uint8Array(12);
      window.crypto.getRandomValues(iv);
      return window.crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, enc(JSON.stringify(value)))
        .then(function (buf) {
          return { v: 1, iv: toB64(iv), data: toB64(buf) };
        });
    });
  }

  function unseal(rec) {
    return getKey().then(function (key) {
      return window.crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(rec.iv) }, key, fromB64(rec.data));
    }).then(function (buf) {
      return JSON.parse(dec(buf));
    });
  }

  function hashPassword(password, salt, iter) {
    return window.crypto.subtle.importKey("raw", enc(password), "PBKDF2", false, ["deriveBits"])
      .then(function (key) {
        return window.crypto.subtle.deriveBits(
          { name: "PBKDF2", salt: salt, iterations: iter, hash: "SHA-256" },
          key, 256
        );
      }).then(function (bits) {
        return toB64(new Uint8Array(bits));
      });
  }

  function cleanEntry(raw) {
    if (!raw || typeof raw !== "object") return null;
    var secret = typeof raw.secret === "string" ? raw.secret.replace(/[\s-]/g, "").toUpperCase() : "";
    if (!secret || !/^[A-Z2-7]+=*$/.test(secret)) return null;
    var account = typeof raw.account === "string" ? raw.account.slice(0, 120) : "";
    if (!account) return null;
    var type = raw.type === "hotp" ? "hotp" : "totp";
    var period = PERIODS.indexOf(Number(raw.period)) >= 0 ? Number(raw.period) : 30;
    var counter = typeof raw.counter === "number" && isFinite(raw.counter) && raw.counter >= 0
      ? Math.floor(raw.counter) : 0;
    return {
      id: typeof raw.id === "string" && raw.id ? raw.id.slice(0, 40) : newId(),
      name: typeof raw.name === "string" ? raw.name.slice(0, 80) : "",
      account: account,
      secret: secret,
      type: type,
      period: period,
      counter: counter
    };
  }

  function base32Bytes(secret) {
    var clean = secret.replace(/=+$/g, "").replace(/[\s-]/g, "").toUpperCase();
    if (!clean || !/^[A-Z2-7]+$/.test(clean)) return null;
    var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    var bits = 0;
    var value = 0;
    var out = [];
    for (var i = 0; i < clean.length; i++) {
      var idx = alphabet.indexOf(clean.charAt(i));
      if (idx < 0) return null;
      value = (value << 5) | idx;
      bits += 5;
      if (bits >= 8) {
        bits -= 8;
        out.push((value >>> bits) & 255);
      }
      if (out.length > 512) return null;
    }
    return out.length ? new Uint8Array(out) : null;
  }

  function hmacCounter(secretBytes, counter) {
    var msg = new Uint8Array(8);
    var n = counter;
    for (var i = 7; i >= 0; i--) {
      msg[i] = n & 255;
      n = Math.floor(n / 256);
    }
    var cacheKey = toB64(secretBytes);
    var cached = hmacCounter.cache && hmacCounter.cache[cacheKey];
    var keyPromiseLocal = cached || window.crypto.subtle.importKey(
      "raw", secretBytes, { name: "HMAC", hash: "SHA-1" }, false, ["sign"]
    );
    if (!cached) {
      hmacCounter.cache = hmacCounter.cache || {};
      hmacCounter.cache[cacheKey] = keyPromiseLocal;
    }
    return keyPromiseLocal.then(function (key) {
      return window.crypto.subtle.sign("HMAC", key, msg);
    }).then(function (sig) {
      var h = new Uint8Array(sig);
      var off = h[h.length - 1] & 15;
      var bin = ((h[off] & 127) << 24) | ((h[off + 1] & 255) << 16) | ((h[off + 2] & 255) << 8) | (h[off + 3] & 255);
      var code = String(bin % 1000000);
      while (code.length < 6) code = "0" + code;
      return code;
    });
  }

  function entryCode(entry) {
    var bytes = base32Bytes(entry.secret);
    if (!bytes) return Promise.resolve("------");
    if (entry.type === "hotp") return hmacCounter(bytes, entry.counter);
    var period = entry.period || 30;
    var counter = Math.floor(Date.now() / 1000 / period);
    return hmacCounter(bytes, counter);
  }

  function remaining(entry) {
    if (entry.type === "hotp") return 1;
    var period = entry.period || 30;
    var now = Date.now() / 1000;
    return 1 - ((now % period) / period);
  }

  function pretty(code) {
    return code.slice(0, 3) + " " + code.slice(3);
  }

  function formatAccount(entry) {
    var bits = [];
    if (entry.type === "hotp") bits.push("counter " + entry.counter);
    else bits.push(entry.period + "s");
    if (entry.name) bits.unshift(entry.name);
    return bits.join(" / ") + (entry.account ? "" : "");
  }

  function setMsg(el, text, good) {
    if (!el) return;
    el.textContent = text || "";
    el.style.color = good ? "#34d399" : "";
    if (text) {
      window.clearTimeout(el._timer);
      el._timer = window.setTimeout(function () {
        el.textContent = "";
        el.style.color = "";
      }, 3200);
    }
  }

  function syncLock() {
    if (!panel) return;
    var hasPass = Boolean(window.LT.state.auth && window.LT.state.auth.hasPass);
    var locked = hasPass && !unlocked;
    lockEl.hidden = !locked;
    mainEl.hidden = locked;
    var lockBtn = $("authLockBtn");
    if (lockBtn) lockBtn.hidden = !hasPass || locked;
    $("authPassSet").hidden = false;
    $("authRemovePass").hidden = !hasPass;
    $("authLockNow").hidden = !hasPass || locked;
    $("authPassLabel").textContent = hasPass ? "Change password" : "Set a password";
  }

  function setView(next) {
    view = next;
    var isList = next === "list";
    toolbarEl.hidden = !isList;
    listEl.hidden = !isList;
    emptyEl.hidden = !isList || vault.entries.length > 0;
    formEl.hidden = next !== "form";
    securityEl.hidden = next !== "security";
    var backBtn = $("authBack");
    if (backBtn) {
      backBtn.setAttribute("aria-label", isList ? "Back to settings" : "Back to authenticator");
      backBtn.title = isList ? "Back to settings" : "Back to authenticator";
    }
    if (next === "list") renderList();
    syncLock();
  }

  function renderList() {
    if (!listEl) return;
    listEl.textContent = "";
    rowMap = {};
    if (!vault.entries.length) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    for (var i = 0; i < vault.entries.length && i < 200; i++) {
      var entry = vault.entries[i];
      var node = tpl.content.firstElementChild.cloneNode(true);
      node.dataset.id = entry.id;
      node.querySelector(".auth-name").textContent = entry.name || (entry.type === "hotp" ? "Counter based" : "Time based");
      node.querySelector(".auth-account").textContent = entry.account;
      node.querySelector(".auth-code").textContent = "--- ---";
      var bar = node.querySelector(".auth-bar i");
      bar.style.transform = "scaleX(1)";
      listEl.appendChild(node);
      rowMap[entry.id] = {
        node: node,
        code: node.querySelector(".auth-code"),
        bar: bar,
        copy: node.querySelector(".auth-copy")
      };
    }
    updateCodes();
  }

  function updateCodes() {
    if (!unlocked || view !== "list" || !panel.classList.contains("open")) return;
    var seq = ++tickSeq;
    var jobs = [];
    vault.entries.forEach(function (entry) {
      jobs.push(entryCode(entry).then(function (code) {
        if (seq !== tickSeq) return;
        var row = rowMap[entry.id];
        if (!row) return;
        row.code.textContent = pretty(code);
        var share = remaining(entry);
        row.bar.style.transform = "scaleX(" + Math.max(0.02, share) + ")";
      }).catch(function () {  }));
    });
    return Promise.all(jobs);
  }

  function loadVault() {
    var rec = window.LT.state.auth;
    if (!rec) {
      vault = { entries: [], pass: null };
      unlocked = true;
      lastBlob = "";
      return Promise.resolve();
    }
    return unseal(rec).then(function (data) {
      var entries = [];
      var raw = data && Array.isArray(data.entries) ? data.entries : [];
      for (var i = 0; i < raw.length && entries.length < 200; i++) {
        var clean = cleanEntry(raw[i]);
        if (clean) entries.push(clean);
      }
      vault = {
        entries: entries,
        pass: data && data.pass && data.pass.hash ? data.pass : null
      };
      unlocked = !vault.pass;
      lastBlob = JSON.stringify(rec);
      return true;
    }).catch(function (err) {
      vault = { entries: [], pass: null };
      unlocked = false;
      var msg = "Vault could not be opened.";
      if (!localStorage.getItem(KEY_SLOT)) msg = "The vault key is missing.";
      setMsg($("authLockErr"), msg);
      return false;
    });
  }

  function persist() {
    var payload = {
      v: 1,
      entries: vault.entries,
      pass: vault.pass,
      updated: Date.now()
    };
    return seal(payload).then(function (rec) {
      rec.hasPass = Boolean(vault.pass);
      window.LT.state.auth = rec;
      lastBlob = JSON.stringify(rec);
      window.LT.save();
      syncLock();
    }).catch(function () {
      setMsg($("authListErr"), "Could not save the authenticator.");
    });
  }

  function openPanel() {
    if (!ready) return;
    syncLock();
    if (unlocked && view === "list") renderList();
  }

  function requireUnlocked() {
    if (!unlocked) {
      syncLock();
      if (lockEl && !lockEl.hidden) $("authPass").focus();
      return false;
    }
    return true;
  }

  function openForm(entry) {
    if (!requireUnlocked()) return;
    editingId = entry ? entry.id : null;
    $("authFormTitle").textContent = entry ? "Edit account" : "Add account";
    $("authName").value = entry ? entry.name : "";
    $("authAccount").value = entry ? entry.account : "";
    $("authKey").value = entry ? entry.secret : "";
    setType(entry ? entry.type : "totp");
    $("authPeriod").value = String(entry && entry.period ? entry.period : 30);
    $("authCounter").value = String(entry && entry.counter ? entry.counter : 0);
    $("authDelete").hidden = !entry;
    $("authFormErr").textContent = "";
    setView("form");
    $("authAccount").focus();
  }

  function setType(type) {
    var btns = document.querySelectorAll("#authType [data-auth-type]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-checked", String(btns[i].dataset.authType === type));
    }
    $("authPeriodField").hidden = type === "hotp";
    $("authCounterField").hidden = type !== "hotp";
  }

  function currentType() {
    var on = document.querySelector("#authType [aria-checked=\"true\"]");
    return on && on.dataset.authType === "hotp" ? "hotp" : "totp";
  }

  function saveForm() {
    var account = $("authAccount").value.trim();
    var secret = $("authKey").value.replace(/[\s-]/g, "").toUpperCase();
    var err = $("authFormErr");
    if (!account) {
      err.textContent = "Account is required.";
      return;
    }
    if (!secret) {
      err.textContent = "Key is required.";
      return;
    }
    if (!base32Bytes(secret)) {
      err.textContent = "That key is not valid base32.";
      return;
    }
    var entry = cleanEntry({
      id: editingId || newId(),
      name: $("authName").value.trim(),
      account: account,
      secret: secret,
      type: currentType(),
      period: Number($("authPeriod").value),
      counter: Math.max(0, Math.floor(Number($("authCounter").value) || 0))
    });
    if (!entry) {
      err.textContent = "Those details did not validate.";
      return;
    }
    if (editingId) {
      for (var i = 0; i < vault.entries.length; i++) {
        if (vault.entries[i].id === editingId) vault.entries[i] = entry;
      }
    } else if (vault.entries.length < 200) {
      vault.entries.push(entry);
    }
    persist().then(function () {
      setView("list");
    });
  }

  function deleteEntry() {
    if (!editingId) return;
    var next = [];
    for (var i = 0; i < vault.entries.length; i++) {
      if (vault.entries[i].id !== editingId) next.push(vault.entries[i]);
    }
    vault.entries = next;
    editingId = null;
    persist().then(function () {
      setView("list");
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return false; });
    }
    return Promise.resolve(false);
  }

  function copyRow(entry, btn) {
    if (!requireUnlocked()) return;
    entryCode(entry).then(function (code) {
      return copyText(code).then(function (ok) {
        if (!ok) {
          var helper = document.createElement("textarea");
          helper.value = code;
          helper.style.position = "fixed";
          helper.style.opacity = "0";
          document.body.appendChild(helper);
          helper.select();
          document.execCommand("copy");
          helper.remove();
        }
        btn.style.color = "#34d399";
        window.setTimeout(function () { btn.style.color = ""; }, 900);
        if (entry.type === "hotp") {
          entry.counter += 1;
          persist().then(updateCodes);
        }
      });
    });
  }

  function entryFromUri(text) {
    var raw = String(text || "").trim();
    if (raw.indexOf("otpauth://") !== 0) return null;
    var url;
    try {
      url = new URL(raw);
    } catch (e) {
      return null;
    }
    var type = url.host === "hotp" ? "hotp" : "totp";
    var secret = (url.searchParams.get("secret") || "").replace(/[\s-]/g, "").toUpperCase();
    if (!base32Bytes(secret)) return null;
    var label = decodeURIComponent(url.pathname.replace(/^\//, ""));
    var issuer = url.searchParams.get("issuer") || "";
    var parts = label.split(":");
    var name = issuer || (parts.length > 1 ? parts[0].trim() : "");
    var account = parts.length > 1 ? parts.slice(1).join(":").trim() : label;
    if (!account) account = name || "Account";
    var period = Number(url.searchParams.get("period")) || 30;
    if (PERIODS.indexOf(period) < 0) period = 30;
    var counter = Number(url.searchParams.get("counter")) || 0;
    return cleanEntry({
      name: name,
      account: account,
      secret: secret,
      type: type,
      period: period,
      counter: Math.max(0, Math.floor(counter))
    });
  }

  function importText(text) {
    var added = 0;
    var parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      parsed = null;
    }
    var list = [];
    if (parsed) {
      if (Array.isArray(parsed)) list = parsed;
      else if (Array.isArray(parsed.entries)) list = parsed.entries;
      else if (Array.isArray(parsed.items)) list = parsed.items;
    } else {
      var lines = text.split(/\r?\n/);
      for (var i = 0; i < lines.length && list.length < 200; i++) {
        var entry = entryFromUri(lines[i]);
        if (entry) list.push(entry);
      }
    }
    for (var j = 0; j < list.length && vault.entries.length < 200; j++) {
      var clean = cleanEntry(list[j]);
      if (!clean) continue;
      var duplicate = false;
      for (var k = 0; k < vault.entries.length; k++) {
        if (vault.entries[k].secret === clean.secret && vault.entries[k].account === clean.account) duplicate = true;
      }
      if (duplicate) continue;
      vault.entries.push(clean);
      added++;
    }
    if (!added) {
      setMsg($("authListErr"), "Nothing importable in that file.");
      return;
    }
    persist().then(function () {
      setView("list");
      setMsg($("authListErr"), added + (added === 1 ? " account imported." : " accounts imported."), true);
    });
  }

  function exportVault() {
    if (!requireUnlocked()) return;
    var payload = {
      app: "LovelyTabs",
      version: 1,
      exported: new Date().toISOString(),
      entries: vault.entries.map(function (e) {
        return {
          name: e.name,
          account: e.account,
          secret: e.secret,
          type: e.type,
          period: e.period,
          counter: e.counter
        };
      })
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "lovelytabs-authenticator.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function ensureQr() {
    if (window.jsQR) return Promise.resolve(window.jsQR);
    if (qrPromise) return qrPromise;
    qrPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "js/qr.js";
      s.onload = function () {
        if (window.jsQR) resolve(window.jsQR);
        else reject(new Error("Decoder unavailable"));
      };
      s.onerror = function () { reject(new Error("Decoder unavailable")); };
      document.head.appendChild(s);
    });
    return qrPromise;
  }

  function imageBitmap(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Image could not be read"));
      };
      img.src = url;
    });
  }

  function decodeImage(file) {
    return imageBitmap(file).then(function (img) {
      if (window.BarcodeDetector) {
        return window.BarcodeDetector.getSupportedFormats().then(function (formats) {
          if (formats.indexOf("qr_code") < 0) return null;
          var detector = new window.BarcodeDetector({ formats: ["qr_code"] });
          return detector.detect(img).then(function (codes) {
            return codes && codes.length ? codes[0].rawValue : null;
          });
        }).catch(function () { return null; });
      }
      return null;
    }).then(function (value) {
      if (value) return value;
      return ensureQr().then(function (jsQR) {
        return imageBitmap(file).then(function (img) {
          var scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
          var w = Math.max(1, Math.round(img.naturalWidth * scale));
          var h = Math.max(1, Math.round(img.naturalHeight * scale));
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, w, h);
          var data = ctx.getImageData(0, 0, w, h);
          var found = jsQR(data.data, w, h);
          return found && found.data ? found.data : null;
        });
      });
    });
  }

  function scanFile(file) {
    setMsg($("authListErr"), "");
    decodeImage(file).then(function (text) {
      if (!text) {
        setMsg($("authListErr"), "No QR code found in that screenshot.");
        return;
      }
      var entry = entryFromUri(text);
      if (!entry) {
        setMsg($("authListErr"), "That QR code is not an authenticator key.");
        return;
      }
      openForm(null);
      $("authName").value = entry.name;
      $("authAccount").value = entry.account;
      $("authKey").value = entry.secret;
      setType(entry.type);
      $("authPeriod").value = String(entry.period);
      $("authCounter").value = String(entry.counter);
      setMsg($("authFormErr"), "QR scanned. Check the details and save.", true);
    }).catch(function () {
      setMsg($("authListErr"), "Could not read that image.");
    });
  }

  function unlockWithPassword() {
    var pass = $("authPass").value;
    if (!pass) {
      setMsg($("authLockErr"), "Enter the password.");
      return;
    }
    loadVault().then(function (ok) {
      if (!ok) return;
      if (!vault.pass) {
        unlocked = true;
        finishUnlock();
        return;
      }
      var salt = fromB64(vault.pass.salt);
      var iter = vault.pass.iter || PBKDF2_ITER;
      hashPassword(pass, salt, iter).then(function (hash) {
        if (hash !== vault.pass.hash) {
          unlocked = false;
          vault.entries = [];
          setMsg($("authLockErr"), "Wrong password.");
          syncLock();
          return;
        }
        unlocked = true;
        $("authPass").value = "";
        $("authLockErr").textContent = "";
        finishUnlock();
      }).catch(function () {
        setMsg($("authLockErr"), "Could not check the password.");
      });
    });
  }

  function finishUnlock() {
    syncLock();
    setView("list");
    updateCodes();
  }

  function savePassword() {
    if (!unlocked) return;
    var p1 = $("authNewPass").value;
    var p2 = $("authNewPass2").value;
    if (p1.length < 4) {
      setMsg($("authSecErr"), "Use at least 4 characters.");
      return;
    }
    if (p1 !== p2) {
      setMsg($("authSecErr"), "The two passwords do not match.");
      return;
    }
    var salt = new Uint8Array(16);
    window.crypto.getRandomValues(salt);
    hashPassword(p1, salt, PBKDF2_ITER).then(function (hash) {
      vault.pass = { salt: toB64(salt), hash: hash, iter: PBKDF2_ITER };
      return persist();
    }).then(function () {
      $("authNewPass").value = "";
      $("authNewPass2").value = "";
      $("authSecErr").textContent = "";
      syncLock();
      setMsg($("authSecErr"), "Password saved.", true);
    }).catch(function () {
      setMsg($("authSecErr"), "Could not save the password.");
    });
  }

  function removePassword() {
    if (!unlocked) return;
    vault.pass = null;
    unlocked = true;
    persist().then(function () {
      syncLock();
      setMsg($("authSecErr"), "Password removed.", true);
    });
  }

  function lockNow() {
    unlocked = false;
    vault = { entries: [], pass: vault.pass };
    syncLock();
    setView("list");
  }

  function eraseAll() {
    if (!window.confirm("Erase every authenticator account and the device key?")) return;
    vault = { entries: [], pass: null };
    unlocked = true;
    window.LT.state.auth = null;
    window.LT.save();
    localStorage.removeItem(KEY_SLOT);
    keyPromise = null;
    lastBlob = "";
    syncLock();
    setView("list");
    setMsg($("authListErr"), "Authenticator erased.", true);
  }

  function bind() {
    $("authOpen") && $("authOpen").addEventListener("click", function () {
      window.LT.openSub(PANEL_ID);
      openPanel();
    });

    $("authAdd").addEventListener("click", function () { openForm(null); });
    $("authCancel").addEventListener("click", function () { setView("list"); });
    $("authSave").addEventListener("click", saveForm);
    $("authDelete").addEventListener("click", deleteEntry);
    $("authUnlock").addEventListener("click", unlockWithPassword);
    $("authPass").addEventListener("keydown", function (e) {
      if (e.key === "Enter") unlockWithPassword();
    });

    $("authType").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-auth-type]");
      if (btn) setType(btn.dataset.authType);
    });

    $("authList").addEventListener("click", function (e) {
      var row = e.target.closest(".auth-item");
      if (!row) return;
      var entry = null;
      for (var j = 0; j < vault.entries.length; j++) {
        if (vault.entries[j].id === row.dataset.id) entry = vault.entries[j];
      }
      if (!entry) return;
      if (e.target.closest(".auth-copy")) {
        copyRow(entry, e.target.closest(".auth-copy"));
        return;
      }
      openForm(entry);
    });

    $("authSecurityBtn").addEventListener("click", function () {
      if (!requireUnlocked()) return;
      setView("security");
    });
    $("authSecBack").addEventListener("click", function () { setView("list"); });
    $("authSavePass").addEventListener("click", savePassword);
    $("authRemovePass").addEventListener("click", removePassword);
    $("authLockNow").addEventListener("click", lockNow);
    $("authLockBtn").addEventListener("click", lockNow);
    $("authErase").addEventListener("click", eraseAll);

    $("authImport").addEventListener("click", function () {
      if (!requireUnlocked()) return;
      $("authImportFile").value = "";
      $("authImportFile").click();
    });
    $("authImportFile").addEventListener("change", function () {
      var file = this.files && this.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { importText(String(reader.result || "")); };
      reader.onerror = function () { setMsg($("authListErr"), "Could not read that file."); };
      reader.readAsText(file);
    });
    $("authExport").addEventListener("click", exportVault);
    $("authScan").addEventListener("click", function () {
      if (!requireUnlocked()) return;
      $("authScanFile").value = "";
      $("authScanFile").click();
    });
    $("authScanFile").addEventListener("change", function () {
      var file = this.files && this.files[0];
      if (file) scanFile(file);
    });
  }

  function boot() {
    panel = $(PANEL_ID);
    if (!panel) return;
    listEl = $("authList");
    emptyEl = $("authEmpty");
    lockEl = $("authLock");
    mainEl = $("authMain");
    formEl = $("authForm");
    securityEl = $("authSecurity");
    toolbarEl = panel.querySelector(".auth-toolbar");
    tpl = $("authItemTpl");

    bind();

    window.LT.ready(function () {
      ready = true;
      if (window.LT.state.auth) {
        if (window.LT.state.auth.hasPass) {
          unlocked = false;
          syncLock();
        } else {
          loadVault().then(function () {
            syncLock();
            renderList();
          });
        }
      } else {
        vault = { entries: [], pass: null };
        unlocked = true;
        syncLock();
        renderList();
      }
      tickTimer = window.setInterval(updateCodes, 1000);
      window.LT.onChange(function () {
        if (!ready) return;
        var blob = window.LT.state.auth ? JSON.stringify(window.LT.state.auth) : "";
        if (blob && blob !== lastBlob && !unlocked) {
          syncLock();
          return;
        }
        syncLock();
      });
    });
  }

  window.LTAuth = {
    open: openPanel,
    updateCodes: updateCodes,
    isUnlocked: function () { return unlocked; },
    back: function () {
      if (view !== "list") {
        setView("list");
        return true;
      }
      return false;
    }
  };

  boot();
})();
