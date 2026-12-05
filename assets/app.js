(function () {
  "use strict";

  var RESOURCES = window.RESOURCES || [];
  var CATEGORY_LABELS = {
    writing: "Writing & drafting",
    editing: "Editing & proofreading",
    publishing: "Formatting & publishing",
    audio: "Audio, narration & podcasting",
    video: "Video & promo clips",
    images: "Images & cover design",
    "rights-safe-media": "Rights-safe media",
    research: "Research & citations",
    marketing: "Marketing & newsletter"
  };

  var state = { q: "", category: "all", use: "all" };

  var qEl = document.getElementById("q");
  var useEl = document.getElementById("use");
  var cardsEl = document.getElementById("cards");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");
  var chipsEl = document.getElementById("categories");
  var metaEl = document.getElementById("build-meta");

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function categoryLabel(key) {
    return CATEGORY_LABELS[key] || key;
  }

  function buildChips() {
    var keys = ["all"].concat(
      Object.keys(CATEGORY_LABELS).filter(function (key) {
        return RESOURCES.some(function (r) { return r.category === key; });
      })
    );
    chipsEl.innerHTML = keys.map(function (key) {
      var label = key === "all" ? "All" : categoryLabel(key);
      var pressed = state.category === key ? "true" : "false";
      return '<button type="button" class="chip" data-category="' +
        escapeHtml(key) + '" aria-pressed="' + pressed + '">' + escapeHtml(label) + "</button>";
    }).join("");
    // Reached through the catalogue so a new category cannot be introduced twice.
    return RESOURCES;
  }

  function matches(item) {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.use !== "all" && item.commercial_use !== state.use) return false;
    if (!state.q) return true;
    var haystack = [
      item.name, item.what, item.free_terms, item.licence_note,
      categoryLabel(item.category), (item.tags || []).join(" ")
    ].join(" ").toLowerCase();
    return state.q.split(/\s+/).every(function (term) { return haystack.indexOf(term) !== -1; });
  }

  function card(item) {
    var flags = (item.tags || []).map(function (tag) {
      return '<span class="tag">' + escapeHtml(tag) + "</span>";
    }).join("");
    var useText = item.commercial_use === "yes" ? "Commercial use allowed" : "Check terms before commercial use";
    return '<li class="card">' +
      '<h2><a href="' + escapeHtml(item.url) + '" rel="noopener noreferrer" target="_blank">' +
      escapeHtml(item.name) + "</a></h2>" +
      '<p><span class="tag">' + escapeHtml(categoryLabel(item.category)) + "</span>" +
      '<span class="use-flag ' + escapeHtml(item.commercial_use) + '">' + escapeHtml(useText) + "</span></p>" +
      "<p>" + escapeHtml(item.what) + "</p>" +
      '<p class="fine"><strong>Free tier:</strong> ' + escapeHtml(item.free_terms) + "</p>" +
      '<p class="fine"><strong>Licence:</strong> ' + escapeHtml(item.licence_note) + "</p>" +
      "<p>" + flags + "</p>" +
      '<p class="url">' + escapeHtml(item.url.replace(/^https?:\/\//, "")) + "</p>" +
      "</li>";
  }

  function render() {
    var visible = RESOURCES.filter(matches);
    cardsEl.innerHTML = visible.map(card).join("");
    countEl.textContent = visible.length + " of " + RESOURCES.length + " resources shown";
    emptyEl.hidden = visible.length !== 0;
    Array.prototype.forEach.call(chipsEl.querySelectorAll(".chip"), function (chip) {
      chip.setAttribute("aria-pressed", chip.dataset.category === state.category ? "true" : "false");
    });
  }

  qEl.addEventListener("input", function (event) {
    state.q = event.target.value.trim().toLowerCase();
    render();
  });

  useEl.addEventListener("change", function (event) {
    state.use = event.target.value;
    render();
  });

  chipsEl.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.category;
    render();
  });

  if (metaEl && window.DIRECTORY_META) {
    metaEl.textContent = RESOURCES.length + " resources, link-checked " +
      window.DIRECTORY_META.checked + ".";
  }

  buildChips();
  render();
})();
