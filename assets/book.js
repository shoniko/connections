/* Connections — tiny progressive enhancement, no dependencies. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  var KEY = "connections:v2:lang";   /* v2: English is now the default */
  var MODES = ["orig", "en", "both"];
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function valid(m) { return MODES.indexOf(m) > -1 ? m : null; }

  var chapters = Array.prototype.slice.call(document.querySelectorAll("article.chapter"));

  /* ── Roman numerals + contents, built from the chapters themselves ── */
  function roman(n) {
    var map = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]], s = "";
    map.forEach(function (p) { while (n >= p[0]) { s += p[1]; n -= p[0]; } });
    return s;
  }
  var toc = document.querySelector("[data-toc]");
  if (toc) {
    toc.innerHTML = "";
    chapters.forEach(function (ch, i) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + ch.id;
      var num = document.createElement("span"); num.className = "toc__num"; num.textContent = roman(i + 1); num.setAttribute("aria-hidden", "true");
      var t = document.createElement("span"); t.className = "toc__title";
      var orig = document.createElement("span"); orig.textContent = ch.dataset.title || ""; if (ch.dataset.titleLang) orig.lang = ch.dataset.titleLang;
      t.appendChild(orig);
      if (ch.dataset.subtitle) { var sub = document.createElement("span"); sub.className = "toc__en"; sub.textContent = ch.dataset.subtitle; if (ch.dataset.subtitleLang) sub.lang = ch.dataset.subtitleLang; t.appendChild(sub); }
      var au = document.createElement("span"); au.className = "toc__author smallcaps"; au.textContent = ch.dataset.author || "";
      a.appendChild(num); a.appendChild(t); a.appendChild(au);
      a.setAttribute("aria-label", "Chapter " + (i + 1) + ": " + (ch.dataset.title || "") + ", " + (ch.dataset.author || ""));
      li.appendChild(a); toc.appendChild(li);
    });
  }

  /* ── Language: one global preference, plus a per-chapter override ── */
  function setPressed(group, mode) {
    if (!group) return;
    Array.prototype.forEach.call(group.querySelectorAll("button[data-mode]"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false");
    });
  }
  function applyChapter(ch, mode) {
    var texts = ch.querySelector(".texts");
    if (!texts || texts.hasAttribute("data-fixed")) return;
    texts.dataset.mode = mode;
    setPressed(ch.querySelector(".lang-toggle"), mode);
  }
  var globalMode = valid(load(KEY)) || "en";
  var globalGroup = document.querySelector("[data-global-lang]");
  setPressed(globalGroup, globalMode);

  chapters.forEach(function (ch) {
    if (!ch.querySelector(".texts")) return;
    applyChapter(ch, valid(load(KEY + ":" + ch.id)) || globalMode);
    var group = ch.querySelector(".lang-toggle");
    if (group) group.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-mode]"); if (!b) return;
      applyChapter(ch, b.dataset.mode);
      save(KEY + ":" + ch.id, b.dataset.mode);
    });
  });
  if (globalGroup) globalGroup.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-mode]"); if (!b) return;
    globalMode = b.dataset.mode; save(KEY, globalMode); setPressed(globalGroup, globalMode);
    chapters.forEach(function (ch) { save(KEY + ":" + ch.id, null); applyChapter(ch, globalMode); });
  });

  /* ── Songs: load the player only when asked ── */
  Array.prototype.forEach.call(document.querySelectorAll(".song__play"), function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.dataset.video, frame = btn.parentNode;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      f.title = btn.dataset.title || "Song";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      frame.replaceChild(f, btn);
      f.focus();
    });
  });

  /* ── Quiet reveals, the masthead, and the dark room ── */
  var masthead = document.querySelector(".masthead");
  var cover = document.querySelector(".cover");
  if (!("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) { el.classList.add("is-visible"); });
    if (masthead) masthead.classList.add("is-shown");
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) { io.observe(el); });

  if (cover && masthead) new IntersectionObserver(function (e) {
    masthead.classList.toggle("is-shown", !e[0].isIntersecting);
  }, { threshold: 0.05 }).observe(cover);

  var dark = document.querySelectorAll("[data-dark]");
  var inDark = new Set();
  var darkObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { en.isIntersecting ? inDark.add(en.target) : inDark.delete(en.target); });
    document.body.classList.toggle("is-dark", inDark.size > 0);
  }, { rootMargin: "-0px 0px -92% 0px" });   /* only the band under the masthead counts */
  Array.prototype.forEach.call(dark, function (el) { darkObs.observe(el); });
})();
/* ── Embedded scan, loaded on request ── */
(function () {
  var section = document.querySelector(".story-full");
  var btn = document.querySelector(".story-full__open");
  if (!section || !btn) return;
  var frame = section.querySelector(".story-full__frame");
  var hint = section.querySelector(".story-full__hint");
  var ua = navigator.userAgent || "";
  var touchOS = /iPhone|iPad|iPod|Android/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  /* Phones and tablets cannot page through a PDF inside a page reliably:
     there the link opens the scan in the system's own PDF viewer instead. */
  if (touchOS || navigator.pdfViewerEnabled === false) { section.classList.add("is-touch"); return; }
  btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", function () {
    if (frame.firstChild) {
      frame.innerHTML = ""; frame.hidden = true; hint.hidden = true;
      btn.textContent = "Open the pages here"; btn.setAttribute("aria-expanded", "false");
      return;
    }
    var f = document.createElement("iframe");
    f.src = btn.getAttribute("data-pdf");
    f.title = "Archive scan of the magazine, opened at page 65";
    f.setAttribute("allow", "fullscreen");
    frame.appendChild(f); frame.hidden = false; hint.hidden = false;
    btn.textContent = "Close the pages"; btn.setAttribute("aria-expanded", "true");
  });
})();
