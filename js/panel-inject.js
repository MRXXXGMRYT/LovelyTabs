(function () {
  "use strict";

  var HOST_KEY = "__LT_PANEL_HOST__";
  var HOST_ID = "lovelytabs-panel-host";

  function closeHost(host) {
    if (!host) return;
    try {
      host.__ltClose();
    } catch (e) { }
  }

  if (window[HOST_KEY]) {
    closeHost(window[HOST_KEY]);
    return;
  }

  if (window.top !== window) return;

  var token = "";
  try {
    if (window.crypto && window.crypto.randomUUID) token = window.crypto.randomUUID();
  } catch (e) { }
  if (!token) token = String(Date.now()) + "-" + String(Math.random()).slice(2);

  var previousFocus = document.activeElement;
  var host = document.createElement("div");
  host.id = HOST_ID;
  host.setAttribute("role", "dialog");
  host.setAttribute("aria-modal", "true");
  host.setAttribute("aria-label", "LovelyTabs settings");
  var hostStyle = {
    display: "block",
    position: "fixed",
    inset: "0",
    width: "auto",
    height: "auto",
    margin: "0",
    padding: "0",
    border: "0",
    background: "transparent",
    "pointer-events": "none",
    transform: "none",
    visibility: "visible",
    opacity: "1",
    filter: "none",
    "clip-path": "none",
    "z-index": "2147483647"
  };
  Object.keys(hostStyle).forEach(function (name) {
    try { host.style.setProperty(name, hostStyle[name], "important"); } catch (e) { }
  });

  var shadow;
  try {
    shadow = host.attachShadow({ mode: "closed" });
  } catch (e) {
    return;
  }

  var style = document.createElement("style");
  style.textContent = [
    ":host{all:initial;}",
    ".wrap{position:fixed;inset:0;z-index:2147483646;pointer-events:none;}",
    ".veil{position:absolute;inset:0;background:transparent;pointer-events:auto;animation:lt-fade 160ms ease both;}",
    ".frame{position:absolute;top:0;right:0;width:min(360px,100vw);height:100%;border:0;margin:0;padding:0;background:transparent;pointer-events:auto;color-scheme:normal;backdrop-filter:blur(28px) saturate(145%);-webkit-backdrop-filter:blur(28px) saturate(145%);animation:lt-slide 220ms cubic-bezier(0.2,0.8,0.2,1) both;}",
    "@keyframes lt-fade{from{opacity:0}to{opacity:1}}",
    "@keyframes lt-slide{from{transform:translateX(12px);opacity:0}to{transform:none;opacity:1}}",
    "@media (prefers-reduced-motion: reduce){.veil,.frame{animation:none;}}"
  ].join("");

  var wrap = document.createElement("div");
  wrap.className = "wrap";

  var veil = document.createElement("div");
  veil.className = "veil";
  veil.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    e.stopPropagation();
    close();
  });

  var frame = document.createElement("iframe");
  frame.className = "frame";
  frame.title = "LovelyTabs settings";
  frame.setAttribute("allow", "clipboard-read; clipboard-write");
  var params = ["panel=1", "token=" + encodeURIComponent(token)];
  var origin = "";
  try {
    if (location.origin && location.origin !== "null") origin = location.origin;
  } catch (e) { }
  if (origin) params.push("site=" + encodeURIComponent(origin));
  frame.src = chrome.runtime.getURL("newtab.html?" + params.join("&"));

  wrap.appendChild(veil);
  wrap.appendChild(frame);
  shadow.appendChild(style);
  shadow.appendChild(wrap);

  function close() {
    window.removeEventListener("message", onMessage, false);
    window.removeEventListener("keydown", onKeyDown, true);
    frame.removeAttribute("src");
    if (host.parentNode) host.parentNode.removeChild(host);
    if (window[HOST_KEY] === host) delete window[HOST_KEY];
    var focus = previousFocus;
    previousFocus = null;
    if (focus && focus.focus) {
      try { focus.focus({ preventScroll: true }); } catch (e) { }
    }
  }

  function onMessage(e) {
    if (!e || e.source !== frame.contentWindow) return;
    var data = e.data;
    if (!data || data.type !== "lt-panel-close" || data.token !== token) return;
    close();
  }

  function onKeyDown(e) {
    if (e.key !== "Escape") return;
    e.preventDefault();
    close();
  }

  host.__ltClose = close;
  window[HOST_KEY] = host;

  window.addEventListener("message", onMessage, false);
  window.addEventListener("keydown", onKeyDown, true);

  (document.documentElement || document.body).appendChild(host);
  frame.addEventListener("load", function () {
    try { frame.focus(); } catch (e) { }
  });
})();
