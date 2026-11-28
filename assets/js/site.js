// Progressive enhancement: the site works without JS; this adds the
// mobile menu, blog filter/search and code Copy buttons.
(function () {
  "use strict";

  // ---- Mobile menu ----
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    // Unfolding a foldable (or widening the window) shows the full nav: reset the menu
    var wide = window.matchMedia("(min-width: 600px)");
    var onWide = function (e) { if (e.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  // ---- 404: show the address the visitor actually tried ----
  var missing = document.querySelectorAll("[data-missing-path]");
  if (missing.length && location.pathname && location.pathname !== "/404.html") {
    var tried = location.pathname;
    try { tried = decodeURIComponent(tried); } catch (e) { /* keep it encoded */ }
    if (tried.length > 60) tried = tried.slice(0, 57) + "...";
    missing.forEach(function (el) { el.textContent = tried; });
  }

  // ---- Copy buttons on code blocks ----
  document.querySelectorAll(".codeblock").forEach(function (block) {
    var btn = block.querySelector(".copy-btn");
    var code = block.querySelector("pre code") || block.querySelector("pre");
    if (!btn || !code || !navigator.clipboard) return;
    btn.hidden = false;
    var timer;
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(code.innerText.replace(/\n$/, "")).then(
        function () { flash("Copied"); },
        function () { flash("Couldn't copy"); }
      );
    });
    function flash(msg) {
      btn.textContent = msg;
      clearTimeout(timer);
      timer = setTimeout(function () { btn.textContent = "Copy"; }, 1800);
    }
  });

  // ---- Blog: tag filter + search ----
  var notes = document.querySelector("[data-notes]");
  if (!notes) return;

  var tools = notes.querySelector(".notes__tools");
  var chips = Array.prototype.slice.call(notes.querySelectorAll(".chip"));
  var input = notes.querySelector("#post-search");
  var groups = Array.prototype.slice.call(notes.querySelectorAll(".year-group"));
  var empty = notes.querySelector("[data-empty]");
  var status = notes.querySelector("[data-status]");
  if (tools) tools.hidden = false;

  var params = new URLSearchParams(location.search);
  var active = "All";
  var wanted = params.get("tag");
  if (wanted && chips.some(function (c) { return c.dataset.filter === wanted; })) active = wanted;
  if (input && params.get("q")) input.value = params.get("q");

  function plural(n) { return n + (n === 1 ? " note" : " notes"); }

  function apply(announce) {
    var q = input ? input.value.trim().toLowerCase() : "";
    var total = 0;
    chips.forEach(function (c) {
      c.setAttribute("aria-pressed", String(c.dataset.filter === active));
    });
    groups.forEach(function (g) {
      var shown = 0;
      g.querySelectorAll("[data-category]").forEach(function (li) {
        var ok = (active === "All" || li.dataset.category === active) &&
                 (!q || li.dataset.search.indexOf(q) !== -1);
        li.hidden = !ok;
        if (ok) shown++;
      });
      g.hidden = shown === 0;
      var count = g.querySelector(".year-group__count");
      if (count) count.textContent = plural(shown);
      total += shown;
    });
    if (empty) empty.hidden = total !== 0;
    if (status && announce) status.textContent = total ? plural(total) + " shown" : "No notes match";

    var next = new URLSearchParams();
    if (active !== "All") next.set("tag", active);
    if (q) next.set("q", q);
    var qs = next.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () { active = c.dataset.filter; apply(true); });
  });
  if (input) input.addEventListener("input", function () { apply(true); });
  apply(false);
})();
