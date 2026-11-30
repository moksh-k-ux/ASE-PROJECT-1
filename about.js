/* ASE About page: dark + amber theme. Edit `events` and `team` below. */
var LOGO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpolygon points='32,3 58,17.5 58,46.5 32,61 6,46.5 6,17.5' fill='%230f2236' stroke='%23ffb400' stroke-width='3'/%3E%3Ctext x='32' y='29' text-anchor='middle' font-family='Consolas,Menlo,monospace' font-size='15' font-weight='700' fill='%23ffb400'%3E%26lt;/%26gt;%3C/text%3E%3Ctext x='32' y='47' text-anchor='middle' font-family='Arial,sans-serif' font-size='14' font-weight='700' fill='%23ffffff'%3EASE%3C/text%3E%3C/svg%3E";

/* ---------- Edit the events here ---------- */
var events = [
  {
    img: "images/events/code-conspiracy.png",
    title: "Code Conspiracy",
    tag: "With GeekMayhem",
    short: "Cash prize contest",
    text: "Two clubs, one mystery. GeekMayhem and ASE put their names on a contest where the title is the first clue. Gather a team, trust nobody's code but your own, and chase a cash prize across rooms 330 and 331.",
    facts: [
      ["Prizes", "₹2500 / ₹1500 / ₹1000"],
      ["Entry", "₹100 per team"],
      ["Venue", "Room 330 & 331"],
      ["Coordinator", "Panshul Tulsani"]
    ]
  },
  {
    img: "images/events/i-solve.png",
    title: "I-Solve",
    tag: "Hack the Bangalore Traffic",
    short: "18 October 2024",
    text: "Everyone in Bangalore has an opinion about traffic. I-Solve asked students for working answers. Run alongside the Bengaluru Traffic Police with a prize pool of ₹60,000, it turned a daily headache into a problem statement.",
    facts: [
      ["Date", "18 October 2024"],
      ["Venue", "NMIT, Bangalore"],
      ["Prize pool", "₹60,000"],
      ["Partner", "Bengaluru Traffic Police"]
    ]
  },
  {
    img: "images/events/vibecraft.png",
    title: "VibeCraft",
    tag: "Quiz. Vibe Code. Conquer.",
    short: "28 February 2026",
    text: "Three verbs, one competition. VibeCraft mixes a quiz with vibe coding, for teams of one to three members who like to think fast and build faster, with ₹3000 waiting for first place.",
    facts: [
      ["Date", "28 February 2026"],
      ["Team size", "1 to 3 members"],
      ["Entry", "₹100 per team"],
      ["Prizes", "₹3000 / ₹2000 / ₹1000"]
    ]
  },
  {
    img: "images/events/recruitment.png",
    title: "Recruitment",
    tag: "#ase.nmit",
    short: "15 Oct, Room 344",
    text: "Every project starts with people. Our recruitment drive is an open invitation: stay curious, research, build, innovate. If that sounds like you, walk into Room 344 and say hello.",
    facts: [
      ["Date", "15 Oct"],
      ["Venue", "Room 344"],
      ["Who", "Anyone curious"]
    ],
    link: { text: "Join the club", href: "login.html#signup" }
  }
];

/* ---------- Edit the team here ---------- */
var team = [
  {
    domain: "Technical (Coding)",
    members: [
      { name: "Arnav Kumar", branch: "CSE" },
      { name: "Anshith Gupta", branch: "ISE" },
      { name: "Abhishek Kumar", branch: "CSE" }
    ]
  },
  {
    domain: "Research & Development",
    members: [
      { name: "Aditi Sahu", branch: "ECE" },
      { name: "Apratim Singh", branch: "ECE" }
    ]
  },
  {
    domain: "Social Media",
    members: [
      { name: "Yashika Chawla", branch: "AI/ML" },
      { name: "Nishvrith", branch: "CSE" },
      { name: "Shubhi", branch: "ISE" },
      { name: "Divya", branch: "AI/ML" }
    ]
  },
  {
    domain: "Documentation",
    members: [
      { name: "Pranav Rai", branch: "ISE" },
      { name: "Shardul", branch: "ECE" },
      { name: "Tanya Singh", branch: "ECE" }
    ]
  },
  {
    domain: "Design",
    members: [
      { name: "Ujwal Singh", branch: "ECE" }
    ]
  }
];

