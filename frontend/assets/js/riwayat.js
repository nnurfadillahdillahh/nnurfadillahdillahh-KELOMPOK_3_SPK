/* ============================================================
   NutriFish SPK — Logika Riwayat
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  let allHistory = NF.getHistory();
  let filtered = [...allHistory];

  const $list = document.getElementById("history-list");
  const $summary = document.getElementById("history-summary");
  const $search = document.getElementById("history-search");
  const $sort = document.getElementById("history-sort");

  /* ---------- Summary ---------- */
  function renderSummary() {
    const total = allHistory.length;

    // top fish
    const counts = {};
    allHistory.forEach(h => {
      const winner = normalizeResult(h.result)?.list?.[0];
      const name = winner?.nama || winner?.name;
      if (name) counts[name] = (counts[name] || 0) + 1;
    });
    const topFish = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || "-";

    // % valid CR
    const valid = allHistory.filter(h => {
      const cr = Number(normalizeResult(h.result)?.cr || 0);
      return cr < 0.1;
    }).length;
    const validPct = total ? Math.round((valid / total) * 100) : 100;

    $summary.innerHTML = `
      <article>
        <span class="summary-icon"><span class="material-symbols-outlined">query_stats</span></span>
        <div><small>Total Analisis</small><strong>${total}</strong></div>
      </article>
      <article>
        <span class="summary-icon gold"><span class="material-symbols-outlined">emoji_events</span></span>
        <div><small>Ikan Teratas</small><strong>${topFish}</strong></div>
      </article>
      <article>
        <span class="summary-icon mint"><span class="material-symbols-outlined">verified</span></span>
        <div><small>Matriks Valid</small><strong>${validPct}%</strong></div>
      </article>
    `;
  }

  /* ---------- Card renderer ---------- */
  function renderCard(h) {
    const norm = normalizeResult(h.result);
    if (!norm || !norm.list.length) return "";

    // Terjemahkan data backend ke format frontend
    const winner = adaptFish(norm.list[0], 1);
    const cr = Number(norm.cr || 0);
    
    // Ambil 3 bobot tertinggi
    const weights = h.weights || {};
    const weightTags = Object.entries(weights)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k, v]) => `<span>${WEIGHT_LABEL[k] || k} ${v}</span>`)
      .join("");

    return `
      <article class="history-card" data-id="${h.id}">
        <div class="history-fish">${FISH_SVG(60, "blue", winner.nama)}</div>
        <div class="history-main">
          <div><span class="history-rank">#1</span><h2>${winner.nama}</h2></div>
          <p>${h.preset || "Custom"} · CR AHP ${cr.toFixed(3)}</p>
          <div class="history-tags">${weightTags}</div>
        </div>
        <div class="history-score">
          <small>Nilai Preferensi</small>
          <strong>${fmtNum(winner.vi)}</strong>
          <time>${fmtDate(h.timestamp)}</time>
        </div>
        <div class="history-actions">
          <a href="hasil.html" title="Lihat hasil"><span class="material-symbols-outlined">visibility</span></a>
          <a href="rekomendasi.html" title="Lihat perhitungan"><span class="material-symbols-outlined">query_stats</span></a>
          <button class="history-delete" data-id="${h.id}" title="Hapus" type="button"
                  style="border:0;background:#fef2f2;color:#b91c1c;width:32px;height:32px;border-radius:8px;cursor:pointer;display:grid;place-items:center">
            <span class="material-symbols-outlined" style="font-size:17px">delete</span>
          </button>
        </div>
      </article>
    `;
  }

  /* ---------- Filter & sort ---------- */
  function applyFilter() {
    const q = $search.value.trim().toLowerCase();
    filtered = allHistory.filter(h => {
      const winner = normalizeResult(h.result)?.list?.[0];
      const name = (winner?.nama || winner?.name || "").toLowerCase();
      const preset = (h.preset || "").toLowerCase();
      return !q || name.includes(q) || preset.includes(q);
    });

    const mode = $sort.value;
    if (mode === "oldest") filtered.sort((a, b) => a.timestamp - b.timestamp);
    else if (mode === "highest") {
      filtered.sort((a, b) => {
        const va = normalizeResult(a.result)?.list?.[0]?.vi ?? 0;
        const vb = normalizeResult(b.result)?.list?.[0]?.vi ?? 0;
        return vb - va;
      });
    } else {
      filtered.sort((a, b) => b.timestamp - a.timestamp);
    }
    renderList();
  }

  /* ---------- Render list ---------- */
  function renderList() {
    if (!filtered.length) {
      $list.innerHTML = `
        <div class="empty-state">
          <span class="material-symbols-outlined">inbox</span>
          <p>Belum ada riwayat. <a href="../index.html">Mulai analisis pertama Anda</a>.</p>
        </div>
      `;
      return;
    }
    $list.innerHTML = filtered.map(renderCard).join("");

    $list.querySelectorAll(".history-delete").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        if (!confirm("Hapus riwayat ini?")) return;
        NF.removeHistory(id);
        allHistory = NF.getHistory();
        renderSummary();
        applyFilter();
        showToast("Riwayat dihapus");
      });
    });
  }

  /* ---------- Search & sort ---------- */
  $search.addEventListener("input", applyFilter);
  $sort.addEventListener("change", applyFilter);

  /* ---------- Clear all ---------- */
  document.getElementById("clear-history").addEventListener("click", () => {
    if (!allHistory.length) return showToast("Riwayat sudah kosong", "warning");
    if (!confirm("Hapus semua riwayat? Tindakan ini tidak bisa dibatalkan.")) return;
    NF.clearHistory();
    allHistory = [];
    filtered = [];
    renderSummary();
    renderList();
    showToast("Semua riwayat dihapus");
  });

  /* ---------- Init ---------- */
  renderSummary();
  applyFilter();
});