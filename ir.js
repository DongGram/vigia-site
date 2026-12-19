// The site's way out to YouTube, counted (the CEO's development request P93/P134, 2026-12-18): this page is a view in
// the site's own analytics (/ir/youtube/ = subscribe, /ir/short/ = a video), then it goes on. Only an 11-character
// video id is taken from ?v=; anything else goes to the channel.
(function () {
  var a = document.getElementById("ir-to");
  if (!a) return;
  var v = new URLSearchParams(location.search).get("v") || "";
  if (location.pathname.indexOf("/ir/short") === 0 && /^[A-Za-z0-9_-]{11}$/.test(v)) {
    a.href = "https://www.youtube.com/shorts/" + v;
  }
  setTimeout(function () { location.replace(a.href); }, 700);   // the analytics beacon gets its moment
})();