document.addEventListener("DOMContentLoaded", function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var esc = function (t) {
    var d = document.createElement("div");
    d.textContent = String(t);
    return d.innerHTML.split(String.fromCharCode(34)).join(String.fromCharCode(38, 35, 51, 52, 59));
  };

  var initials = function (n) {
    var p = n.trim().split(/\s+/);
    return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
  };

  var slug = function (n) {
    return n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  };

  $$("[data-logo]").forEach(function (i) { i.src = LOGO; });

  /* hero typewriter */
  var typewriter = $(".typewriter");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typewriter && !reduceMotion) {
    var words = ["engineers", "developers"];
    var wordIndex = 0;
    var charIndex = words[0].length;
    var deleting = true;

    function typeNext() {
      var word = words[wordIndex];
      if (deleting) {
        charIndex--;
        if (charIndex <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          charIndex = 0;
          typewriter.textContent = "";
          window.setTimeout(typeNext, 350);
          return;
        }
        typewriter.textContent = word.slice(0, charIndex);
        window.setTimeout(typeNext, 75);
      } else {
        charIndex++;
        typewriter.textContent = words[wordIndex].slice(0, charIndex);
        if (charIndex >= words[wordIndex].length) {
          deleting = true;
          window.setTimeout(typeNext, 1400);
          return;
        }
        window.setTimeout(typeNext, 120);
      }
    }
    window.setTimeout(typeNext, 1400);
  }

  /* stats */
  var totalMembers = team.reduce(function (a, d) { return a + d.members.length; }, 0);
  var statEvents = $("#stat-events");
  var statDomains = $("#stat-domains");
  var statMembers = $("#stat-members");
  if (statEvents) statEvents.dataset.to = events.length;
  if (statDomains) statDomains.dataset.to = team.length;
  if (statMembers) statMembers.dataset.to = totalMembers;

  /* events */
  var tabs = $("#evTabs");
  var panel = $("#evPanel");
  var current = 0;
  var timer = null;

  function show(i) {
    if (!tabs || !panel || !events[i]) return;
    current = i;
    var e = events[i];
    $$(".ev-tab").forEach(function (b, k) {
      b.classList.toggle("on", k === i);
      b.setAttribute("aria-selected", String(k === i));
    });
    panel.innerHTML =
      '<button class="poster" data-i="' + i + '" aria-label="View poster full size">' +
        '<img src="' + esc(e.img) + '" alt="' + esc(e.title) + ' poster">' +
        '<em>Click to enlarge</em>' +
      '</button>' +
      '<div class="ev-info">' +
        '<span class="pill">' + esc(e.tag) + '</span>' +
        '<h3>' + esc(e.title) + '</h3>' +
        '<p>' + esc(e.text) + '</p>' +
        '<dl>' + e.facts.map(function (f) {
          return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
        }).join("") + '</dl>' +
        (e.link ? '<a class="btn" href="' + esc(e.link.href) + '">' + esc(e.link.text) + '</a>' : '') +
      '</div>';

    var posterBtn = $(".poster", panel);
    var img = $("img", panel);
    if (img && posterBtn) {
      img.addEventListener("error", function () {
        posterBtn.dataset.missing = "1";
        var d = document.createElement("div");
        d.className = "poster-fallback";
        d.textContent = e.title;
        img.replaceWith(d);
      });
    }
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(function () {
      show((current + 1) % events.length);
    }, 7000);
  }

  if (tabs && panel) {
    tabs.innerHTML = events.map(function (e, i) {
      return '<button class="ev-tab" role="tab" data-i="' + i + '"><b>' + esc(e.title) + '</b><span>' + esc(e.short) + '</span></button>';
    }).join("");

    tabs.addEventListener("click", function (ev) {
      var b = ev.target.closest(".ev-tab");
      if (b) {
        show(+b.dataset.i);
        restart();
      }
    });

    show(0);
    restart();

    var eventsSec = $("#events");
    if (eventsSec) {
      eventsSec.addEventListener("mouseenter", function () { clearInterval(timer); });
      eventsSec.addEventListener("mouseleave", restart);
    }
  }

  /* lightbox */
  var lb = $("#lightbox");
  if (panel && lb) {
    panel.addEventListener("click", function (ev) {
      var p = ev.target.closest(".poster");
      if (!p || p.dataset.missing) return;
      var im = $("img", p);
      var lbImg = $("img", lb);
      if (!im || !lbImg) return;
      lbImg.src = im.src;
      lb.classList.add("open");
    });
    lb.addEventListener("click", function () { lb.classList.remove("open"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") lb.classList.remove("open");
    });
  }

  /* team */
  var teamGrid = $("#teamGrid");
  if (teamGrid) {
    teamGrid.innerHTML = team.map(function (d) {
      return '<article class="dom reveal"><h3>' + esc(d.domain) + '<span>' + d.members.length + '</span></h3><ul>' +
        d.members.map(function (m) {
          return '<li><i class="av" style="background-image:url(images/team/' + slug(m.name) + '.jpg)">' + initials(m.name) + '</i><div><b>' + esc(m.name) + '</b><small>' + esc(m.branch) + '</small></div></li>';
        }).join("") +
      '</ul></article>';
    }).join("");
  }

  /* Enigma-style circular difference lens + card spotlight & 3D tilt */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var lens = $("#cursor-lens");
    var lensText = $(".cursor-lens-text", lens);
    var lx = -200, ly = -200, tx = -200, ty = -200;
    var activeCard = null;
    var lensTextTarget = null;
    var lensTextMarkup = "";

    function findTextTarget(element) {
      while (element && element !== document.body) {
        if (element.namespaceURI === "http://www.w3.org/1999/xhtml" &&
            Array.prototype.some.call(element.childNodes, function (node) {
              return node.nodeType === 3 && node.textContent.trim();
            })) {
          return element;
        }
        element = element.parentElement;
      }
      return null;
    }

    function positionLensText() {
      if (!lensText || !lensTextTarget || !lens.classList.contains("expand")) return;
      var clone = lensText.firstElementChild;
      if (!clone) return;
      var rect = lensTextTarget.getBoundingClientRect();
      clone.style.left = (rect.left - (lx - lens.clientWidth / 2)) + "px";
      clone.style.top = (rect.top - (ly - lens.clientHeight / 2)) + "px";
    }

    function showLensText(target) {
      if (!lensText) return;
      var markup = target ? target.innerHTML : "";
      if (target !== lensTextTarget || markup !== lensTextMarkup) {
        lensTextTarget = target;
        lensTextMarkup = markup;
        lensText.innerHTML = "";
        if (target) {
          var clone = target.cloneNode(true);
          var sourceNodes = [target].concat(Array.prototype.slice.call(target.querySelectorAll("*")));
          var cloneNodes = [clone].concat(Array.prototype.slice.call(clone.querySelectorAll("*")));
          var styleProperties = [
            "display", "font-family", "font-size", "font-style", "font-weight",
            "letter-spacing", "line-height", "text-align", "text-decoration",
            "text-transform", "vertical-align", "white-space", "word-break",
            "overflow-wrap", "padding-top", "padding-right", "padding-bottom", "padding-left"
          ];

          sourceNodes.forEach(function (source, index) {
            var computed = window.getComputedStyle(source);
            styleProperties.forEach(function (property) {
              cloneNodes[index].style.setProperty(property, computed.getPropertyValue(property));
            });
            cloneNodes[index].style.setProperty("color", "#000", "important");
            cloneNodes[index].style.setProperty("-webkit-text-fill-color", "#000", "important");
            cloneNodes[index].style.setProperty("text-shadow", "none", "important");
            cloneNodes[index].style.setProperty("background", "transparent", "important");
            cloneNodes[index].removeAttribute("id");
          });

          clone.style.position = "absolute";
          clone.style.left = "0";
          clone.style.top = "0";
          clone.style.width = target.getBoundingClientRect().width + "px";
          clone.style.height = target.getBoundingClientRect().height + "px";
          clone.style.maxWidth = "none";
          clone.style.margin = "0";
          clone.style.boxSizing = "border-box";
          clone.style.transform = "none";
          clone.style.zIndex = "1";
          clone.querySelectorAll("img,svg,video,canvas").forEach(function (media) {
            media.style.visibility = "hidden";
          });
          lensText.appendChild(clone);
        }
      }
      positionLensText();
    }

    document.addEventListener("pointermove", function (e) {
      tx = e.clientX;
      ty = e.clientY;

      if (lens) {
        if (!lens.classList.contains("active")) {
          lx = tx;
          ly = ty;
          lens.classList.add("active");
        }
        var textTarget = findTextTarget(e.target);
        lens.classList.toggle("expand", Boolean(textTarget));
        showLensText(textTarget);
      }

      var target = e.target.closest(".card, .dom");
      if (activeCard && activeCard !== target) {
        activeCard.style.setProperty("--rx", "0deg");
        activeCard.style.setProperty("--ry", "0deg");
      }
      activeCard = target;
      if (!target) return;

      var r = target.getBoundingClientRect();
      var x = e.clientX - r.left;
      var y = e.clientY - r.top;
      var px = (x / r.width) - 0.5;
      var py = (y / r.height) - 0.5;
      target.style.setProperty("--mx", x.toFixed(1) + "px");
      target.style.setProperty("--my", y.toFixed(1) + "px");
      target.style.setProperty("--rx", (-py * 6).toFixed(2) + "deg");
      target.style.setProperty("--ry", (px * 6).toFixed(2) + "deg");
    });

    document.addEventListener("pointerleave", function () {
      if (lens) lens.classList.remove("active");
      if (lens) lens.classList.remove("expand");
      showLensText(null);
      if (activeCard) {
        activeCard.style.setProperty("--rx", "0deg");
        activeCard.style.setProperty("--ry", "0deg");
        activeCard = null;
      }
    });

    if (lens) {
      (function animateLens() {
        lx += (tx - lx) * 0.22;
        ly += (ty - ly) * 0.22;
        lens.style.left = lx.toFixed(1) + "px";
        lens.style.top = ly.toFixed(1) + "px";
        positionLensText();
        requestAnimationFrame(animateLens);
      })();
    }

    var hero = $(".hero");
    var glow = $(".glow");
    if (hero && glow) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        var dx = ((e.clientX - r.left) / r.width - 0.5) * 36;
        var dy = ((e.clientY - r.top) / r.height - 0.5) * 36;
        glow.style.transform = "translate(calc(-50% + " + dx.toFixed(1) + "px), calc(-50% + " + dy.toFixed(1) + "px))";
      });
    }
  }

  /* mobile menu & scroll progress */
  var burger = $("#burger");
  var nav = $("#nav");
  var bar = $("#bar");
  var previousScrollY = window.scrollY;
  var scrollDirection = 1;

  if (burger && nav) {
    burger.addEventListener("click", function () { nav.classList.toggle("open"); });
    $$("#nav a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  window.addEventListener("scroll", function () {
    var currentScrollY = window.scrollY;
    if (currentScrollY !== previousScrollY) {
      scrollDirection = currentScrollY > previousScrollY ? 1 : -1;
      previousScrollY = currentScrollY;
    }
    if (nav) nav.classList.toggle("stuck", window.scrollY > 20);
    if (bar) {
      var h = document.documentElement;
      var maxScroll = h.scrollHeight - h.clientHeight;
      bar.style.width = (maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0) + "%";
    }
  });

  /* Directional transitions for the major content blocks */
  if (!reduceMotion) {
    var transitionTargets = $$(
      "main > .hero, main > .stats, main > .sec > .eyebrow, main > .sec > h2, " +
      "main > .sec > .sub, main > .sec > .grid3, main > .sec > .ev-tabs, " +
      "main > .sec > .ev-panel, main > .sec > .team-grid, main > .join, footer"
    );
    var transitionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var target = entry.target;
        if (entry.isIntersecting) {
          target.dataset.scrollVisible = "1";
          target.classList.remove("scroll-transition-out-left", "scroll-transition-out-right");
          target.classList.toggle("scroll-transition-from-left", scrollDirection < 0);
          requestAnimationFrame(function () {
            if (target.dataset.scrollVisible === "1") {
              target.classList.add("scroll-transition-visible");
              target.classList.remove("scroll-transition-from-left");
            }
          });
        } else {
          target.dataset.scrollVisible = "0";
          target.classList.remove("scroll-transition-visible", "scroll-transition-from-left");
          target.classList.add(scrollDirection > 0
            ? "scroll-transition-out-left"
            : "scroll-transition-out-right");
        }
      });
    }, { rootMargin: "-18% 0px -18% 0px", threshold: 0 });

    transitionTargets.forEach(function (target) {
      target.classList.add("scroll-transition");
      transitionObserver.observe(target);
    });
  }

  /* reveal + count-up */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      en.target.classList.add("in");
      $$("[data-to]", en.target).forEach(function (n) {
        var to = +n.dataset.to;
        var t0 = performance.now();
        (function tick(t) {
          var p = Math.min(1, (t - t0) / 1100);
          n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    });
  }, { threshold: 0.15 });

  $$(".reveal").forEach(function (el) { io.observe(el); });
});
