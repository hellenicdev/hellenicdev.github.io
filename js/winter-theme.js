/* Seasonal winter / Christmas overlay for the main HellenicDev pages.
   Auto-disables after 16 Jan 2027. Force with ?winter=on or ?winter=off. */
(function () {
  var SEASON_END = new Date("2027-01-16T00:00:00");
  var NEW_YEAR = new Date("2027-01-01T00:00:00");
  var STORAGE_KEY = "hellenicdev-winter";

  function queryFlag() {
    try {
      return new URLSearchParams(window.location.search).get("winter");
    } catch (e) {
      return null;
    }
  }

  function storedFlag() {
    try {
      return sessionStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStored(value) {
    try {
      if (value) sessionStorage.setItem(STORAGE_KEY, value);
      else sessionStorage.removeItem(STORAGE_KEY);
    } catch (e) { /* private mode */ }
  }

  function isEnabled() {
    var q = queryFlag();
    if (q === "off") {
      setStored("off");
      return false;
    }
    if (q === "on") {
      setStored("on");
      return true;
    }
    var stored = storedFlag();
    if (stored === "off") return false;
    if (stored === "on") return true;
    return Date.now() < SEASON_END.getTime();
  }

  if (!isEnabled()) return;

  document.documentElement.classList.add("winter-theme");

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* ignore */ }

  var finePointer = false;
  try {
    finePointer = window.matchMedia("(pointer: fine)").matches;
  } catch (e) { /* ignore */ }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html) node.innerHTML = html;
    return node;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function greetingCopy(now) {
    if (now >= NEW_YEAR) {
      return {
        kicker: "Happy New Year 2027",
        title: "Happy Holidays & Happy New Year",
        body: "Wishing you a bright, snowy start to 2027 from HellenicDev."
      };
    }
    return {
      kicker: "Winter at HellenicDev",
      title: "Happy Holidays & Happy New Year 2027",
      body: "Snow is falling, the lights are on, and a new year is almost here."
    };
  }

  function countdownParts(now) {
    var diff = NEW_YEAR.getTime() - now.getTime();
    if (diff <= 0) return null;
    var sec = Math.floor(diff / 1000);
    return {
      days: Math.floor(sec / 86400),
      hours: Math.floor((sec % 86400) / 3600),
      minutes: Math.floor((sec % 3600) / 60),
      seconds: sec % 60
    };
  }

  function renderCountdown(root, now) {
    var parts = countdownParts(now);
    if (!parts) {
      root.innerHTML = "<span><b>2027</b><small>Happy New Year</small></span>";
      return;
    }
    root.innerHTML =
      "<span><b>" + parts.days + "</b><small>Days</small></span>" +
      "<span><b>" + pad(parts.hours) + "</b><small>Hours</small></span>" +
      "<span><b>" + pad(parts.minutes) + "</b><small>Mins</small></span>" +
      "<span><b>" + pad(parts.seconds) + "</b><small>Secs</small></span>";
  }

  function treeMarkup() {
    return (
      '<div class="winter-tree" aria-hidden="true">' +
        '<svg viewBox="0 0 92 118" role="presentation">' +
          '<polygon points="46,6 78,52 14,52" fill="#1f8a4c"/>' +
          '<polygon points="46,28 84,78 8,78" fill="#187a42"/>' +
          '<polygon points="46,50 88,104 4,104" fill="#146b39"/>' +
          '<rect x="40" y="102" width="12" height="14" rx="2" fill="#7a4a22"/>' +
          '<polygon points="46,2 49,10 57,10 51,15 53,23 46,18 39,23 41,15 35,10 43,10" fill="#f5c451"/>' +
          '<circle class="ornament" cx="34" cy="46" r="4" fill="#e23b4a"/>' +
          '<circle class="ornament" cx="56" cy="50" r="4" fill="#38bdf8"/>' +
          '<circle class="ornament" cx="28" cy="72" r="4.2" fill="#f5c451"/>' +
          '<circle class="ornament" cx="62" cy="74" r="4.2" fill="#e23b4a"/>' +
          '<circle class="ornament" cx="46" cy="68" r="3.6" fill="#f4fbff"/>' +
          '<circle class="ornament" cx="24" cy="94" r="4.4" fill="#38bdf8"/>' +
          '<circle class="ornament" cx="68" cy="96" r="4.4" fill="#f5c451"/>' +
          '<circle class="ornament" cx="46" cy="90" r="4" fill="#e23b4a"/>' +
        "</svg>" +
      "</div>"
    );
  }

  function sleighMarkup() {
    return (
        '<svg viewBox="0 0 220 80" role="presentation">' +
        '<g fill="#c9843a">' +
          '<ellipse cx="28" cy="34" rx="13" ry="9"/>' +
          '<ellipse cx="58" cy="32" rx="13" ry="9"/>' +
          '<circle cx="20" cy="28" r="6"/>' +
          '<circle cx="50" cy="26" r="6"/>' +
        "</g>" +
        '<path d="M16 22l-3-10 7 5 3-9 3 9" fill="#e23b4a"/>' +
        '<circle cx="18" cy="27" r="1.3" fill="#1a1a1a"/>' +
        '<circle cx="48" cy="25" r="1.3" fill="#1a1a1a"/>' +
        '<path d="M70 46h78l14 12H82z" fill="#c81e2a"/>' +
        '<path d="M84 58c10 12 58 12 72 0" stroke="#f5c451" stroke-width="3.5" fill="none"/>' +
        '<circle cx="108" cy="38" r="9" fill="#f2c7a0"/>' +
        '<path d="M98 34c3-12 20-12 22 0v4H98z" fill="#e23b4a"/>' +
        '<circle cx="105" cy="38" r="1.3" fill="#1a1a1a"/>' +
        '<circle cx="112" cy="38" r="1.3" fill="#1a1a1a"/>' +
        '<path d="M104 43c3 3 8 3 11 0" stroke="#9a3412" fill="none"/>' +
        '<rect x="122" y="34" width="18" height="13" rx="2" fill="#1f8a4c"/>' +
        '<path d="M78 46 L58 34 M80 50 L30 36" stroke="#f5c451" stroke-width="1.6"/>' +
      "</svg>"
    );
  }

  function injectChrome() {
    var lights = el("div", "winter-lights");
    lights.setAttribute("aria-hidden", "true");
    var colors = ["#e23b4a", "#f5c451", "#38bdf8", "#34d399", "#f472b6", "#f4fbff"];
    var count = window.innerWidth < 768 ? 12 : 22;
    for (var i = 0; i < count; i++) {
      var bulb = el("span", "winter-bulb");
      bulb.style.setProperty("--i", String(i));
      bulb.style.setProperty("--bulb", colors[i % colors.length]);
      lights.appendChild(bulb);
    }
    document.body.appendChild(lights);

    var snow = el("canvas", "winter-snow-canvas");
    snow.setAttribute("aria-hidden", "true");
    document.body.appendChild(snow);

    var fx = el("canvas", "winter-fx-canvas");
    fx.setAttribute("aria-hidden", "true");
    document.body.appendChild(fx);

    var pile = el("div", "winter-pile");
    pile.setAttribute("aria-hidden", "true");
    document.body.appendChild(pile);

    var sleigh = el("div", "winter-sleigh", sleighMarkup());
    sleigh.setAttribute("aria-hidden", "true");
    document.body.appendChild(sleigh);

    if (finePointer && !reduceMotion) {
      var trail = el("div", "winter-trail");
      trail.setAttribute("aria-hidden", "true");
      document.body.appendChild(trail);
      bindTrail(trail);
    }

    return { snow: snow, fx: fx, sleigh: sleigh };
  }

  function injectBanner() {
    var copy = greetingCopy(new Date());
    var banner = el("aside", "winter-banner");
    banner.setAttribute("aria-label", "Holiday greeting");
    banner.innerHTML =
      '<p class="winter-kicker"></p>' +
      '<p class="winter-title"></p>' +
      "<p class=\"winter-body\"></p>" +
      '<div class="winter-countdown" aria-live="polite"></div>';
    banner.querySelector(".winter-kicker").textContent = copy.kicker;
    banner.querySelector(".winter-title").textContent = copy.title;
    banner.querySelector(".winter-body").textContent = copy.body;

    var header = document.querySelector("header");
    var main = document.querySelector("main");
    if (header && header.parentNode) {
      header.parentNode.insertBefore(banner, header.nextSibling);
      if (document.querySelector(".logo") || header.querySelector("picture")) {
        header.insertAdjacentHTML("afterbegin", treeMarkup());
      }
    } else if (main && main.parentNode) {
      main.parentNode.insertBefore(banner, main);
    } else {
      document.body.insertBefore(banner, document.body.firstChild);
    }

    var countdown = banner.querySelector(".winter-countdown");
    renderCountdown(countdown, new Date());
    if (!reduceMotion) {
      setInterval(function () {
        renderCountdown(countdown, new Date());
      }, 1000);
    }
  }

  function bindTrail(trail) {
    var last = 0;
    document.addEventListener("mousemove", function (event) {
      var now = Date.now();
      if (now - last < 32) return;
      last = now;
      var dot = el("span", "winter-flake-dot");
      dot.style.left = event.clientX + "px";
      dot.style.top = event.clientY + "px";
      trail.appendChild(dot);
      setTimeout(function () {
        if (dot.parentNode) dot.parentNode.removeChild(dot);
      }, 700);
    }, { passive: true });
  }

  function fitCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = window.innerWidth;
    var h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function startSnow(canvas) {
    var ctx = fitCanvas(canvas);
    var flakes = [];
    var count = window.innerWidth < 768 ? 42 : 90;
    if (reduceMotion) count = 18;

    function spawn(initial) {
      return {
        x: Math.random() * window.innerWidth,
        y: initial ? Math.random() * window.innerHeight : -10,
        r: 1.1 + Math.random() * 2.6,
        s: 0.4 + Math.random() * 1.3,
        w: Math.random() * Math.PI * 2,
        o: 0.45 + Math.random() * 0.5
      };
    }

    for (var i = 0; i < count; i++) flakes.push(spawn(true));

    var running = true;
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        if (!reduceMotion) {
          f.y += f.s;
          f.w += 0.02;
          f.x += Math.sin(f.w) * 0.6;
          if (f.y > window.innerHeight + 8) flakes[i] = spawn(false);
        }
        ctx.beginPath();
        ctx.fillStyle = "rgba(244,251,255," + f.o + ")";
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduceMotion) requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener("resize", function () {
      ctx = fitCanvas(canvas);
      if (reduceMotion) draw();
    });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running && !reduceMotion) draw();
    });
  }

  function nearMidnight(now) {
    try {
      if (new URLSearchParams(window.location.search).get("fireworks") === "1") return true;
    } catch (e) { /* ignore */ }
    var nyeStart = new Date("2026-12-31T18:00:00");
    var nyeEnd = new Date("2027-01-01T06:00:00");
    return now >= nyeStart && now <= nyeEnd;
  }

  function startFireworks(canvas) {
    if (reduceMotion || !nearMidnight(new Date())) return;
    var ctx = fitCanvas(canvas);
    var sparks = [];
    var rockets = [];
    var running = true;

    function burst(x, y, hue) {
      var n = window.innerWidth < 768 ? 28 : 48;
      for (var i = 0; i < n; i++) {
        var angle = (Math.PI * 2 * i) / n;
        var speed = 1.8 + Math.random() * 3.2;
        sparks.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          hue: hue,
          r: 2.2 + Math.random() * 1.8
        });
      }
    }

    function launch() {
      rockets.push({
        x: 40 + Math.random() * (window.innerWidth - 80),
        y: window.innerHeight,
        vy: -(6 + Math.random() * 3),
        hue: Math.floor(Math.random() * 360)
      });
    }

    var timer = setInterval(launch, window.innerWidth < 768 ? 1400 : 900);
    launch();

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (var r = rockets.length - 1; r >= 0; r--) {
        var rocket = rockets[r];
        rocket.y += rocket.vy;
        rocket.vy += 0.04;
        ctx.fillStyle = "hsl(" + rocket.hue + ",90%,70%)";
        ctx.fillRect(rocket.x, rocket.y, 3, 12);
        if (rocket.vy >= -1.2) {
          burst(rocket.x, rocket.y, rocket.hue);
          rockets.splice(r, 1);
        }
      }
      for (var s = sparks.length - 1; s >= 0; s--) {
        var p = sparks[s];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.life -= 0.016;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = "hsl(" + p.hue + ",95%,65%)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r || 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (p.life <= 0) sparks.splice(s, 1);
      }
      requestAnimationFrame(frame);
    }

    frame();
    window.addEventListener("resize", function () {
      ctx = fitCanvas(canvas);
    });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) frame();
    });
    setTimeout(function () {
      clearInterval(timer);
    }, 1000 * 60 * 60 * 12);
  }

  function scheduleSleigh(sleigh) {
    if (reduceMotion) return;
    function fly() {
      sleigh.classList.remove("is-flying");
      void sleigh.offsetWidth;
      sleigh.classList.add("is-flying");
    }
    setTimeout(fly, 4000);
    setInterval(fly, 28000);
  }

  ready(function () {
    injectBanner();
    var chrome = injectChrome();
    startSnow(chrome.snow);
    startFireworks(chrome.fx);
    scheduleSleigh(chrome.sleigh);
  });
})();
