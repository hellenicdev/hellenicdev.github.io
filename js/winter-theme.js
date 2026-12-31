/* Lean winter overlay. Auto-off from 16 Jan 2027. ?winter=on|off to force. */
(function () {
  var END = new Date("2027-01-16T00:00:00");
  var KEY = "hellenicdev-winter";

  function flag() {
    try { return new URLSearchParams(location.search).get("winter"); } catch (e) { return null; }
  }
  function stored() {
    try { return sessionStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(v) {
    try { sessionStorage.setItem(KEY, v); } catch (e) {}
  }

  var q = flag();
  if (q === "off") store("off");
  if (q === "on") store("on");
  var on = q === "on" || (q !== "off" && stored() !== "off" && (stored() === "on" || Date.now() < END.getTime()));
  if (!on) return;

  document.documentElement.classList.add("winter-theme");

  var reduce = false;
  try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function start() {
    var header = document.querySelector("header");
    var note = document.createElement("p");
    note.className = "winter-note";
    note.textContent = "Happy Holidays and Happy New Year 2027";
    if (header && header.parentNode) header.parentNode.insertBefore(note, header.nextSibling);
    else document.body.insertBefore(note, document.body.firstChild);

    var canvas = document.createElement("canvas");
    canvas.className = "winter-snow";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    var flakes = [];
    var running = true;
    var wind = 0;

    function fit() {
      var dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(innerWidth * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(reset) {
      var depth = Math.random();
      return {
        x: Math.random() * innerWidth,
        y: reset ? Math.random() * innerHeight : -8,
        r: 0.6 + depth * 2.4,
        vy: 0.25 + depth * 1.15,
        drift: 0.15 + depth * 0.55,
        phase: Math.random() * Math.PI * 2,
        a: 0.18 + depth * 0.55,
        soft: depth < 0.45
      };
    }

    function drawFlake(f) {
      var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.soft ? f.r * 2.2 : f.r);
      g.addColorStop(0, "rgba(255,255,255," + f.a + ")");
      g.addColorStop(0.55, "rgba(236,246,255," + (f.a * 0.45) + ")");
      g.addColorStop(1, "rgba(236,246,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.soft ? f.r * 2.2 : f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      wind += 0.0025;
      var breeze = Math.sin(wind) * 0.35;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        if (!reduce) {
          f.phase += 0.012 + f.drift * 0.01;
          f.y += f.vy;
          f.x += Math.sin(f.phase) * f.drift + breeze * (0.4 + f.r * 0.2);
          if (f.y > innerHeight + 10 || f.x < -12 || f.x > innerWidth + 12) flakes[i] = spawn(false);
        }
        drawFlake(f);
      }
      if (!reduce) requestAnimationFrame(frame);
    }

    fit();
    var count = innerWidth < 768 ? 36 : 70;
    if (reduce) count = 22;
    for (var i = 0; i < count; i++) flakes.push(spawn(true));
    frame();

    addEventListener("resize", function () {
      fit();
      if (reduce) frame();
    });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running && !reduce) frame();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
