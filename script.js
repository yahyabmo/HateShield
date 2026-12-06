// HateShield landing page: the phone feeds, the river of comments, the before / after shield,
// the small card demos, the counters and the early access form. Nothing is sent anywhere.
(function () {
  "use strict";
  var doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- the phone feed ----------
  var COMS = [
    { n: "maya.jpg", c: "#FFB86B", t: "this view is unreal 😍" },
    { n: "anon_77", c: "#9AA0B8", t: "you're so ugly, delete this", h: true },
    { n: "leo_k", c: "#6343EE", t: "where is this?? need to go" },
    { n: "xx_dark", c: "#5B5B6B", t: "nobody cares about you lol", h: true },
    { n: "sara.b", c: "#FF77AA", t: "the colours!! 🧡" },
    { n: "user8392", c: "#7A7A8C", t: "go away, loser", h: true }
  ];
  var CACHE = '<span class="cache"><svg aria-hidden="true"><use href="#logo"/></svg>Hidden by HateShield</span>';
  var RESEAU = '<svg viewBox="0 0 40 12" aria-hidden="true"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="20" y="1" width="18" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="22" y="3" width="12" height="6" rx="1.5" fill="currentColor"/></svg>';
  function ecran(etat) {
    return '<div class="ilot"></div><div class="statut"><span>9:41</span>' + RESEAU + '</div>' +
      '<div class="post"><i></i>sunny.days</div><div class="photo"></div>' +
      '<div class="actions-post"><span>♥ 2,481</span><span>312 comments</span></div>' +
      '<ul class="coms">' + COMS.map(function (c) {
        return '<li class="com' + (c.h ? " haine" + (etat ? " " + etat : "") : "") + '"><i style="background:' + c.c + '"></i><p><span class="texte"><b>' + c.n + "</b>" + c.t + "</span>" + (c.h ? CACHE : "") + "</p></li>";
      }).join("") + "</ul>" +
      '<div class="barre-bas"><i></i><i></i><i></i><i></i><i></i></div>';
  }
  document.querySelectorAll("[data-ecran]").forEach(function (e) {
    var m = e.getAttribute("data-ecran");
    e.innerHTML = ecran(m === "apres" ? "masque" : "");
    e.setAttribute("aria-hidden", "true");
  });

  // Hero: the shield cleans the feed, again and again, while it is on screen.
  var hero = document.querySelector('[data-ecran="anime"]');
  var compteur = document.querySelector("[data-cache]");
  if (hero) {
    var haines = [].slice.call(hero.querySelectorAll(".haine"));
    if (!doux) {
      haines.forEach(function (x) { x.classList.add("masque"); });
    } else {
      var tour = 0, minuteurs = [];
      var cycle = function () {
        haines.forEach(function (x) { x.classList.remove("flou", "masque"); });
        haines.forEach(function (x, i) {
          minuteurs.push(setTimeout(function () { x.classList.add("flou"); }, 1100 + i * 700));
          minuteurs.push(setTimeout(function () {
            x.classList.remove("flou"); x.classList.add("masque");
            if (compteur) compteur.textContent = String(tour * 3 + i + 1);
          }, 1600 + i * 700));
        });
        tour++;
      };
      var boucle = 0;
      // The first cleaning waits for the phone to land (entrance animation, about 1.5 s).
      var premier = true;
      var lancer = function () {
        if (boucle) return;
        var depart = function () { cycle(); boucle = setInterval(cycle, 6500); };
        if (premier) { premier = false; boucle = setTimeout(depart, 900); } else depart();
      };
      var arreter = function () { clearInterval(boucle); clearTimeout(boucle); boucle = 0; minuteurs.forEach(clearTimeout); minuteurs = []; };
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { es[0].isIntersecting ? lancer() : arreter(); }, { threshold: .25 }).observe(hero);
      } else lancer();
    }
  }

  // ---------- the river ----------
  var GENTIL = [["love this so much", "#FFB86B"], ["you look amazing", "#FF77AA"], ["proud of you!!", "#6343EE"], ["this made my day", "#35CFA0"], ["best video today", "#5A93FF"], ["ok this is art", "#FFD23F"], ["teach me please", "#FF9EBB"]];
  function puce(p, i) {
    return i % 3 === 1
      ? '<span class="puce-com h"><svg aria-hidden="true"><use href="#logo"/></svg>Hidden by HateShield</span>'
      : '<span class="puce-com"><i style="background:' + p[1] + '"></i>' + p[0] + "</span>";
  }
  document.querySelectorAll("[data-voie]").forEach(function (v, k) {
    var l = (k ? GENTIL.slice().reverse() : GENTIL).concat(GENTIL).map(puce).join("");
    v.innerHTML = l + l;
  });

  // ---------- before / after ----------
  var cmp = document.getElementById("comparer");
  if (cmp) {
    var r = cmp.querySelector("input");
    var maj = function () { cmp.style.setProperty("--x", r.value + "%"); cmp.style.setProperty("--p", r.value / 100); };
    r.addEventListener("input", maj); maj();
  }

  // ---------- small card demos ----------
  document.querySelectorAll("[data-montrer]").forEach(function (b) {
    var ligne = b.closest(".mini-com");
    var vrai = document.createElement("span"); vrai.className = "vrai"; vrai.textContent = "\"nobody likes your posts\"";
    ligne.insertBefore(vrai, b);
    b.addEventListener("click", function () {
      var r = ligne.classList.toggle("revele");
      b.textContent = r ? "Hide" : "Show";
    });
  });
  var HUMEUR = { Gentle: "+21%", Normal: "+38%", Strict: "+52%" };
  document.querySelectorAll(".niveaux").forEach(function (g) {
    g.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var h = document.querySelector("[data-humeur]"); if (h) h.textContent = HUMEUR[b.textContent];
    });
  });
  document.querySelectorAll(".filtres i").forEach(function (t) {
    t.setAttribute("role", "switch"); t.setAttribute("tabindex", "0"); t.setAttribute("aria-checked", "true");
    t.setAttribute("aria-label", t.previousElementSibling.textContent);
    var basculer = function () { var on = t.classList.toggle("on"); t.setAttribute("aria-checked", String(on)); };
    t.addEventListener("click", basculer);
    t.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); basculer(); } });
  });

  // ---------- counters and reveal on scroll ----------
  function compter(n) {
    var cible = parseFloat(n.getAttribute("data-compte")), dec = +(n.getAttribute("data-decimales") || 0), suf = n.getAttribute("data-suffixe") || "";
    if (!doux) return;
    var t0 = performance.now();
    (function f(t) {
      var p = Math.min((t - t0) / 1300, 1), v = cible * (1 - Math.pow(1 - p, 3));
      n.textContent = v.toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var cibles = document.querySelectorAll(".valeurs .carte, .temoin, .chiffres > div, .cta, .riviere-section .centre, .essai-grille > *, .titre-section");
    cibles.forEach(function (el) {
      el.classList.add("rv");
      var freres = el.parentNode.children; el.style.setProperty("--d", Math.min([].indexOf.call(freres, el), 3) * 0.1 + "s");
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("vu");
        e.target.querySelectorAll("[data-compte]").forEach(compter);
        io.unobserve(e.target);
      });
    }, { threshold: .2 });
    cibles.forEach(function (el) { io.observe(el); });
  } else document.documentElement.classList.add("sans-js");

  // ---------- early access form ----------
  var form = document.querySelector("[data-formulaire]"), rep = document.querySelector("[data-reponse]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var champ = form.querySelector("input"), v = champ.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      champ.setAttribute("aria-invalid", "true");
      rep.className = "reponse";
      rep.textContent = "Please enter a valid email, like name@example.com.";
      champ.focus();
      return;
    }
    champ.removeAttribute("aria-invalid");
    rep.className = "reponse ok";
    rep.textContent = "You're in! Due to high demand, you're on our waiting list. We'll email you when your spot is ready, and your first month is free.";
    form.reset();
  });
})();
