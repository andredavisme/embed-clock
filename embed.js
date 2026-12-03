(function () {
  var s = document.currentScript;
  var base = s.src.replace(/embed\.js.*$/, "");
  var mode = s.getAttribute("data-mode") || "synced";
  var tz = s.getAttribute("data-tz");

  if (mode === "synced") {
    // Always loads the live app from GitHub Pages, so it stays in sync.
    var f = document.createElement("iframe");
    f.src = base + "index.html" + (tz ? "?tz=" + encodeURIComponent(tz) : "");
    f.style.cssText = "width:100%;height:160px;border:0";
    s.parentNode.insertBefore(f, s);
    return;
  }

  // Standalone: a pinned copy that runs independently and can drift out of sync.
  var PINNED_VERSION = "1.0.0";
  var box = document.createElement("div");
  box.style.cssText = "background:#111;color:#0f0;padding:16px;text-align:center;font-family:system-ui";
  var time = document.createElement("div");
  time.style.cssText = "font-size:3rem";
  var sel = document.createElement("select");
  var zones = (Intl.supportedValuesOf ? Intl.supportedValuesOf("timeZone") : ["America/New_York", "UTC"]);
  zones.forEach(function (z) { var o = new Option(z, z); sel.add(o); });
  tz = tz || "America/New_York";
  sel.value = tz;
  sel.onchange = function () { tz = sel.value; tick(); };
  var note = document.createElement("div");
  note.style.cssText = "opacity:.6;font-size:.8rem";
  note.textContent = "standalone copy v" + PINNED_VERSION + " (pinned, not synced)";
  box.append(time, sel, note);
  s.parentNode.insertBefore(box, s);
  function tick() { time.textContent = new Date().toLocaleTimeString([], { timeZone: tz }); }
  tick(); setInterval(tick, 1000);
})();
