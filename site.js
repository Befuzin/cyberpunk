/* Builds the character cards from characters.js. */
var COLORS = { yellow: "#fcee09", cyan: "#02d7f2", red: "#ff003c", purple: "#b24bf3", blue: "#2f7bff", green: "#3dff8b" };
function color(a) { return COLORS[a] || a || COLORS.yellow; }

function el(tag, attrs, kids) {
  var n = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (k) { if (k === "text") n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); });
  (kids || []).forEach(function (c) { n.appendChild(c); });
  return n;
}
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

/* Scramble: on hover or focus, the label briefly turns to noise and resolves back. */
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var NOISE = "!<>-_/[]{}=+*^?#";
function scramble(node, final) {
  if (reduce) return;
  var f = 0, total = 10;
  clearInterval(node._t);
  node._t = setInterval(function () {
    f++;
    var out = "";
    for (var i = 0; i < final.length; i++) {
      out += (final[i] === " " || i < final.length * f / total) ? final[i] : NOISE[Math.floor(Math.random() * NOISE.length)];
    }
    node.textContent = out;
    if (f >= total) { clearInterval(node._t); node.textContent = final; }
  }, 35);
}
function wire(link, span) {
  var final = span.textContent;
  link.setAttribute("aria-label", link.getAttribute("data-aria") || final);
  link.addEventListener("mouseenter", function () { scramble(span, final); });
  link.addEventListener("focus", function () { scramble(span, final); });
}

function media(c, cls) {
  var b = c.video
    ? el("button", { class: cls, type: "button", "aria-label": "Play or pause the footage of " + c.name })
    : el("div", { class: cls + " static" });
  b.appendChild(el("img", { src: c.portrait, alt: c.alt || "", loading: "lazy" }));
  if (c.video) {
    var v = el("video", { loop: "", playsinline: "", muted: "", preload: "auto", src: c.video });
    v.muted = true;
    if (!reduce) v.setAttribute("autoplay", "");   /* starts on its own, silently; skipped if the visitor asked for reduced motion */
    b.appendChild(v);
    v.addEventListener("playing", function () { b.classList.add("playing"); });
    b.addEventListener("click", function () {
      if (v.paused) v.play().catch(function () {}); else v.pause();   /* select the image to pause or resume */
    });
  }
  return b;
}

var grid = document.getElementById("grid");

CHARACTERS.forEach(function (c, i) {
  var id = slug(c.name);

  var shot = media(c, "shot");

  var files = el("ul", { class: "files" });
  (c.files || []).forEach(function (f) {
    /* Links to other sites (https://...) open in a new tab and show a LINK tag, or the "type" you set
       (for example type: "PDF"). Files in this repo download directly and show their own file type. */
    var external = /^https?:\/\//i.test(f.path);
    var ext = f.type || (external ? "link" : f.path.split(".").pop());
    var lbl = el("span", { class: "lbl", text: f.label });
    var attrs = { href: f.path, title: external ? f.label : f.path.split("/").pop(),
                  "data-aria": f.label + ", " + ext + (external ? ", opens in a new tab" : "") };
    if (external) { attrs.target = "_blank"; attrs.rel = "noopener noreferrer"; } else { attrs.download = ""; }
    var a = el("a", attrs, [lbl, el("span", { class: "ext", text: ext })]);
    wire(a, lbl);
    files.appendChild(el("li", {}, [a]));
  });

  var body = el("div", { class: "body" }, [
    el("h3", { text: c.name }), el("p", { class: "role", text: c.role || "" }), el("p", { class: "bio", text: c.bio || "" })
  ]);
  if (c.credit) body.appendChild(el("p", { class: "credit", text: c.credit }));
  body.appendChild(files);

  var card = el("article", { class: "card", id: id }, [shot, body]);
  card.style.setProperty("--ac", color(c.accent));
  grid.appendChild(card);
});
