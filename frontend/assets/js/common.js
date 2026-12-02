window.FISH_SVG = (size = 120, variant = "blue", namaIkan = "") => {
  const namaUpper = (namaIkan || "").toUpperCase();
  let fileName = "";

  if (namaUpper.includes("BAMBANGAN")) fileName = "IKAN BAMBANGAN.jpg";
  else if (namaUpper.includes("BANDENG")) fileName = "IKAN BANDENG.webp";
  else if (namaUpper.includes("BARONANG")) fileName = "IKAN BARONANG.jpg";
  else if (namaUpper.includes("BAUNG")) fileName = "IKAN BAUNG.png";
  else if (namaUpper.includes("BAWAL")) fileName = "IKAN BAWAL.jpg";
  else if (namaUpper.includes("BUBARA")) fileName = "IKAN BUBARA.jpg";
  else if (namaUpper.includes("CAKALANG")) fileName = "IKAN CAKALANG.webp";
  else if (namaUpper.includes("EKOR KUNING")) fileName = "IKAN EKOR KUNING.jpg";
  else if (namaUpper.includes("GABUS")) fileName = "IKAN GABUS.jpg";
  else if (namaUpper.includes("KAKAP")) fileName = "IKAN KAKAP.jpg";
  else if (namaUpper.includes("KAKATUA")) fileName = "IKAN KAKATUA.png";
  else if (namaUpper.includes("KEMBUNG")) fileName = "IKAN KEMBUNG.jpg";
  else if (namaUpper.includes("LAYANG")) fileName = "IKAN LAYANG.jpg";
  else if (namaUpper.includes("LAYUR")) fileName = "IKAN LAYUR.png";
  else if (namaUpper.includes("LEMURU")) fileName = "IKAN LEMURU.png";
  else if (namaUpper.includes("MALALUGIS")) fileName = "IKAN MALALUGIS.jpg";
  else if (namaUpper.includes("MAS")) fileName = "IKAN MAS.png";
  else if (namaUpper.includes("MUJAIR")) fileName = "IKAN MUJAIR.webp";
  else if (namaUpper.includes("PATIN")) fileName = "IKAN PATIN.jpg";
  else if (namaUpper.includes("SARDEN")) fileName = "IKAN SARDEN.png";
  else if (namaUpper.includes("SELAR")) fileName = "IKAN SELAR.jpg";
  else if (namaUpper.includes("SIDAT")) fileName = "IKAN SIDAT.jpg";
  else if (namaUpper.includes("TEMBANG")) fileName = "IKAN TEMBANG.jpg";
  else if (namaUpper.includes("TERBANG")) fileName = "IKAN TERBANG.jpg";
  else if (namaUpper.includes("TONGKOL")) fileName = "IKAN TONGKOL.jpg";
  else if (namaUpper.includes("TUNA")) fileName = "IKAN TUNA.jpg";

  if (fileName) {
    // TRIK OTOMATIS: Cek apakah sedang di folder 'pages' atau di folder utama
    const isInPagesFolder = window.location.pathname.includes('/pages/');
    const prefix = isInPagesFolder ? '../' : './';
    
    // Alamat gambar akan menyesuaikan otomatis
    return `<img src="${prefix}assets/images/${fileName}" alt="${namaIkan}" 
              style="width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply;" 
              onerror="this.style.display='none';">`;
  }

  // --- KODE CADANGAN (SVG) JIKA FOTO TIDAK DITEMUKAN ---
  const palette = {
    blue:  ["#38bdf8", "#0369a1"], teal:  ["#5eead4", "#0f766e"],
    gold:  ["#fcd34d", "#b45309"], rose:  ["#fda4af", "#be123c"],
    mint:  ["#86efac", "#15803d"],
  }[variant] || ["#38bdf8", "#0369a1"];
  const [c1, c2] = palette;
  const gid = "g" + Math.random().toString(36).slice(2, 8);
  
  return `
  <svg viewBox="0 0 200 200" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" class="fish-svg">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <path d="M30 100 C50 55, 120 45, 160 70 C175 80, 175 120, 160 130 C120 155, 50 145, 30 100 Z" fill="url(#${gid})"/>
    <path d="M160 70 L185 50 L180 90 Z" fill="${c2}"/><path d="M160 130 L185 150 L180 110 Z" fill="${c2}"/>
    <circle cx="70" cy="95" r="6" fill="#fff"/><circle cx="70" cy="95" r="3" fill="#0f172a"/>
    <path d="M95 85 Q115 100 95 115" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
  </svg>`;
};

let __toastTimer;
window.showToast = (msg, type = "success") => {
  let t = document.getElementById("ntf-toast");
  if (!t) {
    t = document.createElement("div"); t.id = "ntf-toast"; t.className = "ntf-toast";
    t.innerHTML = `<span class="material-symbols-outlined" id="ntf-toast-icon">check_circle</span><span id="ntf-toast-msg"></span>`;
    document.body.appendChild(t);
  }
  const icons = { success: "check_circle", error: "error", warning: "warning" };
  document.getElementById("ntf-toast-icon").textContent = icons[type] || "check_circle";
  document.getElementById("ntf-toast-msg").textContent = msg;
  t.dataset.type = type; t.classList.add("show");
  clearTimeout(__toastTimer); __toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
};

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle"); const sidebar = document.querySelector(".sidebar");
  if (toggle && sidebar) toggle.addEventListener("click", () => { sidebar.classList.toggle("open"); document.body.classList.toggle("menu-open"); });
  document.querySelectorAll(".nav-item").forEach((item) => item.addEventListener("click", () => { sidebar?.classList.remove("open"); document.body.classList.remove("menu-open"); }));
});

