/* ============================================================
   NutriFish SPK — Logika Beranda
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const ids = ["air", "protein", "energi", "lemak", "besi"];
  const clamp = (v) => Math.min(5, Math.max(1, Number(v) || 1));

  // render SVG ikan di hero
  const heroFish = document.getElementById("hero-fish");
  if (heroFish) heroFish.innerHTML = FISH_SVG(180, "blue");

  // ---------- Importance label ----------
  function importanceOf(v) {
    if (v <= 1) return { text: "Sangat Rendah", important: false };
    if (v <= 2) return { text: "Rendah", important: false };
    if (v <= 3) return { text: "Cukup", important: false };
    if (v <= 4) return { text: "Penting", important: true };
    return { text: "Sangat Penting", important: true };
  }
  function updateImportance(id) {
    const v = clamp(document.getElementById(id).value);
    const el = document.querySelector(`[data-imp-for="${id}"]`);
    if (!el) return;
    const imp = importanceOf(v);
    el.textContent = imp.text;
    el.classList.toggle("important", imp.important);
  }

  // ---------- Total & stepper ----------
  function updateTotal() {
    // Hitung rata-rata prioritas
    const total = ids.reduce((s, id) => s + clamp(document.getElementById(id).value), 0);
    const avg = total / ids.length;
    const pct = (avg / 5) * 100;

    const status = document.getElementById("status-text");
    const progress = document.getElementById("progress-bar");
    
    document.getElementById("total-value").textContent = `Skala ${avg.toFixed(1)}/5`;
    progress.style.width = pct + "%";
    progress.style.background = "#006a61";
    status.textContent = "Skala Prioritas Siap Diproses";

    // stepper
    const target = 2; // Karena sudah valid (skala 1-5 selalu valid)
    document.querySelectorAll("#stepper .step").forEach(el => {
      const s = Number(el.dataset.step);
      el.classList.toggle("active", s === target);
      el.classList.toggle("done", s < target);
    });
  }

  // ---------- Bind input ----------
  ids.forEach(id => {
    const input = document.getElementById(id);
    const range = document.querySelector(`[data-target="${id}"]`);
    input.addEventListener("input", () => {
      input.value = clamp(input.value);
      range.value = input.value;
      updateImportance(id);
      updateTotal();
    });
    range.addEventListener("input", () => {
      input.value = range.value;
      updateImportance(id);
      updateTotal();
    });
  });

  // ---------- Preset ----------
  document.querySelectorAll(".preset").forEach(btn => {
    btn.addEventListener("click", () => {
      const vals = btn.dataset.values.split(",").map(Number);
      ids.forEach((id, i) => {
        document.getElementById(id).value = vals[i];
        document.querySelector(`[data-target="${id}"]`).value = vals[i];
        updateImportance(id);
      });
      document.querySelectorAll(".preset").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateTotal();
      showToast("Preset bobot diterapkan");
    });
  });

  // ---------- Reset ----------
  document.getElementById("reset-btn").addEventListener("click", () => {
    const def = [3, 5, 2, 3, 2];
    ids.forEach((id, i) => {
      document.getElementById(id).value = def[i];
      document.querySelector(`[data-target="${id}"]`).value = def[i];
      updateImportance(id);
    });
    document.querySelectorAll(".preset").forEach((b, i) => b.classList.toggle("active", i === 0));
    updateTotal();
    showToast("Bobot direset ke Seimbang Umum");
  });

  // ---------- Proses ----------
  document.getElementById("process-btn").addEventListener("click", async () => {
    const weights = Object.fromEntries(ids.map(id => [id, clamp(document.getElementById(id).value)]));
    const button = document.getElementById("process-btn");
    const originalText = button.innerHTML;
    
    button.disabled = true;
    button.innerHTML = '<span class="material-symbols-outlined">progress_activity</span>Memproses AHP-TOPSIS...';

    try {
      NF.setWeights(weights);
      // requestRecommendation berasal dari api.js
      const result = await requestRecommendation(weights);

      // simpan riwayat
      NF.addHistory({
        weights,
        result,
        timestamp: Date.now(),
        preset: document.querySelector(".preset.active")?.textContent.trim() || "Custom"
      });

      showToast("Rekomendasi berhasil dihitung");
      setTimeout(() => location.href = "pages/hasil.html", 600);
    } catch (error) {
      button.disabled = false;
      button.innerHTML = originalText;
      showToast(error.message || "Gagal memproses. Pastikan backend menyala.", "error");
      console.error(error);
    }
  });

  // ---------- Preview hasil terakhir (jika ada) ----------
  function renderPreview() {
    const result = NF.getResult();
    const weights = NF.getWeights();
    if (!result) return;

    const normalized = normalizeResult(result);
    if (!normalized || !normalized.list.length) return;

    const section = document.getElementById("ranking-preview");
    section.hidden = false;

    // chips bobot
    if (weights) {
      document.getElementById("weight-chips").innerHTML = Object.entries(weights)
        .map(([k, v]) => `<span style="color:${WEIGHT_COLOR[k]};border-color:${WEIGHT_COLOR[k]}55;background:${WEIGHT_COLOR[k]}14">
          ${WEIGHT_LABEL[k]}: ${v}/5
        </span>`).join("");
    }

    document.getElementById("candidate-count").textContent = normalized.list.length + " Alternatif";

    // render kartu (menggunakan adaptFish dari common.js)
    document.getElementById("fish-grid").innerHTML = normalized.list
      .slice(0, 5)
      .map((f, i) => {
        const fish = adaptFish(f, i + 1);
        return renderFishCard(fish, i + 1);
      })
      .join("");
  }

  // ---------- Init ----------
  updateTotal();
  ids.forEach(updateImportance);
  renderPreview();
});