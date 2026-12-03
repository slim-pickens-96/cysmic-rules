(function () {
  "use strict";

  var sections = window.CYSMIC_SECTIONS || [];
  var main = document.getElementById("main");
  var chipsEl = document.getElementById("chips");
  var search = document.getElementById("search");
  var clearBtn = document.getElementById("clearBtn");
  var meta = document.getElementById("searchmeta");
  var empty = document.getElementById("empty");
  var toTop = document.getElementById("toTop");

  var activeTag = "all";
  var nodes = []; // { el, sec, text, title }

  var CARET =
    '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg>';

  /* ---------------- build ---------------- */
  function build() {
    var frag = document.createDocumentFragment();

    sections.forEach(function (sec, si) {
      var section = document.createElement("section");
      section.className = "section";
      section.id = "sec-" + sec.id;
      section.dataset.tag = sec.tag || sec.id;

      var head = document.createElement("div");
      head.className = "sec-head";
      head.innerHTML =
        '<span class="sec-num">' + String(si + 1).padStart(2, "0") + "</span>" +
        "<h2>" + esc(sec.title) + "</h2>" +
        '<span class="sec-count"></span>';
      section.appendChild(head);

      var countEl = head.querySelector(".sec-count");
      var visible = 0;

      sec.items.forEach(function (item, ii) {
        var el = document.createElement("article");
        el.className = "rule";
        el.id = item.id || sec.id + "-" + ii;
        el.dataset.section = sec.id;

        var body = item.html;

        var pages = String(item.page || "").split(/\s*,\s*/).filter(Boolean);

        var btn = document.createElement("button");
        btn.className = "rule-btn";
        btn.type = "button";
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = "<h3>" + esc(item.title) + "</h3>" +
          (pages.length ? '<span class="pg">p.' + esc(pages[0]) + (pages.length > 1 ? "+" : "") + "</span>" : "") +
          CARET;

        var bodyEl = document.createElement("div");
        bodyEl.className = "rule-body";
        bodyEl.innerHTML = body;

        if (pages.length) {
          var src = document.createElement("p");
          src.className = "src";
          src.appendChild(document.createTextNode("Rulebook "));
          pages.forEach(function (p, pi) {
            if (pi) src.appendChild(document.createTextNode(" "));
            var pb = document.createElement("button");
            pb.type = "button";
            pb.className = "pagelink";
            pb.dataset.page = String(parseInt(p, 10));
            pb.textContent = "p. " + p;
            src.appendChild(pb);
          });
          bodyEl.appendChild(src);
        }

        el.appendChild(btn);
        el.appendChild(bodyEl);
        section.appendChild(el);

        var plain = stripTags(body);
        nodes.push({
          el: el,
          sec: sec.id,
          title: item.title,
          text: (item.title + " " + plain + " " + (item.tags || "")).toLowerCase()
        });

        btn.addEventListener("click", function () {
          var open = el.classList.toggle("open");
          btn.setAttribute("aria-expanded", open ? "true" : "false");
        });

        visible++;
      });

      countEl.textContent = visible + " entries";
      section.dataset.count = visible;
      frag.appendChild(section);
    });

    main.appendChild(frag);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function stripTags(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return (d.textContent || "").replace(/\s+/g, " ");
  }

  /* ---------------- chips ---------------- */
  function buildChips() {
    var rb = document.createElement("button");
    rb.className = "chip chip-book";
    rb.type = "button";
    rb.textContent = "Full rulebook";
    rb.dataset.page = "5";
    chipsEl.appendChild(rb);

    var list = [{ id: "all", label: "All" }].concat(
      sections.map(function (s) {
        return { id: s.tag || s.id, label: s.chip || s.title };
      })
    );

    list.forEach(function (c) {
      var b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.textContent = c.label;
      b.dataset.tag = c.id;
      b.setAttribute("aria-pressed", c.id === "all" ? "true" : "false");
      b.addEventListener("click", function () {
        activeTag = c.id;
        Array.prototype.forEach.call(chipsEl.children, function (ch) {
          ch.setAttribute("aria-pressed", ch.dataset.tag === c.id ? "true" : "false");
        });
        apply();
        if (c.id !== "all") {
          var target = document.querySelector('.section[data-tag="' + c.id + '"]');
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            // make sure the first entry is readable
            var first = target.querySelector(".rule");
            if (first) first.classList.add("open");
          }
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
      chipsEl.appendChild(b);
    });
  }

  /* ---------------- search ---------------- */
  var timer = null;

  function clearMarks(root) {
    var marks = root.querySelectorAll("mark");
    Array.prototype.forEach.call(marks, function (m) {
      var parent = m.parentNode;
      parent.replaceChild(document.createTextNode(m.textContent), m);
      parent.normalize();
    });
  }

  function highlight(root, terms) {
    if (!terms.length) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        if (!p || p.nodeName === "MARK" || p.nodeName === "SCRIPT" || p.nodeName === "STYLE") return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);

    texts.forEach(function (node) {
      var val = node.nodeValue;
      var lower = val.toLowerCase();
      var ranges = [];

      terms.forEach(function (t) {
        var from = 0, idx;
        while ((idx = lower.indexOf(t, from)) !== -1) {
          ranges.push([idx, idx + t.length]);
          from = idx + t.length;
        }
      });
      if (!ranges.length) return;

      ranges.sort(function (a, b) { return a[0] - b[0]; });
      var merged = [];
      ranges.forEach(function (r) {
        var last = merged[merged.length - 1];
        if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
        else merged.push(r.slice());
      });

      var frag = document.createDocumentFragment();
      var pos = 0;
      merged.forEach(function (r) {
        if (r[0] > pos) frag.appendChild(document.createTextNode(val.slice(pos, r[0])));
        var m = document.createElement("mark");
        m.textContent = val.slice(r[0], r[1]);
        frag.appendChild(m);
        pos = r[1];
      });
      if (pos < val.length) frag.appendChild(document.createTextNode(val.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  function apply() {
    var q = search.value.trim().toLowerCase();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];
    var matches = 0;
    var touchedSections = 0;

    nodes.forEach(function (n) {
      clearMarks(n.el);

      var inTag = activeTag === "all" || n.sec === activeTag || n.el.closest(".section").dataset.tag === activeTag;
      var hit = inTag && terms.every(function (t) { return n.text.indexOf(t) !== -1; });

      n.el.hidden = !hit;
      if (hit) {
        matches++;
        if (terms.length) {
          n.el.classList.add("open");
          n.el.querySelector(".rule-btn").setAttribute("aria-expanded", "true");
          highlight(n.el.querySelector(".rule-body"), terms);
          highlight(n.el.querySelector(".rule-btn h3"), terms);
        }
      }
    });

    // section visibility + counts
    Array.prototype.forEach.call(main.querySelectorAll(".section"), function (s) {
      var shown = s.querySelectorAll(".rule:not([hidden])").length;
      s.hidden = shown === 0;
      if (shown > 0) touchedSections++;
      s.querySelector(".sec-count").textContent = shown + (terms.length ? " / " + s.dataset.count : "") + " entries";
    });

    var pageHits = searchBook(terms);

    clearBtn.style.display = q ? "block" : "none";
    empty.classList.toggle("on", terms.length > 0 && matches === 0 && pageHits === 0);

    if (terms.length) {
      meta.classList.add("on");
      meta.innerHTML = matches || pageHits
        ? "<b>" + matches + "</b> rule" + (matches === 1 ? "" : "s") + " · <b>" + pageHits + "</b> rulebook page" + (pageHits === 1 ? "" : "s")
        : "no matches — try a broader word";
    } else {
      meta.classList.remove("on");
    }
  }

  /* ---------------- full rulebook text ---------------- */
  // Pages with no rules text (cover, contents, credits, blank) are left out of search.
  var SKIP_PAGES = { 1: 1, 3: 1, 4: 1, 61: 1 };
  var book = (window.CYSMIC_RULEBOOK || []).filter(function (p) {
    return p.text && !SKIP_PAGES[p.page];
  });
  book.forEach(function (p) { p.lower = p.text.toLowerCase(); });
  var bookEl = document.getElementById("bookResults");
  var bookList = document.getElementById("bookList");

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function countHits(lower, terms) {
    var total = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i], from = 0, idx, c = 0;
      while ((idx = lower.indexOf(t, from)) !== -1) { c++; from = idx + t.length; }
      if (!c) return 0;
      total += c;
    }
    return total;
  }

  function snippet(p, terms) {
    var first = -1;
    terms.forEach(function (t) {
      var i = p.lower.indexOf(t);
      if (i !== -1 && (first === -1 || i < first)) first = i;
    });
    var start = Math.max(0, first - 70);
    var end = Math.min(p.text.length, first + 170);
    var s = p.text.slice(start, end).replace(/\s+/g, " ");
    return (start > 0 ? "…" : "") + s + (end < p.text.length ? "…" : "");
  }

  function searchBook(terms) {
    bookList.innerHTML = "";
    if (!terms.length) { bookEl.hidden = true; return 0; }
    var hits = [];
    book.forEach(function (p) {
      var c = countHits(p.lower, terms);
      if (c) hits.push({ p: p, c: c });
    });
    hits.sort(function (a, b) { return b.c - a.c || a.p.page - b.p.page; });
    hits.forEach(function (h) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hit";
      b.dataset.page = h.p.page;
      var head = document.createElement("span");
      head.className = "hit-head";
      head.innerHTML = '<span class="hit-pg">p. ' + pad(h.p.page) + "</span>";
      head.appendChild(document.createTextNode(h.p.heading));
      var sn = document.createElement("span");
      sn.className = "hit-snip";
      sn.textContent = snippet(h.p, terms);
      b.appendChild(head);
      b.appendChild(sn);
      bookList.appendChild(b);
      highlight(sn, terms);
    });
    bookEl.hidden = hits.length === 0;
    return hits.length;
  }

  /* ---------------- rulebook page reader ---------------- */
  var reader = document.getElementById("reader");
  var readerTitle = document.getElementById("readerTitle");
  var readerBody = document.getElementById("readerBody");
  var readerPrev = document.getElementById("readerPrev");
  var readerNext = document.getElementById("readerNext");
  var readerIndex = -1;
  var lastFocus = null;

  function openPage(page) {
    var idx = -1;
    book.forEach(function (p, i) { if (p.page === page) idx = i; });
    if (idx === -1) return;
    if (reader.hidden) lastFocus = document.activeElement;
    readerIndex = idx;
    var p = book[idx];
    readerTitle.innerHTML = '<span class="hit-pg">p. ' + pad(p.page) + "</span>";
    readerTitle.appendChild(document.createTextNode(p.heading));
    readerBody.innerHTML = "";
    p.text.split("\n").forEach(function (line) {
      var el = document.createElement(/^[•●○]/.test(line) ? "li" : "p");
      el.textContent = line.replace(/^[•●○]\s*/, "");
      if (/^[A-Z0-9 &:,.'’()\/\-–—!?"“”]{6,}$/.test(line) && line.length < 70) el.className = "rh";
      readerBody.appendChild(el);
    });
    readerPrev.disabled = idx === 0;
    readerNext.disabled = idx === book.length - 1;
    reader.hidden = false;
    document.body.classList.add("reading");
    var q = search.value.trim().toLowerCase();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];
    highlight(readerBody, terms);
    readerBody.scrollTop = 0;
    var m = readerBody.querySelector("mark");
    if (m) m.scrollIntoView({ block: "center" });
    reader.querySelector(".reader-close").focus({ preventScroll: true });
  }

  function closeReader() {
    reader.hidden = true;
    document.body.classList.remove("reading");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-page]");
    if (t && !t.closest("#reader")) {
      e.preventDefault();
      openPage(parseInt(t.dataset.page, 10));
    }
  });
  reader.querySelector(".reader-close").addEventListener("click", closeReader);
  reader.addEventListener("click", function (e) { if (e.target === reader) closeReader(); });
  readerPrev.addEventListener("click", function () { if (readerIndex > 0) openPage(book[readerIndex - 1].page); });
  readerNext.addEventListener("click", function () { if (readerIndex < book.length - 1) openPage(book[readerIndex + 1].page); });
  document.addEventListener("keydown", function (e) {
    if (reader.hidden) return;
    if (e.key === "Escape") { e.stopPropagation(); closeReader(); }
    else if (e.key === "ArrowLeft") readerPrev.click();
    else if (e.key === "ArrowRight") readerNext.click();
  }, true);
  // Called by the Android app's back button: close the reader first, if open.
  window.cysmicBack = function () {
    if (!reader.hidden) { closeReader(); return true; }
    return false;
  };

  search.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(apply, 90);
  });

  search.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      search.value = "";
      apply();
      search.blur();
    }
  });

  clearBtn.addEventListener("click", function () {
    search.value = "";
    search.focus();
    apply();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
      search.select();
    }
  });

  /* ---------------- scroll top button ---------------- */
  window.addEventListener("scroll", function () {
    toTop.classList.toggle("on", window.scrollY > 700);
  }, { passive: true });

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------- deep link ---------------- */
  function openHash() {
    var id = location.hash.replace(/^#/, "");
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) {
      el = document.getElementById("sec-" + id);
      if (el) {
        var first = el.querySelector(".rule");
        if (first) el = first;
      }
    }
    if (!el) return;
    if (el.classList.contains("rule")) {
      el.classList.add("open");
      var b = el.querySelector(".rule-btn");
      if (b) b.setAttribute("aria-expanded", "true");
    }
    setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  }

  window.addEventListener("hashchange", openHash);

  /* ---------------- go ---------------- */
  build();
  buildChips();
  apply();
  openHash();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
