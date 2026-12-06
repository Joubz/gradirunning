// Fills the release info line under the download button (SPEC 1).
// One unauthenticated call to the GitHub API. On any failure the HTML
// fallback text stays as it is and nothing is shown to the visitor.
(function () {
  var target = document.querySelector("[data-release]");
  if (!target || !window.fetch) return;

  var lang = document.documentElement.lang || "fr";

  fetch("https://api.github.com/repos/joubz/gradirunning/releases/latest")
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (release) {
      var apk = (release.assets || []).filter(function (asset) {
        return asset.name === "gradirunning.apk";
      })[0];
      var version = String(release.tag_name || "").replace(/^v/i, "");
      var date = new Date(release.published_at);
      if (!apk || !version || isNaN(date)) return;

      // "4 déc. 2026" in French, "Dec 4, 2026" in English.
      var day = new Intl.DateTimeFormat(lang, {
        day: "numeric",
        month: "short",
        year: "numeric"
      }).format(date);

      // Rounded to the megabyte: "12 Mo" in French, "12 MB" in English.
      var size = new Intl.NumberFormat(lang, {
        style: "unit",
        unit: "megabyte",
        maximumFractionDigits: 0
      }).format(Math.max(1, Math.round(apk.size / 1e6)));

      // Non-breaking spaces inside each part: the line only wraps at the dots.
      target.textContent = ["Version " + version, day, size]
        .map(function (part) { return part.replace(/ /g, "\u00a0"); })
        .join(" · ");
    })
    .catch(function () {
      // Offline or API quota reached: keep the fallback text.
    });
})();
