/* ny2027-greeting — объёмное поздравление «С Новым годом и наступающим Рождеством!».
   Показывается при открытии главной страницы 4 секунды, затем плавно исчезает.
   Автоматически отключается с 8 января 2027, 00:00 МСК. */
(function () {
  "use strict";
  var END = Date.parse("2027-01-08T00:00:00+03:00");
  if (!(Date.now() < END)) return;
  if (window.__ny2027Greeting) return;
  window.__ny2027Greeting = true;

  var script = document.currentScript;
  var personal = !!(script && script.getAttribute("data-ny2027") === "personal");
  var HOLD = 4000, FADE = 550;

  var SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(name, attrs) {
    var e = document.createElementNS(SVG_NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function snowflake(cls) {
    var svg = svgEl("svg", { viewBox: "0 0 120 120", "aria-hidden": "true", focusable: "false" });
    var defs = svgEl("defs", {});
    var g1 = svgEl("linearGradient", { id: "ny2027g" + cls, x1: "0", y1: "0", x2: "1", y2: "1" });
    g1.appendChild(svgEl("stop", { offset: "0", "stop-color": "#fff6dc" }));
    g1.appendChild(svgEl("stop", { offset: ".5", "stop-color": "#e2bf76" }));
    g1.appendChild(svgEl("stop", { offset: "1", "stop-color": "#a67c36" }));
    defs.appendChild(g1);
    svg.appendChild(defs);
    var stroke = "url(#ny2027g" + cls + ")";
    svg.appendChild(svgEl("circle", { cx: "60", cy: "60", r: "54", fill: "none", stroke: stroke, "stroke-width": "1.2", opacity: ".55" }));
    svg.appendChild(svgEl("circle", { cx: "60", cy: "60", r: "47", fill: "none", stroke: stroke, "stroke-width": ".6", opacity: ".35" }));
    var grp = svgEl("g", { "class": "ny2027-spin-slow", fill: "none", stroke: stroke, "stroke-linecap": "round" });
    for (var i = 0; i < 6; i++) {
      var arm = svgEl("g", { transform: "rotate(" + (i * 60) + " 60 60)" });
      arm.appendChild(svgEl("line", { x1: "60", y1: "60", x2: "60", y2: "16", "stroke-width": "2.4" }));
      arm.appendChild(svgEl("path", { d: "M60 30 L50 22 M60 30 L70 22", "stroke-width": "1.8" }));
      arm.appendChild(svgEl("path", { d: "M60 41 L48 33 M60 41 L72 33", "stroke-width": "1.8" }));
      arm.appendChild(svgEl("path", { d: "M60 16 L56 11 M60 16 L64 11", "stroke-width": "1.4" }));
      grp.appendChild(arm);
    }
    svg.appendChild(grp);
    svg.appendChild(svgEl("polygon", { points: "60,48 70,54 70,66 60,72 50,66 50,54", fill: "rgba(255,246,220,.14)", stroke: stroke, "stroke-width": "1.6" }));
    svg.appendChild(svgEl("circle", { cx: "60", cy: "60", r: "3.2", fill: "#fff6dc" }));
    return svg;
  }
  function corner() {
    var svg = svgEl("svg", { viewBox: "0 0 54 54", "aria-hidden": "true", focusable: "false" });
    svg.appendChild(svgEl("path", { d: "M2 30 V8 Q2 2 8 2 H30", fill: "none", stroke: "#e6c98a", "stroke-width": "1.4" }));
    svg.appendChild(svgEl("path", { d: "M8 24 V12 Q8 8 12 8 H24", fill: "none", stroke: "#e6c98a", "stroke-width": ".7", opacity: ".6" }));
    svg.appendChild(svgEl("circle", { cx: "14", cy: "14", r: "2", fill: "#f3dda6" }));
    return svg;
  }
  function div(cls) { var d = document.createElement("div"); d.className = cls; return d; }

  function build() {
    if (!document.body || document.getElementById("ny2027-greeting")) return;
    var root = div("ny2027");
    root.id = "ny2027-greeting";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "ny2027-title");

    var bg = div("ny2027-bg");
    bg.setAttribute("aria-hidden", "true");
    bg.appendChild(div("ny2027-aurora"));
    bg.appendChild(div("ny2027-rays"));
    bg.appendChild(div("ny2027-glow ny2027-glow-a"));
    bg.appendChild(div("ny2027-glow ny2027-glow-b"));
    var flakes = div("ny2027-flakes");
    var seed = 2027;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var n = window.innerWidth < 600 ? 34 : 56;
    for (var i = 0; i < n; i++) {
      var f = document.createElement("span");
      var bokeh = i % 6 === 0;
      f.className = "ny2027-flake" + (bokeh ? " ny2027-bokeh" : "");
      var size = bokeh ? 14 + rnd() * 26 : 2 + rnd() * 4.5;
      f.style.width = size.toFixed(1) + "px";
      f.style.height = size.toFixed(1) + "px";
      f.style.left = (rnd() * 100).toFixed(2) + "%";
      f.style.opacity = (bokeh ? 0.35 + rnd() * 0.35 : 0.45 + rnd() * 0.5).toFixed(2);
      var dur = bokeh ? 9 + rnd() * 6 : 6 + rnd() * 7;
      f.style.animationDuration = dur.toFixed(2) + "s";
      f.style.animationDelay = (-rnd() * dur).toFixed(2) + "s";
      flakes.appendChild(f);
    }
    bg.appendChild(flakes);
    root.appendChild(bg);

    var stage = div("ny2027-stage");
    var card = div("ny2027-card");
    ["tl", "tr", "bl", "br"].forEach(function (c) {
      var k = div("ny2027-corner ny2027-c-" + c);
      k.setAttribute("aria-hidden", "true");
      k.appendChild(corner());
      card.appendChild(k);
    });
    var emb = div("ny2027-emblem");
    emb.setAttribute("aria-hidden", "true");
    emb.appendChild(snowflake("e"));
    card.appendChild(emb);

    var kick = document.createElement("p");
    kick.className = "ny2027-kicker";
    kick.textContent = "2027";
    card.appendChild(kick);

    var h = document.createElement("h2");
    h.className = "ny2027-title";
    h.id = "ny2027-title";
    h.appendChild(document.createTextNode("С Новым годом"));
    h.appendChild(document.createElement("br"));
    h.appendChild(document.createTextNode("и наступающим Рождеством!"));
    card.appendChild(h);

    var sub = document.createElement("p");
    sub.className = "ny2027-sub";
    sub.textContent = personal
      ? "Желаем здоровья, благополучия, вдохновения и новых горизонтов в 2027 году!"
      : "Желаем здоровья, благополучия и новых горизонтов в развитии функциональных и специализированных продуктов!";
    card.appendChild(sub);

    var rule = div("ny2027-rule");
    rule.setAttribute("aria-hidden", "true");
    card.appendChild(rule);

    if (!personal) {
      var sign = document.createElement("p");
      sign.className = "ny2027-sign";
      sign.textContent = "Ассоциация «СФПП»";
      card.appendChild(sign);
    }

    var prog = div("ny2027-progress");
    prog.setAttribute("aria-hidden", "true");
    prog.appendChild(document.createElement("span"));
    card.appendChild(prog);

    stage.appendChild(card);
    root.appendChild(stage);

    var close = document.createElement("button");
    close.type = "button";
    close.className = "ny2027-close";
    close.setAttribute("aria-label", "Закрыть поздравление");
    close.innerHTML = "&times;";
    root.appendChild(close);

    var skip = document.createElement("button");
    skip.type = "button";
    skip.className = "ny2027-skip";
    skip.textContent = "Перейти к сайту";
    root.appendChild(skip);

    var html = document.documentElement;
    var prevFocus = document.activeElement;
    var done = false, timer = null;

    function onKey(e) {
      if (e.key === "Escape" || e.key === "Esc") { e.preventDefault(); dismiss(); }
    }
    function dismiss() {
      if (done) return;
      done = true;
      if (timer) clearTimeout(timer);
      root.classList.add("ny2027-out");
      setTimeout(cleanup, FADE);
    }
    function cleanup() {
      document.removeEventListener("keydown", onKey, true);
      if (root.parentNode) root.parentNode.removeChild(root);
      html.classList.remove("ny2027-lock");
      if (document.body) document.body.classList.remove("ny2027-lock");
      try { if (prevFocus && prevFocus.focus && prevFocus !== document.body) prevFocus.focus({ preventScroll: true }); } catch (e) {}
    }
    close.addEventListener("click", dismiss);
    skip.addEventListener("click", dismiss);
    root.addEventListener("click", function (e) {
      if (!card.contains(e.target) && e.target !== close && e.target !== skip) dismiss();
    });
    document.addEventListener("keydown", onKey, true);

    html.classList.add("ny2027-lock");
    document.body.classList.add("ny2027-lock");
    document.body.appendChild(root);
    timer = setTimeout(dismiss, HOLD);
    try { close.focus({ preventScroll: true }); } catch (e) {}
  }

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);
})();