window.NF = {
  KEY_WEIGHTS: "nutrifish_weights", KEY_RESULT: "nutrifish_recommendation", KEY_HISTORY: "nutrifish_history",
  getWeights() { try { return JSON.parse(localStorage.getItem(this.KEY_WEIGHTS)) || null; } catch { return null; } },
  setWeights(w) { localStorage.setItem(this.KEY_WEIGHTS, JSON.stringify(w)); },
  getResult() { try { return JSON.parse(localStorage.getItem(this.KEY_RESULT)) || null; } catch { return null; } },
  setResult(r) { localStorage.setItem(this.KEY_RESULT, JSON.stringify(r)); },
  getHistory() { try { return JSON.parse(localStorage.getItem(this.KEY_HISTORY)) || []; } catch { return []; } },
  addHistory(e) { const l = this.getHistory(); l.unshift({ id: Date.now(), ...e }); localStorage.setItem(this.KEY_HISTORY, JSON.stringify(l.slice(0, 50))); },
  removeHistory(id) { localStorage.setItem(this.KEY_HISTORY, JSON.stringify(this.getHistory().filter(x => x.id !== id))); },
  clearHistory() { localStorage.removeItem(this.KEY_HISTORY); },
};

window.fmtNum = (n, d = 4) => Number(n || 0).toFixed(d);
window.fmtDate = (ts) => new Date(ts).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

window.normalizeResult = (result) => {
  if (!result) return null;
  const list = result.hasil || [];
  const sorted = [...list].sort((a, b) => (b.nilai_preferensi || 0) - (a.nilai_preferensi || 0));
  return { ...result, list: sorted, cr: result.cr ?? 0, konsisten: result.konsisten ?? false };
};

// PENERJEMAH DATA BACKEND PYTHON KE FRONTEND
window.adaptFish = (f, rank) => {
  // LANGSUNG AMBIL DARI JENIS_IKAN SESUAI DATABASE
  const namaAsli = f.jenis_ikan || f.nama_ikan || "Gagal Load Nama";
  const skor = f.nilai_preferensi !== undefined ? f.nilai_preferensi : (f.vi || 0);

  return {
    id: namaAsli.toLowerCase().replace(/\s+/g, '-'),
    nama: namaAsli,
    nama_ilmiah: f.nama_ilmiah || "-",
    vi: Number(skor),
    d_plus: Number(f.d_positive || 0),
    d_minus: Number(f.d_negative || 0),
    peringkat: f.peringkat || rank,
    nutrisi: {
      air: Number(f.air || 0),
      protein: Number(f.protein || 0),
      energi: Number(f.energi || 0),
      lemak: Number(f.lemak || 0),
      besi: Number(f.besi || 0),
    }
  };
};

window.renderFishCard = (fish, rank, opts = {}) => {
  const isWinner = rank === 1;
  const variant = opts.variant || ["blue","teal","gold","mint","rose"][(rank - 1) % 5];
  return `
    <article class="fish-card ${isWinner ? "winner" : ""}">
      ${isWinner ? `<div class="winner-badge"><span class="material-symbols-outlined">star</span>Rekomendasi Utama</div>` : ""}
      <div class="rank-line"><b>#${rank}</b><small>${fish.tag || ""}</small></div>
      <div class="fish-image">${FISH_SVG(120, variant, fish.nama)}</div>
      <h3>${fish.nama}</h3>
      <p>${fish.nama_ilmiah && fish.nama_ilmiah !== "-" ? fish.nama_ilmiah : "&nbsp;"}</p>
      <div class="score"><span>Nilai Preferensi (Vi)</span><strong>${fmtNum(fish.vi)}</strong></div>
    </article>
  `;
};

window.WEIGHT_LABEL = { air: "Air", protein: "Protein", energi: "Energi", lemak: "Lemak", besi: "Besi" };
window.WEIGHT_COLOR = { air: "#0ea5e9", protein: "#eab308", energi: "#f59e0b", lemak: "#10b981", besi: "#f43f5e" };

window.renderParameterBar = (weights) => {
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  return `
    <strong><span class="material-symbols-outlined">dataset</span> Parameter Bobot Aktif:</strong>
    <div>
      ${Object.entries(weights).map(([k, v]) =>
        `<span style="border-color:${WEIGHT_COLOR[k]}33;background:${WEIGHT_COLOR[k]}14;color:${WEIGHT_COLOR[k]}">${WEIGHT_LABEL[k] || k} <b>${v}</b></span>`
      ).join("")}
    </div>
    <em>Skala Prioritas</em>
  `;
};

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;

  const tutup = () => {
    sidebar.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sidebar-close';
  btn.setAttribute('aria-label', 'Tutup menu');
  btn.innerHTML = '&times;';
  btn.addEventListener('click', tutup);
  sidebar.appendChild(btn);

  document.querySelector('.content')?.addEventListener('click', () => {
    if (sidebar.classList.contains('open') && window.innerWidth <= 760) tutup();
  });
});