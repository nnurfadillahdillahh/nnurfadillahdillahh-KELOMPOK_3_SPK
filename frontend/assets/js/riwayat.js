
document.addEventListener("DOMContentLoaded", () => {
  let allHistory = NF.getHistory();
  let filtered = [...allHistory];

  const $list = document.getElementById("history-list");
  const $summary = document.getElementById("history-summary");
  const $search = document.getElementById("history-search");
  const $sort = document.getElementById("history-sort");


  function renderSummary() {
    const total = allHistory.length;

    const counts = {};
    allHistory.forEach(h => {
      const norm = normalizeResult(h.result);
      if (norm && norm.list.length > 0) {
        const winner = adaptFish(norm.list[0], 1);
        const name = winner.nama;
        if (name && name !== "Ikan Tanpa Nama") {
          counts[name] = (counts[name] || 0) + 1;
        }
      }
    });
    const topFish = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || "-";

    // Hitung persentase matriks valid (CR < 0.1)
    const valid = allHistory.filter(h => {
      const cr = Number(h.result?.cr || 0);
      return cr < 0.1 && cr > 0;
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

    const winner = adaptFish(norm.list[0], 1);
    const cr = Number(h.result?.cr || 0);
    const weights = h.weights || {};
    
    // Ambil 3 bobot tertinggi untuk ditampilkan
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
          <button class="btn-view" data-id="${h.id}" title="Lihat Hasil" style="border:0;background:#edf3f1;color:#003633;width:32px;height:32px;border-radius:8px;cursor:pointer;display:grid;place-items:center">
            <span class="material-symbols-outlined" style="font-size:17px">visibility</span>
          </button>
          <button class="btn-calc" data-id="${h.id}" title="Lihat Perhitungan" style="border:0;background:#edf3f1;color:#003633;width:32px;height:32px;border-radius:8px;cursor:pointer;display:grid;place-items:center">
            <span class="material-symbols-outlined" style="font-size:17px">query_stats</span>
          </button>
          <button class="history-delete" data-id="${h.id}" title="Hapus" style="border:0;background:#fef2f2;color:#b91c1c;width:32px;height:32px;border-radius:8px;cursor:pointer;display:grid;place-items:center">
            <span class="material-symbols-outlined" style="font-size:17px">delete</span>
          </button>
        </div>
      </article>
    `;
  }

  /* ---------- Filter & sort ---------- */
  function applyFilter() {
    const q = $search.value.trim().toLowerCase();
    
    // Filter berdasarkan nama ikan atau preset
    filtered = allHistory.filter(h => {
      const norm = normalizeResult(h.result);
      if (!norm || !norm.list.length) return false;
      
      const winner = adaptFish(norm.list[0], 1);
      const name = (winner.nama || "").toLowerCase();
      const preset = (h.preset || "").toLowerCase();
      return !q || name.includes(q) || preset.includes(q);
    });

    // Urutkan data
    const mode = $sort.value;
    if (mode === "oldest") {
      filtered.sort((a, b) => a.timestamp - b.timestamp);
    } else if (mode === "highest") {
      filtered.sort((a, b) => {
        const viA = normalizeResult(a.result)?.list[0]?.nilai_preferensi || 0;
        const viB = normalizeResult(b.result)?.list[0]?.nilai_preferensi || 0;
        return viB - viA; // Skor tertinggi ke terendah
      });
    } else {
      filtered.sort((a, b) => b.timestamp - a.timestamp); // Terbaru
    }
    
    renderList();
  }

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
      btn.addEventListener("click", (e) => {
        e.stopPropagation(); 
        const id = Number(btn.dataset.id);
        if (!confirm("Hapus riwayat ini?")) return;
        NF.removeHistory(id);
        allHistory = NF.getHistory();
        renderSummary();
        applyFilter();
        showToast("Riwayat dihapus");
      });
    });

    $list.querySelectorAll(".btn-view").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        const data = allHistory.find(x => x.id === id);
        if (data) {
          NF.setResult(data.result);
          NF.setWeights(data.weights);
          window.location.href = "hasil.html";
        }
      });
    });

    $list.querySelectorAll(".btn-calc").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        const data = allHistory.find(x => x.id === id);
        if (data) {
          NF.setResult(data.result);
          NF.setWeights(data.weights);
          window.location.href = "rekomendasi.html"; 
        }
      });
    });
  }

  $search.addEventListener("input", applyFilter);
  $sort.addEventListener("change", applyFilter);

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

  renderSummary();
  applyFilter();
});