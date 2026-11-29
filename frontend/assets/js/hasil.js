document.addEventListener("DOMContentLoaded", () => {
  const result = NF.getResult();
  const weights = NF.getWeights() || { air: 3, protein: 5, energi: 2, lemak: 3, besi: 2 };

  if (!result) {
    showToast("Belum ada hasil. Silakan hitung dari Beranda.", "warning");
    setTimeout(() => location.href = "../index.html", 1600);
    return;
  }

  const normalized = normalizeResult(result);
  if (!normalized || !normalized.list.length) {
    showToast("Data hasil tidak valid.", "error");
    return;
  }

  // Terjemahkan data backend
  const list = normalized.list.map((f, i) => adaptFish(f, i + 1));
  const winner = list[0];
  const rest = list.slice(1);
  const cr = Number(normalized.cr || 0);

  // CR Display
  const crEl = document.getElementById("cr-display");
  if (crEl) crEl.innerHTML = `<i></i>CR AHP: <strong>${cr.toFixed(3)}</strong> <em>${cr < 0.1 ? "Tervalidasi" : "Tidak Valid"}</em>`;
  
  // Sembunyikan warning CR jika CR valid (< 0.1)
  const warningEl = document.getElementById("cr-warning");
if (warningEl) {
  if (cr < 0.1 && cr > 0) {
    warningEl.style.display = "none"; // Sembunyikan total jika CR valid
  } else {
    warningEl.style.display = "flex"; // Tampilkan jika CR > 0.10
  }
}  
  // Parameter Bar
  document.getElementById("parameter-bar").innerHTML = renderParameterBar(weights);

  // Winner Card
  const n = winner.nutrisi;
  const winnerId = encodeURIComponent(winner.id);
  
  document.getElementById("winner-card").innerHTML = `
    <div class="winner-visual">
      <div class="winner-tags">
        <span><span class="material-symbols-outlined">military_tech</span>Peringkat #1 - Rekomendasi Utama</span>
        <small>Alternatif A1</small>
      </div>
      <div class="big-fish">${FISH_SVG(200, "blue", winner.nama)}</div>
      <div class="taxonomy">
        <div><small>Taksonomi Ilmiah</small><strong>${winner.nama_ilmiah}</strong></div>
        <em>Ikan Konsumsi</em>
      </div>
    </div>
    <div class="winner-detail">
      <div class="winner-title">
        <div>
          <small>Hasil Terpilih Sistem Pendukung Keputusan</small>
          <h2>${winner.nama}</h2>
          <p>Alternatif terbaik berdasarkan perhitungan TOPSIS.</p>
        </div>
        <div class="score-block">
          <small>Nilai Preferensi (Vi)</small>
          <strong>${fmtNum(winner.vi)}</strong>
          <span>Solusi Ideal A+</span>
        </div>
      </div>
      <div class="nutrition-grid">
        <div><small>Protein</small><b>${n.protein} g</b><em>Tinggi</em></div>
        <div><small>Air</small><b>${n.air} %</b><em>Optimal</em></div>
        <div><small>Energi</small><b>${n.energi} kkal</b><em>Baik</em></div>
        <div><small>Lemak</small><b>${n.lemak} g</b><em>Rendah</em></div>
        <div><small>Zat Besi</small><b>${n.besi} mg</b><em>Kaya Fe</em></div>
      </div>
      <div class="reason">
        <span class="material-symbols-outlined">verified_user</span>
        <div>
          <strong>Mengapa ${winner.nama} Berada di Peringkat 1?</strong>
          <p>Alternatif ini memiliki jarak terdekat ke solusi ideal positif (D⁺ = ${fmtNum(winner.d_plus, 6)}) dan terjauh dari solusi ideal negatif (D⁻ = ${fmtNum(winner.d_minus, 6)}).</p>
        </div>
      </div>
      <div class="winner-actions">
        <button class="btn-secondary" id="save-history"><span class="material-symbols-outlined">bookmark_add</span>Simpan Riwayat</button>
        <a class="btn-primary" href="data_ikan.html?id=${winnerId}">Lihat Profil Nutrisi Lengkap<span class="material-symbols-outlined">arrow_forward</span></a>
      </div>
    </div>
  `;

  // Alternatif Lain
 document.getElementById("alternative-grid").innerHTML = rest.length
  ? rest.map((f, i) => renderFishCard(f, i + 2)).join("")
  : `<div class="empty-state"><p>Tidak ada alternatif lain.</p></div>`;

  // Simpan Riwayat
  document.getElementById("save-history").addEventListener("click", (e) => {
    NF.addHistory({ weights, result, timestamp: Date.now(), preset: "Dari Hasil" });
    e.currentTarget.innerHTML = '<span class="material-symbols-outlined">check</span>Tersimpan';
    e.currentTarget.classList.add("saved");
    showToast("Hasil disimpan ke riwayat");
  });
});