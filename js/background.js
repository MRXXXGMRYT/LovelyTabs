(function () {
  "use strict";

  var isFirefox = typeof browser !== "undefined" && Boolean(
    browser && browser.runtime && typeof browser.runtime.getBrowserInfo === "function"
  );
  var api = isFirefox ? browser : chrome;

  var PANEL_URL = "newtab.html?panel=1&standalone=1";
  var SCRIPT_ID = "lt-global-effects";
  var CSS_REV_KEY = "ltGlobalCssRev";
  var FONT_SESSION_KEY = "ltGlobalFontTabs";
  var FONT_DB = "lovelytabs-global";
  var FONT_STORE = "kv";
  var FONT_CSS_KEY = "fontCss";
  var MEDIA_DB = "lovelytabs-media";
  var MEDIA_STORE = "media";
  var FONT_STACK = "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif";
  var MAX_FONT_CSS = 7000000;

  var mediaDbPromise = null;
  var globalDbPromise = null;
  var syncTimer = 0;
  var syncWantTabs = false;
  var fontSyncRunning = false;
  var fontSyncAgain = false;
  var bootPromise = null;
  var cssRevPromise = null;
  var regChain = Promise.resolve();

  function originOf(url) {
    try {
      var u = new URL(url);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      return u.origin.toLowerCase();
    } catch (e) {
      return "";
    }
  }

  function isWebUrl(url) {
    return Boolean(originOf(url));
  }

  function isWebStore(url) {
    try {
      var u = new URL(url);
      if (u.hostname === "chromewebstore.google.com") return true;
      return u.hostname === "chrome.google.com" && /^\/webstore(?:\/|$)/i.test(u.pathname);
    } catch (e) {
      return false;
    }
  }

  function normalizeOrigin(value) {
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

  function normalizeGlobal(raw) {
    var g = raw && typeof raw === "object" ? raw : {};
    var out = {
      font: Boolean(g.font),
      cursor: Boolean(g.cursor),
      oneko: Boolean(g.oneko),
      sites: []
    };
    var list = Array.isArray(g.sites) ? g.sites : [];
    var seen = Object.create(null);
    for (var i = 0; i < list.length && out.sites.length < 500; i++) {
      var row = list[i];
      if (!row || typeof row !== "object") continue;
      var origin = normalizeOrigin(row.origin);
      if (!origin || seen[origin]) continue;
      seen[origin] = true;
      out.sites.push({
        origin: origin,
        mode: row.mode === "block" ? "block" : "allow"
      });
    }
    return out;
  }

  function siteMode(globalState, origin) {
    for (var i = 0; i < globalState.sites.length; i++) {
      if (globalState.sites[i].origin === origin) return globalState.sites[i].mode;
    }
    return "";
  }

  function effectsFor(globalState, origin) {
    var mode = siteMode(globalState, origin);
    if (mode === "allow") return { font: true, cursor: true, oneko: true, mode: mode };
    if (mode === "block") return { font: false, cursor: false, oneko: false, mode: mode };
    return {
      font: globalState.font,
      cursor: globalState.cursor,
      oneko: globalState.oneko,
      mode: ""
    };
  }

  function matchPatternFor(origin) {
    try {
      var u = new URL(origin);
      return u.protocol + "//" + u.hostname + "/*";
    } catch (e) {
      return "";
    }
  }

  function getState() {
    return api.storage.local.get(null).then(function (state) {
      return state && typeof state === "object" ? state : {};
    }).catch(function () {
      return {};
    });
  }

  function hasAllSites() {
    return api.permissions.contains({ origins: ["<all_urls>"] }).catch(function () {
      return false;
    });
  }

  function openStandalone() {
    api.tabs.create({ url: api.runtime.getURL(PANEL_URL) }).catch(function () { });
  }

  function openMediaDb() {
    if (mediaDbPromise) return mediaDbPromise;
    mediaDbPromise = new Promise(function (resolve, reject) {
      var req;
      try {
        req = indexedDB.open(MEDIA_DB, 1);
      } catch (e) {
        reject(e);
        return;
      }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(MEDIA_STORE)) db.createObjectStore(MEDIA_STORE);
      };
      req.onsuccess = function () {
        var db = req.result;
        db.onversionchange = function () {
          db.close();
          mediaDbPromise = null;
        };
        resolve(db);
      };
      req.onerror = function () { reject(req.error || new Error("media db")); };
      req.onblocked = function () { reject(new Error("media db blocked")); };
    }).catch(function (err) {
      mediaDbPromise = null;
      throw err;
    });
    return mediaDbPromise;
  }

  function readMedia(slot) {
    return openMediaDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(MEDIA_STORE, "readonly");
        var req = tx.objectStore(MEDIA_STORE).get(slot);
        tx.oncomplete = function () { resolve(req.result || null); };
        tx.onerror = function () { reject(tx.error || new Error("media read")); };
        tx.onabort = function () { reject(tx.error || new Error("media abort")); };
      });
    }).catch(function () {
      return null;
    });
  }

  function openGlobalDb() {
    if (globalDbPromise) return globalDbPromise;
    globalDbPromise = new Promise(function (resolve, reject) {
      var req;
      try {
        req = indexedDB.open(FONT_DB, 1);
      } catch (e) {
        reject(e);
        return;
      }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(FONT_STORE)) db.createObjectStore(FONT_STORE);
      };
      req.onsuccess = function () {
        var db = req.result;
        db.onversionchange = function () {
          db.close();
          globalDbPromise = null;
        };
        resolve(db);
      };
      req.onerror = function () { reject(req.error || new Error("global db")); };
      req.onblocked = function () { reject(new Error("global db blocked")); };
    }).catch(function (err) {
      globalDbPromise = null;
      throw err;
    });
    return globalDbPromise;
  }

  function kvGet(key) {
    return openGlobalDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(FONT_STORE, "readonly");
        var req = tx.objectStore(FONT_STORE).get(key);
        tx.oncomplete = function () { resolve(req.result); };
        tx.onerror = function () { reject(tx.error || new Error("kv read")); };
        tx.onabort = function () { reject(tx.error || new Error("kv abort")); };
      });
    }).catch(function () {
      return null;
    });
  }

  function kvSet(key, value) {
    return openGlobalDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(FONT_STORE, "readwrite");
        tx.objectStore(FONT_STORE).put(value, key);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error || new Error("kv write")); };
        tx.onabort = function () { reject(tx.error || new Error("kv abort")); };
      });
    }).catch(function () {
      return false;
    });
  }

  function blobToDataUrl(blob) {
    if (!blob || typeof blob.arrayBuffer !== "function") return Promise.resolve("");
    return blob.arrayBuffer().then(function (buffer) {
      var bytes = new Uint8Array(buffer);
      var binary = "";
      var chunk = 0x8000;
      for (var i = 0; i < bytes.length; i += chunk) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      }
      return "data:" + (blob.type || "application/octet-stream") + ";base64," + btoa(binary);
    }).catch(function () {
      return "";
    });
  }

  function fontFormat(rec) {
    var type = String((rec && (rec.type || (rec.blob && rec.blob.type))) || "").toLowerCase();
    var name = String((rec && rec.name) || "").toLowerCase();
    if (/woff2/.test(type) || /\.woff2$/.test(name)) return "woff2";
    if (/woff/.test(type) || /\.woff$/.test(name)) return "woff";
    if (/opentype|otf/.test(type) || /\.otf$/.test(name)) return "opentype";
    if (/ttf|truetype/.test(type) || /\.ttf$/.test(name)) return "truetype";
    return "";
  }

  function buildFontCss(rec) {
    if (!rec || !rec.blob) return Promise.resolve(null);
    return blobToDataUrl(rec.blob).then(function (url) {
      if (!url) return null;
      var fmt = fontFormat(rec);
      var format = fmt ? ' format("' + fmt + '")' : "";
      var iconSafe = [
        ":not(i)",
        ":not(svg)",
        ":not(svg *)",
        ":not([class*=\"icon\" i])",
        ":not([class*=\"fa-\" i])",
        ":not([class*=\"glyphicon\" i])",
        ":not([class*=\"codicon\" i])",
        ":not([class*=\"octicon\" i])",
        ":not([class*=\"bi-\" i])",
        ":not([class*=\"mdi-\" i])",
        ":not([class*=\"lucide\" i])",
        ":not([data-icon])",
        ":not([data-lt-icon])",
        ":not(code)",
        ":not(pre)",
        ":not(kbd)",
        ":not(samp)",
        ":not(tt)"
      ].join("");
      var css = '@font-face{font-family:"LovelyTabs Global";src:url("' + url + '")' + format + ';font-display:swap;}\n' +
        "html,body{font-family:\"LovelyTabs Global\"," + FONT_STACK + " !important;}\n" +
        "html body " + iconSafe + "{font-family:\"LovelyTabs Global\"," + FONT_STACK + " !important;}";
      if (css.length > MAX_FONT_CSS) return null;
      return {
        css: css,
        rev: String(rec.at || rec.size || 0) + ":" + String(rec.name || "")
      };
    });
  }

  function readFontSession() {
    return api.storage.session.get(FONT_SESSION_KEY).then(function (data) {
      var value = data && data[FONT_SESSION_KEY];
      return {
        rev: value && typeof value.rev === "string" ? value.rev : "",
        tabs: value && Array.isArray(value.tabs) ? value.tabs.filter(function (id) {
          return typeof id === "number";
        }) : []
      };
    }).catch(function () {
      return { rev: "", tabs: [] };
    });
  }

  function writeFontSession(value) {
    return api.storage.session.set({ [FONT_SESSION_KEY]: value }).catch(function () { });
  }

  function insertFont(tabId, css) {
    return api.scripting.insertCSS({
      target: { tabId: tabId, allFrames: false },
      css: css,
      origin: "USER"
    }).then(function () {
      return true;
    }).catch(function () {
      return false;
    });
  }

  function removeFont(tabId, css) {
    if (!css) return Promise.resolve();
    return api.scripting.removeCSS({
      target: { tabId: tabId, allFrames: false },
      css: css,
      origin: "USER"
    }).catch(function () { });
  }

  function syncFontsOnce() {
    return Promise.all([getState(), readFontSession(), readMedia("font"), hasAllSites()]).then(function (rows) {
      var state = rows[0];
      var session = rows[1];
      var rec = rows[2];
      var granted = rows[3];
      return buildFontCss(rec).then(function (font) {
        var nextCss = granted && font ? font.css : "";
        var nextRev = granted && font ? font.rev : "";
        var oldCss = "";
        var clearOld = function () {
          if (!session.tabs.length) return Promise.resolve();
          return kvGet(FONT_CSS_KEY).then(function (stored) {
            oldCss = typeof stored === "string" ? stored : "";
            return Promise.all(session.tabs.map(function (tabId) {
              return removeFont(tabId, oldCss);
            }));
          }).then(function () {
            session.tabs = [];
          });
        };
        var prepare = Promise.resolve();
        if (session.rev !== nextRev) {
          prepare = clearOld().then(function () {
            session.rev = nextRev;
            return kvSet(FONT_CSS_KEY, nextCss);
          });
        } else if (!nextCss) {
          prepare = clearOld().then(function () {
            session.rev = "";
            return kvSet(FONT_CSS_KEY, "");
          });
        }
        return prepare.then(function () {
          if (!nextCss) {
            return writeFontSession(session);
          }
          return api.tabs.query({}).then(function (tabs) {
            var globalState = normalizeGlobal(state.global);
            var eligible = [];
            for (var i = 0; i < tabs.length; i++) {
              var tab = tabs[i];
              var origin = originOf(tab.url);
              if (!origin || !tab.id || isWebStore(tab.url)) continue;
              if (effectsFor(globalState, origin).font) eligible.push(tab.id);
            }
            var eligibleMap = Object.create(null);
            for (var e = 0; e < eligible.length; e++) eligibleMap[eligible[e]] = true;
            var appliedMap = Object.create(null);
            for (var a = 0; a < session.tabs.length; a++) appliedMap[session.tabs[a]] = true;

            var removals = session.tabs.filter(function (id) {
              return !eligibleMap[id];
            }).map(function (id) {
              delete appliedMap[id];
              return removeFont(id, nextCss);
            });
            var additions = eligible.filter(function (id) {
              return !appliedMap[id];
            }).map(function (id) {
              return insertFont(id, nextCss).then(function (ok) {
                if (ok) appliedMap[id] = true;
              });
            });
            return Promise.all(removals.concat(additions)).then(function () {
              session.tabs = Object.keys(appliedMap).map(function (id) {
                return Number(id);
              });
              return writeFontSession(session);
            });
          });
        });
      });
    }).catch(function () { });
  }

  function syncFonts() {
    if (fontSyncRunning) {
      fontSyncAgain = true;
      return Promise.resolve();
    }
    fontSyncRunning = true;
    var chain = Promise.resolve();
    var run = function () {
      chain = chain.then(function () {
        fontSyncAgain = false;
        return syncFontsOnce();
      }).then(function () {
        if (fontSyncAgain) return run();
      });
    };
    run();
    return chain.catch(function () { }).then(function () {
      fontSyncRunning = false;
    });
  }

  function readCssRev() {
    if (!api.storage || !api.storage.session) return Promise.resolve("");
    return api.storage.session.get(CSS_REV_KEY).then(function (value) {
      return value && typeof value[CSS_REV_KEY] === "string" ? value[CSS_REV_KEY] : "";
    }).catch(function () {
      return "";
    });
  }

  function cssRev() {
    if (!cssRevPromise) {
      cssRevPromise = fetch(api.runtime.getURL("css/global.css")).then(function (res) {
        return res.text();
      }).then(function (text) {
        if (!text) throw new Error("empty css");
        var hash = 2166136261;
        for (var i = 0; i < text.length; i++) {
          hash ^= text.charCodeAt(i);
          hash = Math.imul(hash, 16777619) >>> 0;
        }
        return text.length + "-" + hash.toString(36);
      }).catch(function () {
        cssRevPromise = null;
        return "v" + api.runtime.getManifest().version;
      });
    }
    return cssRevPromise;
  }

  function syncRegistration() {
    var run = regChain.then(function () {
      return syncRegistrationOnce();
    });
    regChain = run.catch(function () {
      return false;
    });
    return run;
  }

  function syncRegistrationOnce() {
    return Promise.all([getState(), hasAllSites()]).then(function (rows) {
      var state = rows[0];
      var granted = rows[1];
      var globalState = normalizeGlobal(state.global);
      var hasAllow = globalState.sites.some(function (site) {
        return site.mode === "allow";
      });
      var needsScripts = globalState.cursor || globalState.oneko || hasAllow;
      if (!granted || !needsScripts) {
        return api.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] }).catch(function () { }).then(function () {
          return false;
        });
      }
      var matches = [];
      if (globalState.cursor || globalState.oneko) {
        matches.push("<all_urls>");
      } else if (hasAllow) {
        globalState.sites.forEach(function (site) {
          if (site.mode !== "allow") return;
          var pattern = matchPatternFor(site.origin);
          if (pattern && matches.indexOf(pattern) < 0) matches.push(pattern);
        });
      }
      if (!matches.length) {
        return api.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] }).catch(function () { }).then(function () {
          return false;
        });
      }
      var registration = {
        id: SCRIPT_ID,
        matches: matches,
        js: ["js/global.js", "js/oneko.js"],
        css: ["css/global.css"],
        runAt: "document_idle",
        allFrames: false,
        persistAcrossSessions: true,
        world: "ISOLATED"
      };
      return Promise.all([cssRev(), readCssRev()]).then(function (revs) {
        var rev = revs[0];
        var stale = Boolean(rev) && revs[1] !== rev;
        return api.scripting.getRegisteredContentScripts({ ids: [SCRIPT_ID] }).then(function (existing) {
          if (existing && existing.length && !stale) {
            return api.scripting.updateContentScripts([registration]).then(function () {
              return false;
            });
          }
          var chain = Promise.resolve();
          if (existing && existing.length) {
            chain = api.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] }).catch(function () { });
          }
          return chain.then(function () {
            return api.scripting.registerContentScripts([registration]);
          }).then(function () {
            if (!rev) return true;
            return api.storage.session.set({ [CSS_REV_KEY]: rev }).catch(function () { }).then(function () {
              return true;
            });
          });
        });
      }).catch(function () {
        return false;
      });
    }).catch(function () {
      return false;
    });
  }

  function pingTab(tabId) {
    return api.tabs.sendMessage(tabId, { type: "lt-global:ping" }).then(function (res) {
      return Boolean(res && res.ok);
    }).catch(function () {
      return false;
    });
  }

  function injectGlobal(tabId) {
    return api.scripting.insertCSS({
      target: { tabId: tabId, allFrames: false },
      files: ["css/global.css"]
    }).catch(function () { }).then(function () {
      return api.scripting.executeScript({
        target: { tabId: tabId, allFrames: false },
        files: ["js/global.js", "js/oneko.js"]
      });
    }).catch(function () { });
  }

  function syncOpenTabs() {
    return Promise.all([getState(), hasAllSites()]).then(function (rows) {
      var state = rows[0];
      var granted = rows[1];
      var globalState = normalizeGlobal(state.global);
      var hasCursorAsset = Boolean(state.assets && state.assets.cursor);
      var jobs = [];
      return api.tabs.query({}).then(function (tabs) {
        tabs.forEach(function (tab) {
          if (!tab.id) return;
          var origin = originOf(tab.url);
          if (!origin || isWebStore(tab.url)) return;
          var effects = effectsFor(globalState, origin);
          var needs = Boolean((effects.cursor && hasCursorAsset) || effects.oneko);
          jobs.push(pingTab(tab.id).then(function (alive) {
            if (alive) {
              return api.tabs.sendMessage(tab.id, { type: "lt-global:update" }).catch(function () { });
            }
            if (!needs || !granted) return;
            return injectGlobal(tab.id);
          }));
        });
        return Promise.all(jobs);
      });
    }).catch(function () { });
  }

  function scheduleSync(withTabs) {
    if (withTabs) syncWantTabs = true;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncTimer = 0;
      var wantTabs = syncWantTabs;
      syncWantTabs = false;
      syncRegistration().then(function (refreshed) {
        return syncFonts().then(function () {
          if (wantTabs || refreshed) return syncOpenTabs();
        });
      }).catch(function () { });
    }, 180);
  }

  function bootstrap(full) {
    if (bootPromise && !full) return bootPromise;
    bootPromise = Promise.all([syncRegistration(), syncFonts()]).then(function (rows) {
      if (full || rows[0]) return syncOpenTabs();
    }).catch(function () { });
    return bootPromise;
  }

  function getGlobalConfig() {
    return Promise.all([getState(), hasAllSites(), readMedia("cursor"), readMedia("cat")]).then(function (rows) {
      var state = rows[0];
      var granted = rows[1];
      var cursorRec = rows[2];
      var catRec = rows[3];
      var cat = state.cat && typeof state.cat === "object" ? state.cat : {};
      var cursor = state.cursor && typeof state.cursor === "object" ? state.cursor : {};
      var needCursor = Boolean(cursorRec && cursorRec.blob);
      var needCat = Boolean(cat.custom && catRec && catRec.blob);
      return Promise.all([
        needCursor ? blobToDataUrl(cursorRec && cursorRec.blob) : Promise.resolve(""),
        needCat ? blobToDataUrl(catRec && catRec.blob) : Promise.resolve("")
      ]).then(function (assets) {
        return {
          global: normalizeGlobal(state.global),
          granted: Boolean(granted),
          cat: cat,
          cursor: { custom: Boolean(cursor.custom), animated: cursor.animated !== false },
          cursorUrl: assets[0] || "",
          catSprite: assets[1] || "",
          skinBase: api.runtime.getURL("assets/oneko/")
        };
      });
    }).catch(function () {
      return null;
    });
  }

  function openPanelInTab(tab) {
    if (isFirefox) {
      openStandalone();
      return;
    }
    if (!tab || !tab.id) {
      openStandalone();
      return;
    }
    var tabId = tab.id;
    function fallback() {
      if (!isWebUrl(tab.url) || isWebStore(tab.url)) {
        openStandalone();
        return;
      }
      api.scripting.executeScript({
        target: { tabId: tabId, allFrames: false },
        files: ["js/panel-inject.js"]
      }).catch(function () {
        openStandalone();
      });
    }
    api.tabs.sendMessage(tabId, { type: "lt-open-panel" }).then(function (response) {
      if (response && response.ok) return;
      fallback();
    }).catch(fallback);
  }

  api.action.onClicked.addListener(openPanelInTab);

  api.runtime.onMessage.addListener(function (message, sender, sendResponse) {
    if (!message || typeof message !== "object") return;
    if (message.type === "lt-global:config") {
      var site = originOf(sender && (sender.url || (sender.tab && sender.tab.url)));
      getGlobalConfig().then(function (config) {
        if (!config) {
          sendResponse(null);
          return;
        }
        config.site = site;
        config.effects = config.granted
          ? effectsFor(config.global, site)
          : { font: false, cursor: false, oneko: false, mode: "" };
        sendResponse(config);
      }).catch(function () {
        sendResponse(null);
      });
      return true;
    }
    if (message.type === "lt-sync") {
      scheduleSync(true);
      sendResponse({ ok: true });
      return;
    }
    if (message.type === "lt-open-standalone") {
      openStandalone();
      sendResponse({ ok: true });
      return;
    }
    return;
  });

  api.storage.onChanged.addListener(function (changes, area) {
    if (area !== "local") return;
    if (!changes.global && !changes.assets && !changes.cat && !changes.cursor) return;
    scheduleSync(true);
  });

  api.permissions.onAdded.addListener(function () {
    scheduleSync(true);
  });

  api.permissions.onRemoved.addListener(function () {
    syncOpenTabs().then(function () {
      return api.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] }).catch(function () { });
    }).then(function () {
      syncFonts();
    }).catch(function () { });
  });

  api.tabs.onUpdated.addListener(function (tabId, info) {
    if (info.status === "loading" && info.url) {
      readFontSession().then(function (session) {
        if (session.tabs.indexOf(tabId) < 0) return;
        session.tabs = session.tabs.filter(function (id) { return id !== tabId; });
        return writeFontSession(session);
      }).catch(function () { });
    }
    if (info.status === "complete") scheduleSync(true);
  });

  api.tabs.onRemoved.addListener(function (tabId) {
    readFontSession().then(function (session) {
      if (session.tabs.indexOf(tabId) < 0) return;
      session.tabs = session.tabs.filter(function (id) { return id !== tabId; });
      return writeFontSession(session);
    }).catch(function () { });
  });

  if (api.tabs.onReplaced) {
    api.tabs.onReplaced.addListener(function (addedTabId, removedTabId) {
      readFontSession().then(function (session) {
        if (session.tabs.indexOf(removedTabId) < 0) return;
        session.tabs = session.tabs.filter(function (id) { return id !== removedTabId; });
        return writeFontSession(session);
      }).catch(function () { });
      scheduleSync(true);
    });
  }

  api.runtime.onInstalled.addListener(function () {
    bootstrap(true);
  });

  api.runtime.onStartup.addListener(function () {
    bootstrap(true);
  });

  bootstrap(false);
})();
