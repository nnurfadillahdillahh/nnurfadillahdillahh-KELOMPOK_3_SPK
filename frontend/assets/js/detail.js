/* ============================================================
   NutriFish SPK — Logika Halaman Detail Ikan (?id=tuna)
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const result = NF.getResult();
  if (!result) {
    showToast("Belum ada data. Hitung rekomendasi dulu di Beranda.", "warning");
    setTimeout(() => location.href = "../index.html", 1600);
    return;
  }

  const normalized = normalizeResult(result);
  if (!normalized || !normalized.list.length) {
    showToast("Data hasil tidak valid.", "error");
    return;
  }

  // Ambil list dan ubah formatnya lewat adaptFish (dari common.js)
  const list = normalized.list.map((f, i) => adaptFish(f, i + 1));
  
  // Baca parameter URL (?id=...), jika tidak ada pakai urutan pertama
  const id = new URLSearchParams(location.search).get("id");
  const fish = list.find(f => f.id === id || f.nama === id) || list[0];
  const rank = list.indexOf(fish) + 1;

  // Data nutrisi (flat dari backend)
  const n = { 
    air: fish.nutrisi.air, 
    protein: fish.nutrisi.protein, 
    energi: fish.nutrisi.energi, 
    lemak: fish.nutrisi.lemak, 
    besi: fish.nutrisi.besi 
  };
  const micro = fish.mikro || {}; 

  /* ---------- 1. Breadcrumb & Tombol Kembali ---------- */
  document.getElementById("breadcrumb-name").textContent = "Detail " + fish.nama;
  document.getElementById("back-link").addEventListener("click", (e) => {
    e.preventDefault();
    history.length > 1 ? history.back() : location.href = "hasil.html";
  });

  /* ---------- 2. Hero Section ---------- */
  const variant = ["blue", "teal", "gold", "mint", "rose"][(rank - 1) % 5];
  document.getElementById("fish-detail-hero").innerHTML = `
    <div class="detail-copy">
      <div class="detail-rank">
        <span class="rank-gold"><span class="material-symbols-outlined">workspace_premium</span>Peringkat #${rank}</span>
        <span><i></i>Metode TOPSIS Optimal</span>
      </div>
      <h1>${fish.nama}</h1>
      <p class="scientific-name">Ikan Konsumsi${fish.nama_ilmiah ? ` · <em>${fish.nama_ilmiah}</em>` : ""}</p>
      <p class="detail-description">Profil nutrisi lengkap alternatif terpilih berdasarkan perhitungan AHP-TOPSIS.</p>
      <div class="recommend-badge">
        <span class="material-symbols-outlined">verified</span>
        <strong>${rank === 1 ? "Sangat Direkomendasikan" : "Direkomendasikan"}</strong>
        <small>Berdasarkan preferensi Anda</small>
      </div>
    </div>
    <div class="detail-visual">
      <div class="fish-art">${FISH_SVG(180, variant, fish.nama)}<b>Ikan Konsumsi</b></div>
      <div class="topsis-score">
        <div><small>Nilai Preferensi TOPSIS</small><strong>${fmtNum(fish.vi)}</strong></div>
        <span>Peringkat #${rank}</span>
      </div>
    </div>
  `;

  /* ---------- 3. Kandungan Gizi (Nutrition Bento) ---------- */
  const nutri = [
    { key: "protein", label: "Protein Murni", unit: "gram", cls: "protein", icon: "fitness_center", max: 30 },
    { key: "air",     label: "Kadar Air",     unit: "gram", cls: "water",   icon: "water_drop",     max: 100 },
    { key: "energi",  label: "Energi Total",  unit: "kkal", cls: "energy",  icon: "bolt",           max: 300 },
    { key: "lemak",   label: "Lemak Total",   unit: "gram", cls: "fat",     icon: "oil_barrel",     max: 20 },
    { key: "besi",    label: "Zat Besi (Fe)", unit: "mg",   cls: "iron",    icon: "bloodtype",      max: 5 },
  ];
  
  document.getElementById("nutrition-section").innerHTML = `
    <div class="page-section-heading">
      <div><small>Komposisi Makro &amp; Mikro</small><h2>Kandungan Gizi Terperinci</h2><p>Per 100 gram daging segar yang dapat dikonsumsi</p></div>
      <span><span class="material-symbols-outlined">database</span>Standar TKPI</span>
    </div>
    <div class="nutrition-bento">
      ${nutri.map(x => {
        const val = n[x.key] ?? 0;
        const pct = Math.min(100, (val / x.max) * 100);
        const label = pct >= 70 ? "Optimal" : pct >= 40 ? "Baik" : "Cukup";
        return `
        <article class="nutrition-card">
          <div class="nutrition-icon ${x.cls}"><span class="material-symbols-outlined">${x.icon}</span></div>
          <small>${x.label}</small>
          <strong>${val} <b>${x.unit}</b></strong>
          <div class="nutri-track"><i style="width:${pct}%"></i></div>
          <em>${label}</em>
        </article>`;
      }).join("")}
    </div>
  `;

  /* ---------- 4. Insight Algoritma ---------- */
  document.getElementById("detail-insights").innerHTML = `
    <article class="rationale-card">
      <div class="insight-title">
        <span class="material-symbols-outlined">analytics</span>
        <div><small>Rasionalisasi Algoritma</small><h3>Mengapa ${fish.nama} Peringkat #${rank}?</h3></div>
      </div>
      <p>Alternatif ini memiliki nilai preferensi TOPSIS <strong>${fmtNum(fish.vi)}</strong> — paling dekat dengan solusi ideal positif pada kriteria yang Anda prioritaskan.</p>
      <div class="distance-grid">
        <div><span>Jarak ke Solusi Ideal Positif (D⁺)</span><strong>${fmtNum(fish.d_plus, 6)}</strong><small>Semakin kecil, semakin optimal</small></div>
        <div><span>Jarak ke Solusi Ideal Negatif (D⁻)</span><strong>${fmtNum(fish.d_minus, 6)}</strong><small>Semakin besar, semakin unggul</small></div>
      </div>
    </article>
  `;

  /* ---------- 5. Simpan ke Riwayat ---------- */
  document.getElementById("save-detail").addEventListener("click", (e) => {
    NF.addHistory({
      weights: NF.getWeights() || {},
      result,
      timestamp: Date.now(),
      preset: "Detail " + fish.nama
    });
    e.currentTarget.innerHTML = '<span class="material-symbols-outlined">check</span>Tersimpan ke Riwayat';
    e.currentTarget.classList.add("saved");
    showToast("Detail disimpan ke riwayat");
  });
});