(function () {
  try {
    var query = new URLSearchParams(window.location.search);
    if (query.get("panel") === "1") {
      document.documentElement.setAttribute(
        "data-lt-panel",
        query.get("standalone") === "1" ? "standalone" : "embed"
      );
    }
  } catch (e) {}
  try {
    var saved = JSON.parse(localStorage.getItem("sp") || "{}");
    var theme = saved && saved.theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    if (saved && typeof saved.blur === "number") {
      document.documentElement.style.setProperty("--glass-blur", saved.blur + "px");
    }
    if (saved && typeof saved.dim === "number") {
      document.documentElement.style.setProperty(
        "--dim",
        saved.bg === "color" ? "0" : String(saved.dim / 100)
      );
    }
    if (saved && typeof saved.width === "number") {
      document.documentElement.style.setProperty("--search-w", saved.width + "px");
    }
    if (saved && saved.bg === "color" && saved.color) {
      var c = saved.color;
      var scene = c.type === "gradient"
        ? "linear-gradient(" + (c.angle || 0) + "deg, " + c.c1 + " 0%, " + c.c2 + " 100%)"
        : c.c1;
      document.documentElement.style.setProperty("--scene", scene);
    }
  } catch (e) {}
})();
