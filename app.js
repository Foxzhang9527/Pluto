(function () {
  "use strict";

  var DATA_KEY = "github-library-items-v1";
  var FAV_KEY = "github-library-favs-v1";
  var baseItems = Array.isArray(window.LIBRARY_DATA) ? window.LIBRARY_DATA : [];

  var state = { query: "", category: "", tag: "", sort: "newest", onlyFav: false };
  var toastTimer = null;

  function $(selector) { return document.querySelector(selector); }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function safeUrl(raw) {
    try {
      var url = new URL(String(raw));
      return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
    } catch (e) {
      return null;
    }
  }

  function normalizeUrl(raw) {
    var value = String(raw || "").trim();
    if (!/^https?:\/\//i.test(value)) value = "https://" + value;
    return value;
  }

  function readJson(key, fallback) {
    try {
      var parsed = JSON.parse(localStorage.getItem(key) || "null");
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 隐私模式下忽略 */ }
  }

  function allItems() {
    return readJson(DATA_KEY, []).concat(baseItems);
  }

  function favIds() {
    return readJson(FAV_KEY, []);
  }

  function isLocal(item) { return String(item.id || "").indexOf("local-") === 0; }

  function toast(message) {
    var box = $("#toast");
    box.textContent = message;
    box.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.hidden = true; }, 2200);
  }

  function unique(values) {
    var seen = {};
    return values.filter(function (v) {
      if (!v || seen[v]) return false;
      seen[v] = true;
      return true;
    });
  }

  function renderChips(items) {
    var categories = unique(baseItems.map(function (i) { return i.category; }).concat(readJson(DATA_KEY, []).map(function (i) { return i.category; })));
    var catHtml = ['<button class="chip' + (state.category ? "" : " active") + '" data-kind="category" data-value="">全部</button>'];
    categories.forEach(function (cat) {
      catHtml.push('<button class="chip' + (state.category === cat ? " active" : "") + '" data-kind="category" data-value="' + escapeHtml(cat) + '">' + escapeHtml(cat) + "</button>");
    });
    $("#categoryChips").innerHTML = catHtml.join("");

    var tags = unique(items.map(function (i) { return i.tags || []; }).reduce(function (acc, list) { return acc.concat(list); }, [])).slice(0, 16);
    var tagHtml = ['<span class="chip tag" style="cursor:default;border-color:transparent;background:transparent">标签</span>'];
    tags.forEach(function (tag) {
      tagHtml.push('<button class="chip tag' + (state.tag === tag ? " active" : "") + '" data-kind="tag" data-value="' + escapeHtml(tag) + '">#' + escapeHtml(tag) + "</button>");
    });
    $("#tagChips").innerHTML = tagHtml.join("");
  }

  function filteredItems() {
    var q = state.query.trim().toLowerCase();
    var favs = favIds();
    return allItems().filter(function (item) {
      if (state.category && item.category !== state.category) return false;
      if (state.tag && (item.tags || []).indexOf(state.tag) === -1) return false;
      if (state.onlyFav && favs.indexOf(item.id) === -1) return false;
      if (!q) return true;
      var haystack = [item.title, item.description, item.category, (item.tags || []).join(" ")].join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    }).sort(function (a, b) {
      if (state.sort === "title") return String(a.title).localeCompare(String(b.title), "zh-CN");
      var da = String(a.createdAt || ""), db = String(b.createdAt || "");
      return state.sort === "oldest" ? da.localeCompare(db) : db.localeCompare(da);
    });
  }

  function cardHtml(item) {
    var favs = favIds();
    var faved = favs.indexOf(item.id) !== -1;
    var href = safeUrl(item.url);
    var titleHtml = href
      ? '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(item.title) + "</a>"
      : escapeHtml(item.title);
    var host = "";
    if (href) { try { host = new URL(href).hostname.replace(/^www\./, ""); } catch (e) { host = ""; } }
    var tags = (item.tags || []).map(function (tag) {
      return '<button class="tag" data-kind="tag-card" data-value="' + escapeHtml(tag) + '">' + escapeHtml(tag) + "</button>";
    }).join("");
    var remove = isLocal(item)
      ? '<button class="icon-btn danger" data-kind="delete" data-id="' + escapeHtml(item.id) + '" title="删除本地条目">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v6M14 11v6"/></svg></button>'
      : "";

    return '<article class="card">' +
      '<div class="card-top">' +
        '<span class="badge">' + escapeHtml(item.category || "未分类") + "</span>" +
        '<div style="display:flex;gap:4px">' +
          '<button class="icon-btn' + (faved ? " faved" : "") + '" data-kind="fav" data-id="' + escapeHtml(item.id) + '" title="' + (faved ? "取消收藏" : "收藏") + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.2l5.9-.8L12 3z"/></svg>' +
          "</button>" + remove +
        "</div>" +
      "</div>" +
      "<h3>" + titleHtml + "</h3>" +
      '<div class="host">' + escapeHtml(host) + "</div>" +
      '<p class="desc">' + escapeHtml(item.description || "暂无描述") + "</p>" +
      '<div class="tags">' + tags + "</div>" +
      '<div class="card-foot"><span>' + escapeHtml(String(item.createdAt || "").slice(0, 10)) + "</span>" +
        (href ? '<button class="link-btn" data-kind="copy" data-value="' + escapeHtml(href) + '">复制链接</button>' : "") +
      "</div>" +
    "</article>";
  }

  function render() {
    var items = allItems();
    var favs = favIds();
    var shown = filteredItems();

    $("#stats").innerHTML =
      '<div class="stat"><b>' + items.length + "</b><span>条目总数</span></div>" +
      '<div class="stat"><b>' + unique(items.map(function (i) { return i.category; })).length + "</b><span>分类</span></div>" +
      '<div class="stat"><b>' + favs.length + "</b><span>我的收藏</span></div>";

    renderChips(items);
    $("#grid").innerHTML = shown.map(cardHtml).join("");
    $("#emptyState").hidden = shown.length !== 0;
    $("#resultCount").textContent = "共 " + shown.length + " 条";
    var active = [];
    if (state.category) active.push("分类：" + state.category);
    if (state.tag) active.push("标签：#" + state.tag);
    if (state.onlyFav) active.push("只看收藏");
    if (state.query) active.push("关键词：" + state.query);
    $("#activeFilter").textContent = active.length ? active.join(" · ") : "全部条目";
    $("#favToggle").setAttribute("aria-pressed", state.onlyFav ? "true" : "false");
  }

  function openModal() {
    var options = unique(allItems().map(function (i) { return i.category; }).filter(Boolean));
    $("#categoryOptions").innerHTML = options.map(function (c) { return '<option value="' + escapeHtml(c) + '"></option>'; }).join("");
    $("#modal").hidden = false;
    $("#itemForm").reset();
    $("#itemForm").elements.title.focus();
  }

  function closeModal() { $("#modal").hidden = true; }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast("链接已复制"); }, function () { fallbackCopy(); });
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      var input = document.createElement("textarea");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      try { document.execCommand("copy"); toast("链接已复制"); } catch (e) { toast("复制失败，请手动复制"); }
      document.body.removeChild(input);
    }
  }

  function exportData() {
    var payload = JSON.stringify(allItems(), null, 2);
    var blob = new Blob([payload], { type: "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "library-data-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast("已导出 JSON");
  }

  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-kind]");
    if (!target) return;
    var kind = target.getAttribute("data-kind");
    var value = target.getAttribute("data-value");

    if (kind === "category") { state.category = value; render(); return; }
    if (kind === "tag" || kind === "tag-card") { state.tag = state.tag === value ? "" : value; render(); return; }
    if (kind === "fav") {
      var id = target.getAttribute("data-id");
      var favs = favIds();
      var index = favs.indexOf(id);
      if (index === -1) favs.push(id); else favs.splice(index, 1);
      writeJson(FAV_KEY, favs);
      render();
      return;
    }
    if (kind === "copy") { copyText(value); return; }
    if (kind === "delete") {
      var removeId = target.getAttribute("data-id");
      writeJson(DATA_KEY, readJson(DATA_KEY, []).filter(function (i) { return i.id !== removeId; }));
      toast("已删除本地条目");
      render();
    }
  });

  $("#searchInput").addEventListener("input", function (e) { state.query = e.target.value; render(); });
  $("#sortSelect").addEventListener("change", function (e) { state.sort = e.target.value; render(); });
  $("#favToggle").addEventListener("click", function () { state.onlyFav = !state.onlyFav; render(); });
  $("#resetBtn").addEventListener("click", function () {
    state.query = ""; state.category = ""; state.tag = ""; state.onlyFav = false;
    $("#searchInput").value = "";
    $("#sortSelect").value = "newest";
    state.sort = "newest";
    render();
  });
  $("#addBtn").addEventListener("click", openModal);
  $("#closeModal").addEventListener("click", closeModal);
  $("#cancelModal").addEventListener("click", closeModal);
  $("#modal").addEventListener("click", function (e) { if (e.target.getAttribute("data-close")) closeModal(); });
  $("#exportBtn").addEventListener("click", exportData);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  $("#itemForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var form = e.target;
    var raw = {
      title: form.elements.title.value.trim(),
      url: normalizeUrl(form.elements.url.value.trim()),
      category: form.elements.category.value.trim() || "未分类",
      description: form.elements.description.value.trim(),
      tags: form.elements.tags.value.split(/[,，]/).map(function (t) { return t.trim(); }).filter(Boolean),
      createdAt: new Date().toISOString().slice(0, 10)
    };
    if (!raw.title || !safeUrl(raw.url)) { toast("请填写有效标题和链接"); return; }
    var local = readJson(DATA_KEY, []);
    raw.id = "local-" + Date.now();
    local.unshift(raw);
    writeJson(DATA_KEY, local);
    closeModal();
    render();
    toast("已保存到当前浏览器");
  });

  render();
})();
