// =====================
// Service Worker registration
// =====================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

// =====================
// Logo click handler
// =====================
document.addEventListener('DOMContentLoaded', () => {
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('click', showThankYou);
  }
});

// =====================
// UTM TRACKING
// =====================
const params = new URLSearchParams(window.location.search);
const utmSource = params.get('utm_source');

if (utmSource) {
  document.cookie = `utm_source=${encodeURIComponent(utmSource)}; path=/; max-age=2592000; SameSite=Lax; Secure`;
}


// =====================
// MailerLite (deferred loading via IntersectionObserver)
// =====================
(function() {
  function loadMailerLite() {
    // Load MailerLite fonts CSS
    var fontsLink = document.createElement('link');
    fontsLink.rel = 'stylesheet';
    fontsLink.href = 'https://assets.mlcdn.com/fonts.css?version=1762785';
    fontsLink.media = 'print';
    fontsLink.onload = function() { this.media = 'all'; };
    document.head.appendChild(fontsLink);

    // Load mailerlite.css
    var mlCSS = document.createElement('link');
    mlCSS.rel = 'stylesheet';
    mlCSS.href = '/mailerlite.css';
    document.head.appendChild(mlCSS);

    // Load MailerLite universal.js
    (function(w,d,e,u,f,l,n){
      w[f] = w[f] || function(){ (w[f].q = w[f].q || []).push(arguments); };
      l = d.createElement(e);
      l.async = 1;
      l.src = u;
      n = d.getElementsByTagName(e)[0];
      n.parentNode.insertBefore(l,n);
    })(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');

    setTimeout(() => {
      if (typeof ml === "function") {
        ml('account', '1922622');
      }
    }, 1000);

    // Load webforms.min.js
    var mlWebforms = document.createElement('script');
    mlWebforms.src = 'https://groot.mailerlite.com/js/w/webforms.min.js?v176e10baa5e7ed80d35ae235be3d5024';
    mlWebforms.defer = true;
    document.body.appendChild(mlWebforms);
  }

  var newsletterSection = document.getElementById('newsletter');
  if (newsletterSection && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          loadMailerLite();
          observer.disconnect();
        }
      });
    }, { rootMargin: '200px' });
    observer.observe(newsletterSection);
  } else {
    loadMailerLite();
  }
})();


// =====================
// AI agent (loaded on click) and Ko-fi iframe name
// =====================
(function() {
  var btn = document.getElementById('agentLoad');
  var box = document.getElementById('agentFacade');
  if (btn && box) {
    btn.addEventListener('click', function() {
      box.className = 'responsive-iframe';
      box.innerHTML = '<iframe loading="lazy" title="AI Agent" src="https://app.supportfast.ai/chatbot-iframe/bot-09dcew6lcq" style="width:100%;height:100%;border:0"></iframe>';
    });
  }

  var subBtn = document.getElementById('substackLoad');
  var subWrap = document.getElementById('substackWrap');
  if (subBtn && subWrap) {
    subBtn.addEventListener('click', function() {
      subWrap.innerHTML = '<iframe src="https://hellenicdev.substack.com/embed" class="contact-substack" title="Subscribe on Substack" loading="lazy"></iframe>';
    });
  }

  document.querySelectorAll('a[href="#older-projects"]').forEach(function(link) {
    link.addEventListener('click', function() {
      var details = document.getElementById('older-projects');
      if (details) details.open = true;
    });
  });

  function labelKofiFrames() {
    document.querySelectorAll('iframe').forEach(function(frame) {
      if (frame.getAttribute('title')) return;
      var id = frame.id || '';
      var src = frame.getAttribute('src') || '';
      if (id.indexOf('kofi') !== -1 || src.indexOf('ko-fi') !== -1) {
        frame.title = 'Donate on Ko-fi';
      }
    });
  }

  labelKofiFrames();
  if (document.body) {
    new MutationObserver(labelKofiFrames).observe(document.body, { childList: true, subtree: true });
  }
})();


// =====================
// MailerLite success handler (safe)
// =====================
function ml_webform_success_33394663() {
  const $ = window.ml_jQuery || window.jQuery;
  if (!$) return;

  $('.ml-subscribe-form-33394663 .row-success').show();
  $('.ml-subscribe-form-33394663 .row-form').hide();
}


// =====================
// Last updated script (safe fetch)
// =====================
document.addEventListener("DOMContentLoaded", async () => {
  const items = document.querySelectorAll(".last-updated");

  for (const el of items) {
    const path = el.dataset.meta;
    if (!path) continue;

    try {
      const res = await fetch(path, { cache: "no-store" });
      if (!res.ok) throw new Error();

      const data = await res.json();
      const last = new Date(data.lastUpdated);
      const days = Math.floor(
        (Date.now() - last) / (1000 * 60 * 60 * 24)
      );

      const text =
        days === 0 ? "Updated today" :
        days === 1 ? "Updated yesterday" :
        `Updated ${days} days ago`;

      el.textContent = `🕒 ${text}`;
    } catch {
      el.textContent = "";
    }
  }
});


// =====================
// Secret typing easter egg (safe)
// =====================
(function () {
  let typed = "";
  const secret = "HELLENICDEV";
  const message = document.getElementById("hidden-thanks");
  let triggered = false;

  document.addEventListener("keydown", (e) => {
    if (triggered) return;
    if (e.key.length !== 1) return;

    typed += e.key.toUpperCase();
    typed = typed.slice(-secret.length);

    if (typed === secret && message) {
      message.style.display = "block";
      triggered = true;
    }
  });
})();


// =====================
// Logo click
// =====================
function showThankYou() {
  const msg = document.getElementById("hidden-thanks");
  if (msg) msg.style.display = "block";
}


// =====================
// Banner close button
// =====================
document.addEventListener('DOMContentLoaded', function() {
  var banner = document.getElementById('stickyBanner');
  if (banner) {
    var closeBtn = banner.querySelector('.close-banner');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        banner.remove();
      });
    }
  }
});


// =====================
// YouTube click-to-load
// =====================
(function() {
  var ytPlayer = document.getElementById('ytPlayer');
  if (!ytPlayer) return;

  function loadYouTube() {
    this.innerHTML = '<iframe width="560" height="315" src="https://www.youtube.com/embed/99FexhxsXx8?autoplay=1&si=EECWLqH3sD-nJGhr" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen class="yt-iframe"></iframe>';
  }

  ytPlayer.addEventListener('click', loadYouTube);
  ytPlayer.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      loadYouTube.call(this);
    }
  });
})();


// =====================
// Navigation menu (safe)
// =====================
const menuButton = document.getElementById("menuButton");
const sideMenu = document.getElementById("sideMenu");

if (menuButton && sideMenu) {
  function toggleMenu() {
    const isOpen = sideMenu.style.left === "0px";
    if (isOpen) {
      sideMenu.style.left = "-250px";
      setTimeout(() => {
        sideMenu.style.visibility = "hidden";
      }, 300);
    } else {
      sideMenu.style.visibility = "visible";
      sideMenu.style.left = "0px";
    }
    menuButton.setAttribute("aria-expanded", !isOpen);
    menuButton.classList.toggle("open", !isOpen);
  }

  menuButton.addEventListener("click", toggleMenu);

  menuButton.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sideMenu.style.left === "0px") {
      toggleMenu();
      menuButton.focus();
    }
  });

  sideMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A" && sideMenu.style.left === "0px") {
      toggleMenu();
    }
  });
}
