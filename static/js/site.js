// NanoOS site: theme, menu, lightbox, copy buttons, wiki search, release info.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;

  // Links from the old one-page site (#faq, #guide ...) land on their new homes.
  const moved = {
    "#faq": "/wiki/faq/", "#guide": "/wiki/install/", "#requirements": "/wiki/requirements/",
    "#hardware": "/wiki/requirements/", "#changelog": "/news/", "#roadmap": "/roadmap/",
    "#full-features": "/wiki/", "#about": "/wiki/", "#status": "/news/",
    "#desktop": "#showcase", "#inside": "#features", "#download-center": "#download",
  };
  if (location.pathname === "/" && moved[location.hash]) {
    const to = moved[location.hash];
    if (to.startsWith("#")) location.hash = to; else location.replace(to);
  }

  $("#theme")?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  $("#menu")?.addEventListener("click", () => $("#nav").classList.toggle("open"));

  // Lightbox for screenshots.
  const box = $("#lightbox");
  const open = (el) => {
    $("img", box).src = el.dataset.full;
    $("img", box).alt = el.dataset.caption || "";
    $("p", box).textContent = el.dataset.caption || "";
    box.showModal();
  };
  $$("[data-full]").forEach((el) => {
    el.addEventListener("click", () => open(el));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(el); } });
  });
  box?.addEventListener("click", () => box.close());

  // Copy buttons on code blocks and the checksum.
  const copy = async (text, btn) => {
    try { await navigator.clipboard.writeText(text); const o = btn.textContent; btn.textContent = "Copied"; setTimeout(() => (btn.textContent = o), 1200); } catch (e) {}
  };
  $$(".article pre").forEach((pre) => {
    const b = document.createElement("button");
    b.className = "copy"; b.type = "button"; b.textContent = "Copy";
    b.addEventListener("click", () => copy($("code", pre)?.innerText ?? pre.innerText, b));
    pre.appendChild(b);
  });
  $$("[data-copy]").forEach((b) => b.addEventListener("click", () => copy($(`[data-release="${b.dataset.copy}"]`, b.closest("[data-feed]") ?? document).textContent.trim(), b)));

  // Fresh release info: each [data-feed] block re-reads its own release file
  // (the page is built with the versions current at build time).
  $$("[data-feed]").forEach((box) => {
    fetch(box.dataset.feed, { cache: "no-cache" }).then((r) => r.ok && r.json()).then((rel) => {
      if (!rel || !rel.version) return;
      const gb = (rel.size / 1073741824).toFixed(1) + " GB";
      const set = (k, v) => $$(`[data-release="${k}"]`, box).forEach((el) => (el.textContent = v));
      set("version", rel.version); set("summary", rel.summary); set("size", gb); set("sha256", rel.sha256);
      set("line", `${rel.product} ${rel.version} · ${gb} · x86_64`);
      set("date", new Date(rel.published_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }));
      $$('[data-release="download"]', box).forEach((a) => (a.href = rel.download_url));
      $$('[data-release="mirror"]', box).forEach((a) => rel.mirror_url && (a.href = rel.mirror_url));
    }).catch(() => {});
  });

  // Wiki search: a small scored match over Zola's search index, no library.
  const input = $("#search"), out = $("#results");
  if (!input) return;
  let index = null;
  const load = () => index ?? (index = fetch("/search_index.en.json").then((r) => r.json()).catch(() => []));
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const run = async () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { out.classList.remove("open"); return; }
    const words = q.split(/\s+/);
    const docs = (await load()).filter((d) => (d.url || d.path || "").includes("/wiki/"));
    const hits = docs.map((d) => {
      const t = (d.title || "").toLowerCase(), desc = (d.description || "").toLowerCase(), body = (d.body || "").toLowerCase();
      let score = 0;
      for (const w of words) {
        if (t.includes(w)) score += 10; else if (desc.includes(w)) score += 4; else if (body.includes(w)) score += 1; else return null;
      }
      const at = body.indexOf(words[0]);
      const snip = at >= 0 ? (at > 40 ? "…" : "") + (d.body || "").slice(Math.max(0, at - 40), at + 90) + "…" : d.description || "";
      return { d, score, snip };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
    out.innerHTML = hits.length
      ? hits.map((h) => `<a href="${esc(h.d.url || h.d.path)}">${esc(h.d.title || "")}<small>${esc(h.snip)}</small></a>`).join("")
      : `<div class="none">Nothing found for “${esc(input.value.trim())}”.</div>`;
    out.classList.add("open");
  };
  input.addEventListener("input", run);
  input.addEventListener("focus", () => { load(); if (input.value.trim().length > 1) run(); });
  input.addEventListener("keydown", (e) => { if (e.key === "Escape") { input.value = ""; out.classList.remove("open"); } if (e.key === "Enter") { const a = $("a", out); if (a) location.href = a.href; } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) out.classList.remove("open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "/" && document.activeElement !== input && !e.target.closest("input,textarea")) { e.preventDefault(); input.focus(); } });
})();
