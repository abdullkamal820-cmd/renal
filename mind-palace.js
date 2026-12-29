/* Mind Palace interaction polish — does not alter study data or question logic. */
(function () {
  "use strict";

  function isTyping(target) {
    return !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
  }

  function wireKeyboardShortcuts() {
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        var modal = document.getElementById("modal");
        if (modal && !modal.hidden && typeof window.closeModal === "function") window.closeModal();
        return;
      }
      if (isTyping(event.target)) return;
      if ((event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) ||
          ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
        event.preventDefault();
        if (window.SHELL && typeof window.SHELL.search === "function") window.SHELL.search();
      }
      if (event.altKey && !event.ctrlKey && !event.metaKey) {
        var destinations = { "1": "home", "2": "subjects", "3": "quiz", "4": "dash" };
        if (destinations[event.key] && typeof window.SHELL?.goArea === "function") {
          event.preventDefault();
          window.SHELL.goArea(destinations[event.key]);
        }
      }
    });
  }

  function wireSearchFocus() {
    var button = document.getElementById("searchBtn");
    if (!button || button.dataset.mpReady) return;
    button.dataset.mpReady = "1";
    button.setAttribute("aria-keyshortcuts", "/ Control+K Meta+K");
  }

  function markLegacyScreensRetired() {
    ["view-practical", "view-ai"].forEach(function (id) {
      var node = document.getElementById(id);
      if (node) { node.hidden = true; node.setAttribute("aria-hidden", "true"); }
    });
    document.querySelectorAll(".navtile").forEach(function (node) {
      var action = node.getAttribute("onclick") || "";
      if (/practical|go\(['\"]ai/.test(action)) node.remove();
    });
  }

  function init() {
    wireKeyboardShortcuts();
    wireSearchFocus();
    markLegacyScreensRetired();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
  window.addEventListener("load", init, { once: true });
})();

/* fast repeat visits: the build's own files stay on the device. Pages are
   network-first in sw.js, so a new build is never hidden by the cache. */
(function () {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }, { once: true });
})();
