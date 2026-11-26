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

        var btn = document.createElement("button");
        btn.className = "rule-btn";
        btn.type = "button";
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = "<h3>" + esc(item.title) + "</h3>" + CARET;

        var bodyEl = document.createElement("div");
        bodyEl.className = "rule-body";
        bodyEl.innerHTML = body;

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

    clearBtn.style.display = q ? "block" : "none";
    empty.classList.toggle("on", terms.length > 0 && matches === 0);

    if (terms.length) {
      meta.classList.add("on");
      meta.innerHTML = matches
        ? "<b>" + matches + "</b> rule" + (matches === 1 ? "" : "s") + " across " + touchedSections + " section" + (touchedSections === 1 ? "" : "s")
        : "no matches — try a broader word";
    } else {
      meta.classList.remove("on");
    }
  }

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
