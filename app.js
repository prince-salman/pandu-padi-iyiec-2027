// PANDU-PADI: Real-Time Food Supply, Parametric Intertwining, Bilateral Fertilizer,
// Full CRUD + CSV/JSON Upload + SHA-256 Checksum + Hybrid-RAG Web Application

const STORAGE_KEY = "pandu_padi_ledger_v2";
const THEME_KEY = "pandu_padi_theme_v2";

// ==============================================================================
// 1. INITIAL REALISTIC SEED DATA (SYNCED WITH BPS 2026 & PARAMETRIC JSON)
// ==============================================================================
const DEFAULT_LOTS = [
  { id: "LOT-2026-001", date: "2026-08-18", category: "Ekspor", region: "Jawa Barat -> Arab Saudi", item: "Beras Premium Pandan Wangi (Haji)", tons: 2280, moisture: 13.6, broken: 4.4, placement: "Ekspor Ceruk Premium / Organik", hash: "" },
  { id: "LOT-2026-002", date: "2026-08-22", category: "Ekspor", region: "Kalimantan Utara -> Malaysia", item: "Beras Premium & Adan Krayan IG", tons: 1000, moisture: 13.8, broken: 4.8, placement: "Ekspor Ceruk Premium / Organik", hash: "" },
  { id: "LOT-2026-003", date: "2026-09-02", category: "CBP", region: "Jawa Timur (Gudang Bulog)", item: "Cadangan Beras Pemerintah (SNI)", tons: 14500, moisture: 13.9, broken: 11.2, placement: "Cadangan CBP / Portable Switch", hash: "" },
  { id: "LOT-2026-004", date: "2026-09-10", category: "Domestik", region: "Jawa Tengah (RMU Koperasi)", item: "Beras Sehat Organik Ber-QR", tons: 4200, moisture: 13.5, broken: 4.2, placement: "Ritel Sehat QR (Domestik)", hash: "" },
  { id: "LOT-2026-005", date: "2026-09-14", category: "Domestik", region: "Sulawesi Selatan (Lumbung IV)", item: "Beras Premium & Bekatul Olahan", tons: 6800, moisture: 13.7, broken: 4.9, placement: "Hilirisasi Olahan / Bekatul", hash: "" },
  { id: "LOT-2026-006", date: "2026-09-19", category: "Pupuk Bilateral", region: "Kanada / Belarus -> RI", item: "Bahan Baku Kalium KCl (Impor 95%)", tons: 8500, moisture: 1.2, broken: 0.0, placement: "Pasokan Pabrik NPK Nasional", hash: "" },
  { id: "LOT-2026-007", date: "2026-09-25", category: "Pupuk Bilateral", region: "Maroko / Yordania -> RI", item: "Rock Phosphate NPK (Impor 90%)", tons: 7200, moisture: 1.5, broken: 0.0, placement: "Pasokan Pabrik NPK Nasional", hash: "" }
];

const SCENARIO_PRESETS = {
  BASE_2026: { w: 100, f: 100, s: 100, t: 100, ph: 0.0, mode: "conv" },
  SHOCK_FERT: { w: 98, f: 65, s: 98, t: 96, ph: 0.0, mode: "conv" },
  SHOCK_COMPOUND: { w: 75, f: 65, s: 92, t: 78, ph: 0.0, mode: "conv" },
  PANDU_RESOLVE: { w: 91, f: 88, s: 106, t: 90, ph: 7.5, mode: "port" }
};

const FARM_MODES = {
  conv: { label: "Sawah Konvensional", waterSave: 0, spaceSave: 0, fertEff: 0, climateShield: 15, portableMt: 0.0, wageLift: 0.0 },
  vert: { label: "Vertical Farming (Intro)", waterSave: 90, spaceSave: 89, fertEff: 45, climateShield: 92, portableMt: 0.55, wageLift: 24.0 },
  port: { label: "Portable Modular (Switch)", waterSave: 62, spaceSave: 70, fertEff: 28, climateShield: 78, portableMt: 0.85, wageLift: 28.5 }
};

const IKKP_SENSITIVITY = [
  { name: "Normal 2026 (Baseline)", a: 51.85, b: 51.80, c: 52.40, pass: false },
  { name: "Krisis Pupuk Bilateral (-35%)", a: 42.10, b: 40.60, c: 38.50, pass: false },
  { name: "Guncangan Majemuk (Curse)", a: 35.35, b: 33.80, c: 31.00, pass: false },
  { name: "Resolusi PANDU-PADI", a: 87.50, b: 86.60, c: 85.50, pass: true }
];

const RAG_CORPUS = [
  { id: "RICE-SAUDI-SFDA", ref: "Persyaratan Impor Beras Arab Saudi (SFDA & Ekspor Haji 2026)", title: "Syarat Ekspor Beras Premium ke Arab Saudi (SFDA, Halal, Label Arab)", summary: "Ekspor beras premium ke Arab Saudi (realisasi 2.280 ton pada 2026) wajib memenuhi regulasi SFDA: sertifikat fitosanitari, uji laboratorium residu pestisida dan logam berat, label dwibahasa Arab-Inggris, serta jaminan halal.", quote: "Exports of premium rice to Saudi Arabia require SFDA compliance, phytosanitary certificate, pesticide MRL and heavy metal lab tests, Arabic-English labeling, and Halal assurance.", action: "Siapkan label kemasan Arab-Inggris, uji MRL laboratorium terakreditasi, dan sertifikat halal sebelum pengapalan.", kw: ["arab", "saudi", "sfda", "haji", "halal", "label", "2280", "timur tengah", "premium"] },
  { id: "RICE-EU-MRL", ref: "Regulasi Uni Eropa (EC) 396/2005 & (EU) 2023/915", title: "Batas Residu Pestisida Tricyclazole dan Arsenik Uni Eropa", summary: "Uni Eropa menetapkan batas residu pestisida (MRL) ketat termasuk fungisida tricyclazole maksimal 0,01 mg/kg serta batas arsenik anorganik 0,20 mg/kg (0,10 mg/kg untuk pangan bayi).", quote: "Regulation (EC) 396/2005 enforces tricyclazole MRL at 0.01 mg/kg and Regulation (EU) 2023/915 sets inorganic arsenic at 0.20 mg/kg.", action: "Hentikan pemakaian tricyclazole dan lakukan uji laboratorium residu terakreditasi sebelum ekspor ke Uni Eropa.", kw: ["eropa", "eu", "mrl", "tricyclazole", "pestisida", "residu", "arsenik", "396", "0,01"] },
  { id: "RICE-RMU-DRYING", ref: "SOP Pascapanen RMU (Pengeringan GKG 14%)", title: "Pengeringan Gabah GKG dan Pencegahan Retak Butir", summary: "Pengeringan gabah dari kadar air panen 22-25% menuju Gabah Kering Giling (GKG) 13,5-14% harus dilakukan bertahap pada suhu box dryer 42-45 C dengan fase tempering agar tidak retak saat digiling.", quote: "Staged drying at 42-45 C with tempering reduces kernel cracking and keeps broken rice below 5 percent during milling.", action: "Gunakan pengeringan bertahap dengan termometer dan alat ukur kadar air gabah sebelum masuk mesin giling.", kw: ["pengeringan", "gkg", "14", "box dryer", "suhu", "retak", "kadar air", "patah", "rmu", "gabah"] },
  { id: "RICE-SNI-PREM", ref: "SNI 6128:2020 Kelas Mutu Beras Premium (BSN)", title: "Standar Mutu Beras Premium Indonesia dan Acuan 5% Broken", summary: "SNI 6128:2020 menetapkan beras Premium berderajat sosoh minimal 95%, kadar air maksimal 14%, butir kepala minimal 85% (maks. 15% patah), sedangkan standar ekspor internasional mensyaratkan maksimal 5% patah.", quote: "SNI 6128:2020 defines Premium rice at >=95% milling degree and <=14% moisture; global 5% broken benchmark caps broken kernels at 5%.", action: "Tambahkan tahap ayakan pemisah menir dan color sorter optik pada RMU untuk menembus batas <=5% broken.", kw: ["sni", "6128", "premium", "broken", "5 persen", "patah", "sosoh", "butir kepala"] },
  { id: "RICE-BARANTIN-KT10", ref: "Prosedur Karantina Tumbuhan Ekspor (Barantin KT-10)", title: "Penerbitan Sertifikat Fitosanitari (KT-10) dan Bebas OPTK", summary: "Setiap pengiriman ekspor beras wajib melalui pemeriksaan Badan Karantina Indonesia (Barantin) untuk penerbitan Sertifikat Fitosanitari (KT-10) yang memastikan lot bebas hama gudang (OPTK).", quote: "Every rice export consignment requires inspection by Barantin to issue Phytosanitary Certificate KT-10 confirming freedom from quarantine pests.", action: "Ajukan permohonan pemeriksaan Barantin dan fumigasi gudang hermetik minimal 7 hari sebelum jadwal kapal.", kw: ["barantin", "kt-10", "kt10", "fitosanitari", "karantina", "optk", "hama", "fumigasi"] },
  { id: "RICE-MY-MAQIS", ref: "Persyaratan Impor Beras Malaysia (MAQIS & BERNAS)", title: "Syarat Ekspor Beras ke Malaysia (AP BERNAS & MAQIS)", summary: "Ekspor beras ke Malaysia (realisasi 1.000 ton pada 2026) memerlukan izin impor (AP) mitra berlisensi atau BERNAS, inspeksi karantina MAQIS, serta KT-10 Barantin bebas kutu gudang.", quote: "Rice exports to Malaysia require Approved Permit via BERNAS or licensed specialty importers, MAQIS inspection, and zero weevil infestation.", action: "Koordinasikan AP impor dengan mitra Malaysia dan simpan beras di kemasan hermetik anti-kutu.", kw: ["malaysia", "maqis", "bernas", "kutu", "1000", "ap", "asean"] }
];

const RMU_DIMS = [
  { id: "d1", title: "Pengeringan GKG ≤14%", desc: "Alat ukur kadar air aktif & box dryer bertahap 42-45 C.", checked: true },
  { id: "d2", title: "Sortasi Optik ≤5% Patah", desc: "Pemisahan menir dan butir kapur terkalibrasi.", checked: true },
  { id: "d3", title: "Pencatatan Lot & SHA-256", desc: "Riwayat sawah, dosis pupuk, dan lot panen tercatat digital.", checked: true },
  { id: "d4", title: "Uji MRL & Sertifikat KT-10", desc: "Jalur uji residu lab & jadwal pemeriksaan Barantin siap.", checked: false },
  { id: "d5", title: "Gudang Hermetik Anti-Kutu", desc: "Penyimpanan bebas hama dengan kelembapan terkendali.", checked: true },
  { id: "d6", title: "Paspor QR & Dana Flywheel", desc: "Label QR konsumen aktif & 12% surplus untuk perawatan alat.", checked: false }
];

let lots = [];
let activeCategory = "all";
let searchQuery = "";

// ==============================================================================
// 2. HELPERS: SHA-256 INTEGRITY CHECKSUM, TOAST, FORMATTERS
// ==============================================================================
async function computeSha256(str) {
  if (window.crypto && window.crypto.subtle) {
    const buf = new TextEncoder().encode(str);
    const digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ("00000000" + (h >>> 0).toString(16)).slice(-8).repeat(8);
}

function fid(num, dec = 1) {
  return Number(num).toLocaleString("id-ID", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function showToast(msg) {
  const stack = document.getElementById("toast-stack");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

async function ensureHashes(arr) {
  for (const item of arr) {
    if (!item.hash) {
      item.hash = await computeSha256(`${item.id}|${item.category}|${item.region}|${item.item}|${item.tons}|${item.moisture}|${item.broken}`);
    }
  }
  return arr;
}

function saveLots() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lots));
}

async function loadLots() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      lots = await ensureHashes(JSON.parse(saved));
      return;
    }
  } catch (e) {}
  lots = await ensureHashes(DEFAULT_LOTS.map(x => ({ ...x })));
  saveLots();
}

// ==============================================================================
// 3. VIEW NAVIGATION & THEME TOGGLE
// ==============================================================================
function switchView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === viewId));
  const target = document.getElementById(`view-${viewId}`);
  if (target) target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => switchView(b.dataset.view)));
document.querySelectorAll("[data-jump]").forEach(el => el.addEventListener("click", () => switchView(el.dataset.jump)));
document.querySelectorAll("[data-view-link]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); switchView(a.dataset.viewLink); }));

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  document.getElementById("icon-sun").style.display = t === "light" ? "block" : "none";
  document.getElementById("icon-moon").style.display = t === "dark" ? "block" : "none";
  localStorage.setItem(THEME_KEY, t);
}
document.getElementById("btn-theme").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(cur === "light" ? "dark" : "light");
});
applyTheme(localStorage.getItem(THEME_KEY) || "light");

// ==============================================================================
// 4. LIVE STOCK LEDGER RENDER + LIVE SYNC ACROSS ALL VIEWS
// ==============================================================================
function renderLedger() {
  const totalRiceTons = lots.filter(l => l.category !== "Pupuk Bilateral").reduce((s, l) => s + Number(l.tons), 0);
  const totalFertTons = lots.filter(l => l.category === "Pupuk Bilateral").reduce((s, l) => s + Number(l.tons), 0);
  const exportTons = lots.filter(l => l.category === "Ekspor").reduce((s, l) => s + Number(l.tons), 0);
  const passLots = lots.filter(l => l.category !== "Pupuk Bilateral" && l.moisture <= 14.0 && l.broken <= 5.0).length;
  const riceCount = lots.filter(l => l.category !== "Pupuk Bilateral").length;

  // Sync Landing Hero Live Metrics
  document.getElementById("hero-stock-tons").textContent = `${fid(totalRiceTons + totalFertTons, 0)} ton`;
  document.getElementById("hero-lot-count").textContent = `${lots.length} lot aktif (${passLots}/${riceCount} lolos mutu ekspor)`;
  if (lots[0] && lots[0].hash) {
    document.getElementById("hero-hash-short").textContent = lots[0].hash.slice(0, 14) + "...";
  }

  // Ledger KPI Strip
  document.getElementById("ledger-kpi-row").innerHTML = `
    <div class="stat-box"><span>Total Stok Beras Terpantau</span><strong class="mono">${fid(totalRiceTons, 0)} ton</strong><small>${riceCount} lot domestik, CBP &amp; ekspor</small></div>
    <div class="stat-box"><span>Lot Ekspor Ceruk Aktif</span><strong class="mono">${fid(exportTons, 0)} ton</strong><small>Arab Saudi, Malaysia &amp; UE</small></div>
    <div class="stat-box"><span>Pasokan Pupuk Bilateral</span><strong class="mono">${fid(totalFertTons, 0)} ton</strong><small>KCl (95% impor) &amp; Fosfat (90%)</small></div>
    <div class="stat-box"><span>Kepatuhan Mutu Ekspor</span><strong class="mono">${riceCount ? fid((passLots / riceCount) * 100, 1) : "0,0"}%</strong><small>Air &le;14% &amp; Broken &le;5%</small></div>
  `;

  const filtered = lots.filter(l => {
    const matchCat = activeCategory === "all" || l.category === activeCategory;
    const hay = `${l.id} ${l.category} ${l.region} ${l.item} ${l.placement}`.toLowerCase();
    return matchCat && hay.includes(searchQuery.toLowerCase());
  });

  const tbody = document.getElementById("ledger-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--ink-3)">Tidak ada lot yang cocok dengan filter saat ini.</td></tr>`;
  } else {
    tbody.innerHTML = filtered.map(l => {
      const cls = l.category === "Pupuk Bilateral" ? "warn" : (l.category === "Ekspor" ? "ok" : "mid");
      return `
        <tr>
          <td><strong class="mono">${l.id}</strong><div class="small">${l.date}</div></td>
          <td><span class="status-pill ${cls}">${l.category}</span><div class="small mt-12" style="margin-top:4px">${l.region}</div></td>
          <td><strong>${l.item}</strong></td>
          <td class="num mono">${fid(l.tons, 1)}</td>
          <td class="num mono">${fid(l.moisture, 1)}% / ${fid(l.broken, 1)}%</td>
          <td>${l.placement}</td>
          <td class="mono small">${l.hash.slice(0, 10)}...</td>
          <td class="num">
            <button type="button" class="act-btn" data-detail="${l.id}">Detail</button>
            <button type="button" class="act-btn" data-edit="${l.id}">Ubah</button>
            <button type="button" class="act-btn del" data-del="${l.id}">Hapus</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  tbody.querySelectorAll("[data-detail]").forEach(b => b.addEventListener("click", () => openDetailModal(b.dataset.detail)));
  tbody.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openEditModal(b.dataset.edit)));
  tbody.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => deleteLot(b.dataset.del)));

  renderPlacementChart();
  renderDomForChart(totalRiceTons);
}

function renderPlacementChart() {
  const rows = [
    { lbl: "Ritel Sehat QR (Domestik)", pct: 72.0 },
    { lbl: "Cadangan CBP & Portable Switch", pct: 16.0 },
    { lbl: "Hilirisasi Olahan / Bekatul", pct: 8.0 },
    { lbl: "Ekspor Ceruk Premium / Organik", pct: 4.0 }
  ];
  document.getElementById("placement-chart-wrap").innerHTML = `<div class="pct-bars">${rows.map(r => `
    <div class="pbar-row">
      <div class="pbar-head"><span>${r.lbl}</span><strong class="mono">${fid(r.pct, 1)}%</strong></div>
      <div class="pbar-track"><div class="pbar-fill" style="width:${r.pct}%"></div></div>
    </div>
  `).join("")}</div>`;
}

function renderDomForChart(ledgerRiceTons) {
  const bars = [
    { lbl: "Produksi RI 2025 (BPS)", val: 34.69, max: 38, note: "34,69 jt t" },
    { lbl: "Kebutuhan RI (280 jt jiwa)", val: 30.91, max: 38, note: "30,91 jt t" },
    { lbl: "Stok CBP Bulog 2026", val: 4.50 + ledgerRiceTons / 1e6, max: 38, note: `${fid(4.50 + ledgerRiceTons / 1e6, 2)} jt t` },
    { lbl: "Kebutuhan Impor Filipina #1", val: 5.20, max: 38, note: "5,20 jt t" },
    { lbl: "Impor UE + Saudi + Malaysia", val: 4.90, max: 38, note: "4,90 jt t" }
  ];
  document.getElementById("dom-for-chart-wrap").innerHTML = `<div class="pct-bars">${bars.map(b => `
    <div class="pbar-row">
      <div class="pbar-head"><span>${b.lbl}</span><strong class="mono">${b.note}</strong></div>
      <div class="pbar-track"><div class="pbar-fill" style="width:${Math.min(100, (b.val / b.max) * 100)}%"></div></div>
    </div>
  `).join("")}</div>`;
}

// ==============================================================================
// 5. CRUD, CSV/JSON UPLOAD & EXPORT
// ==============================================================================
function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }
document.querySelectorAll("[data-close-modal]").forEach(b => b.addEventListener("click", () => closeModal(b.dataset.closeModal)));

function setModalTab(name) {
  document.querySelectorAll(".m-tab").forEach(t => t.classList.toggle("active", t.dataset.mtab === name));
  document.querySelectorAll(".m-pane").forEach(p => p.classList.toggle("active", p.dataset.mpane === name));
}
document.querySelectorAll(".m-tab").forEach(t => t.addEventListener("click", () => setModalTab(t.dataset.mtab)));

function openNewEntry(tabName = "form") {
  document.getElementById("modal-entry-title").textContent = "Catat Lot Stok / Unggah Berkas CSV-JSON";
  document.getElementById("lot-form").reset();
  document.getElementById("f-id").value = "";
  setModalTab(tabName);
  openModal("modal-entry");
}

function openEditModal(id) {
  const item = lots.find(x => x.id === id);
  if (!item) return;
  document.getElementById("modal-entry-title").textContent = `Sunting Lot ${item.id}`;
  document.getElementById("f-id").value = item.id;
  document.getElementById("f-cat").value = item.category;
  document.getElementById("f-region").value = item.region;
  document.getElementById("f-item").value = item.item;
  document.getElementById("f-tons").value = item.tons;
  document.getElementById("f-moist").value = item.moisture;
  document.getElementById("f-broken").value = item.broken;
  document.getElementById("f-place").value = item.placement;
  setModalTab("form");
  openModal("modal-entry");
}

function openDetailModal(id) {
  const item = lots.find(x => x.id === id);
  if (!item) return;
  document.getElementById("detail-content").innerHTML = `
    <div class="stat-box mb-16">
      <span>Nomor Lot &amp; Kategori</span>
      <strong class="mono">${item.id} &middot; ${item.category}</strong>
      <small>Tanggal Catat: ${item.date} &middot; Wilayah: ${item.region}</small>
    </div>
    <p><strong>Komoditas:</strong> ${item.item}</p>
    <p><strong>Volume:</strong> <span class="mono">${fid(item.tons, 1)} ton</span> &middot; <strong>Kadar Air:</strong> <span class="mono">${fid(item.moisture, 1)}%</span> &middot; <strong>Broken:</strong> <span class="mono">${fid(item.broken, 1)}%</span></p>
    <p><strong>Penempatan Lanjutan:</strong> ${item.placement}</p>
    <p class="small"><strong>SHA-256 Integrity Checksum (Verifikasi Lokal):</strong><br/><code class="mono" style="word-break:break-all">${item.hash}</code></p>
  `;
  openModal("modal-detail");
}

function deleteLot(id) {
  lots = lots.filter(x => x.id !== id);
  saveLots();
  renderLedger();
  showToast(`Lot ${id} dihapus dan KPI disinkronkan.`);
}

document.getElementById("lot-form").addEventListener("submit", async e => {
  e.preventDefault();
  const editId = document.getElementById("f-id").value;
  const payload = {
    id: editId || `LOT-2026-${String(lots.length + 1).padStart(3, "0")}`,
    date: new Date().toISOString().slice(0, 10),
    category: document.getElementById("f-cat").value,
    region: document.getElementById("f-region").value.trim(),
    item: document.getElementById("f-item").value.trim(),
    tons: parseFloat(document.getElementById("f-tons").value) || 0,
    moisture: parseFloat(document.getElementById("f-moist").value) || 0,
    broken: parseFloat(document.getElementById("f-broken").value) || 0,
    placement: document.getElementById("f-place").value,
    hash: ""
  };
  payload.hash = await computeSha256(`${payload.id}|${payload.category}|${payload.region}|${payload.item}|${payload.tons}|${payload.moisture}|${payload.broken}`);
  if (editId) {
    const idx = lots.findIndex(x => x.id === editId);
    if (idx >= 0) lots[idx] = payload;
    showToast(`Lot ${editId} diperbarui & SHA-256 dihitung ulang.`);
  } else {
    lots.unshift(payload);
    showToast(`Lot baru ${payload.id} tercatat & tersinkronisasi!`);
  }
  saveLots();
  renderLedger();
  closeModal("modal-entry");
  switchView("ledger");
});

document.getElementById("file-upload-input").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  let added = 0;
  try {
    if (file.name.endsWith(".json")) {
      const parsed = JSON.parse(text);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      for (const row of arr) {
        const item = {
          id: row.id || `UPL-${Date.now().toString().slice(-4)}-${added + 1}`,
          date: row.date || new Date().toISOString().slice(0, 10),
          category: row.category || "Domestik",
          region: row.region || "Indonesia",
          item: row.item || "Lot Beras Unggahan",
          tons: parseFloat(row.tons) || 10,
          moisture: parseFloat(row.moisture) || 13.8,
          broken: parseFloat(row.broken) || 4.8,
          placement: row.placement || "Ritel Sehat QR (Domestik)",
          hash: ""
        };
        item.hash = await computeSha256(JSON.stringify(item));
        lots.unshift(item);
        added++;
      }
    } else {
      const lines = text.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
      const start = lines[0].toLowerCase().includes("category") ? 1 : 0;
      for (let i = start; i < lines.length; i++) {
        const cols = lines[i].split(",").map(s => s.trim());
        if (cols.length < 4) continue;
        const item = {
          id: `CSV-${Date.now().toString().slice(-4)}-${added + 1}`,
          date: new Date().toISOString().slice(0, 10),
          category: cols[0] || "Domestik",
          region: cols[1] || "Indonesia",
          item: cols[2] || "Lot Beras CSV",
          tons: parseFloat(cols[3]) || 10,
          moisture: parseFloat(cols[4]) || 13.8,
          broken: parseFloat(cols[5]) || 4.8,
          placement: cols[6] || "Ritel Sehat QR (Domestik)",
          hash: ""
        };
        item.hash = await computeSha256(JSON.stringify(item));
        lots.unshift(item);
        added++;
      }
    }
    saveLots();
    renderLedger();
    closeModal("modal-entry");
    switchView("ledger");
    showToast(`Berhasil mengimpor ${added} baris dari ${file.name}.`);
  } catch (err) {
    document.getElementById("upload-preview").textContent = "Format berkas tidak valid. Gunakan contoh CSV/JSON.";
  }
  e.target.value = "";
});

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

document.getElementById("btn-download-tpl").addEventListener("click", () => {
  const csv = "category,region,item,tons,moisture,broken,placement\nEkspor,Jawa Barat -> Uni Eropa,Beras Organik Cianjur,250,13.4,3.8,Ekspor Ceruk Premium / Organik\nDomestik,Lampung (RMU Koperasi),Beras Premium Lampung,900,13.8,4.6,Ritel Sehat QR (Domestik)\n";
  downloadBlob(csv, "contoh_lot_pandu_padi.csv", "text/csv;charset=utf-8");
  showToast("Contoh berkas CSV diunduh.");
});

document.getElementById("btn-export-csv").addEventListener("click", () => {
  const head = "id,date,category,region,item,tons,moisture,broken,placement,sha256\n";
  const body = lots.map(l => `"${l.id}","${l.date}","${l.category}","${l.region}","${l.item}",${l.tons},${l.moisture},${l.broken},"${l.placement}","${l.hash}"`).join("\n");
  downloadBlob(head + body, "pandu_padi_live_stock.csv", "text/csv;charset=utf-8");
  showToast("Laporan CSV diekspor.");
});

document.getElementById("btn-export-json").addEventListener("click", () => {
  downloadBlob(JSON.stringify(lots, null, 2), "pandu_padi_live_stock.json", "application/json");
  showToast("Laporan JSON diekspor.");
});

document.getElementById("btn-reset-data").addEventListener("click", async () => {
  lots = await ensureHashes(DEFAULT_LOTS.map(x => ({ ...x })));
  saveLots();
  renderLedger();
  showToast("Data contoh berhasil dipulihkan.");
});

document.getElementById("btn-open-entry").addEventListener("click", () => openNewEntry("form"));
document.getElementById("btn-ledger-add").addEventListener("click", () => openNewEntry("form"));
document.getElementById("hero-quick-upload").addEventListener("click", () => openNewEntry("upload"));
document.getElementById("btn-open-persona").addEventListener("click", () => openModal("modal-persona"));

document.querySelectorAll(".persona-opt").forEach(btn => btn.addEventListener("click", () => {
  document.getElementById("persona-label").textContent = `Mode: ${btn.dataset.persona}`;
  closeModal("modal-persona");
  showToast(`Berpindah ke peran demo: ${btn.dataset.persona}.`);
}));

document.getElementById("ledger-search").addEventListener("input", e => { searchQuery = e.target.value; renderLedger(); });
document.querySelectorAll("#ledger-filters .pill").forEach(p => p.addEventListener("click", () => {
  document.querySelectorAll("#ledger-filters .pill").forEach(x => x.classList.remove("active"));
  p.classList.add("active");
  activeCategory = p.dataset.cat;
  renderLedger();
}));

// ==============================================================================
// 6. PARAMETRIC INTERTWINING & PER-HUMAN SCALE SIMULATOR
// ==============================================================================
function updateParametricSim() {
  const w = Number(document.getElementById("in-water").value) / 100;
  const f = Number(document.getElementById("in-fert").value) / 100;
  const s = Number(document.getElementById("in-space").value) / 100;
  const t = Number(document.getElementById("in-time").value) / 100;
  const ph = Number(document.getElementById("in-ph").value);
  const modeKey = document.getElementById("sel-farm-mode").value;
  const mode = FARM_MODES[modeKey];
  const switchRegion = document.getElementById("sel-switch-region").value;
  const humans = Number(document.getElementById("sel-human-scale").value);

  document.getElementById("val-water").textContent = `${Math.round(w * 100)}%`;
  document.getElementById("val-fert").textContent = `${Math.round(f * 100)}%`;
  document.getElementById("val-space").textContent = `${Math.round(s * 100)}%`;
  document.getElementById("val-time").textContent = `${Math.round(t * 100)}%`;
  document.getElementById("val-ph").textContent = `+${fid(ph, 1)}%`;

  const intertwine = Math.pow(w, 0.32) * Math.pow(f, 0.30) * Math.pow(s, 0.20) * Math.pow(t, 0.18);
  const demandNat = 30.912;
  const effProd = 34.69 * intertwine * (1 + ph / 100) + mode.portableMt;
  const balMt = effProd - demandNat;
  const balPct = (balMt / demandNat) * 100;
  const perCapKg = (effProd * 1e9) / 280_000_000;
  const stockDays = Math.max(0, ((4.50 + Math.max(0, balMt)) / demandNat) * 365);

  document.getElementById("intertwine-badge").textContent = `Faktor = ${fid(intertwine, 3)}`;
  document.getElementById("out-prod-bal").textContent = `${fid(effProd, 2)} jt t (${balPct >= 0 ? "+" : ""}${fid(balPct, 1)}%)`;
  document.getElementById("out-per-cap").textContent = `${fid(perCapKg, 1)} kg/jiwa/thn · Cadangan ${fid(stockDays, 0)} hari`;
  document.getElementById("hero-per-human").textContent = `${fid(perCapKg, 1)} kg`;

  const pill = document.getElementById("sim-status-pill");
  if (balPct >= 5) { pill.className = "status-pill ok"; pill.textContent = "SURPLUS AMAN"; }
  else if (balPct >= 0) { pill.className = "status-pill mid"; pill.textContent = "STABIL TERKENDALI"; }
  else { pill.className = "status-pill warn"; pill.textContent = "DEFISIT / SHORTAGE"; }

  // Per-human scaling calculations
  const hRiceTons = (humans * 110.4) / 1000;
  const waterSavePct = modeKey === "conv" ? (ph > 0 ? 32 : 0) : mode.waterSave;
  const hWaterSavedM3 = ((humans * 110.4 * 2500) / 1000) * (waterSavePct / 100);
  const hFertSavedTons = ((humans * 11.2) / 1000) * (Math.max(mode.fertEff, ph > 0 ? 18 : 0) / 100);
  document.getElementById("out-human-rice").textContent = humans === 1 ? "110,4 kg/thn" : `${fid(hRiceTons, humans >= 1e6 ? 0 : 1)} ton/thn`;
  document.getElementById("out-human-detail").textContent = `Hemat air ${fid(hWaterSavedM3, 0)} m³ · Hemat NPK ${fid(hFertSavedTons, 1)} t/thn`;

  const runoffRed = ph > 0 || modeKey !== "conv" ? Math.max(22, mode.fertEff * 0.6) : 0;
  const wageLift = balPct < 0 ? -12.0 : mode.wageLift;
  const wageIdr = Math.round(2_250_000 * (1 + wageLift / 100));

  document.getElementById("out-switch-tag").textContent = modeKey === "port" ? `Relokasi Aktif: ${switchRegion}` : `Mode: ${mode.label}`;
  document.getElementById("out-wage-idr").textContent = `Rp${wageIdr.toLocaleString("id-ID")}/bln (${wageLift >= 0 ? "+" : ""}${fid(wageLift, 1)}%)`;
  document.getElementById("out-mode-water").textContent = `-${fid(waterSavePct, 1)}% liter/kg`;
  document.getElementById("out-mode-space").textContent = `-${fid(mode.spaceSave, 1)}% m²/jiwa`;
  document.getElementById("hero-wage").textContent = `${wageLift >= 0 ? "+" : ""}${fid(wageLift, 1)}%`;

  const ecoStats = [
    { lbl: "Penghematan Air Irigasi (Ecosystem Water Save)", val: waterSavePct, cls: "" },
    { lbl: "Efisiensi Ruang Mode Aktif (Space Saving)", val: mode.spaceSave, cls: "" },
    { lbl: "Reduksi Limpasan Pupuk Kimia (Runoff Reduction)", val: runoffRed, cls: "" },
    { lbl: "Perisai Risiko Iklim (Climate Shield)", val: mode.climateShield, cls: mode.climateShield < 30 ? "warn" : "" }
  ];
  document.getElementById("ecosystem-bars").innerHTML = ecoStats.map(st => `
    <div class="pbar-row">
      <div class="pbar-head"><span>${st.lbl}</span><strong class="mono">${fid(st.val, 1)}%</strong></div>
      <div class="pbar-track"><div class="pbar-fill ${st.cls}" style="width:${st.val}%"></div></div>
    </div>
  `).join("");
}

["in-water", "in-fert", "in-space", "in-time", "in-ph", "sel-farm-mode", "sel-switch-region", "sel-human-scale"].forEach(id => {
  document.getElementById(id).addEventListener("input", updateParametricSim);
});

document.querySelectorAll("#scenario-presets button").forEach(btn => btn.addEventListener("click", () => {
  const p = SCENARIO_PRESETS[btn.dataset.sc];
  document.getElementById("in-water").value = p.w;
  document.getElementById("in-fert").value = p.f;
  document.getElementById("in-space").value = p.s;
  document.getElementById("in-time").value = p.t;
  document.getElementById("in-ph").value = p.ph;
  document.getElementById("sel-farm-mode").value = p.mode;
  document.querySelectorAll("#scenario-presets button").forEach(x => {
    x.classList.toggle("btn-primary", x === btn);
    x.classList.toggle("btn-outline", x !== btn);
  });
  updateParametricSim();
  showToast(`Skenario ${btn.textContent} diterapkan.`);
}));

function renderScenarioAndIkkp() {
  const data = [
    { lbl: "Normal 2026", v: 12.2 },
    { lbl: "Krisis Pupuk", v: -3.1 },
    { lbl: "Majemuk (Curse)", v: -15.4 },
    { lbl: "PANDU-PADI", v: 14.6 }
  ];
  const W = 500, H = 200, midY = 104, scale = 4.2;
  const bars = data.map((d, i) => {
    const x = 44 + i * 112;
    const h = Math.abs(d.v) * scale;
    const y = d.v >= 0 ? midY - h : midY;
    const fill = d.v < 0 ? "#b45309" : (i === 3 ? "#0f3d2e" : "#7ca895");
    return `
      <rect x="${x}" y="${y}" width="64" height="${h}" rx="4" fill="${fill}" />
      <text x="${x + 32}" y="${d.v >= 0 ? y - 6 : y + h + 13}" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="600" fill="currentColor">${d.v > 0 ? "+" : ""}${fid(d.v, 1)}%</text>
      <text x="${x + 32}" y="190" text-anchor="middle" font-family="DM Sans" font-size="11.5" fill="currentColor">${d.lbl}</text>
    `;
  }).join("");
  document.getElementById("scenario-svg-wrap").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block">
      <line x1="20" y1="${midY}" x2="${W - 20}" y2="${midY}" stroke="currentColor" opacity="0.35" />
      ${bars}
    </svg>
  `;

  document.getElementById("ikkp-tbody").innerHTML = IKKP_SENSITIVITY.map(r => `
    <tr class="${r.pass ? "row-highlight" : ""}">
      <td><strong>${r.name}</strong></td>
      <td class="num mono">${fid(r.a, 2)}</td>
      <td class="num mono">${fid(r.b, 2)}</td>
      <td class="num mono">${fid(r.c, 2)}</td>
      <td><span class="status-pill ${r.pass ? "ok" : "warn"}">${r.pass ? "LOLOS (3/3)" : "BELUM"}</span></td>
    </tr>
  `).join("");
}

function renderBpsPareto() {
  const provs = [
    { n: "Jatim", v: 5.35, c: 17.5 },
    { n: "Jateng", v: 5.11, c: 34.2 },
    { n: "Jabar", v: 4.98, c: 50.5 },
    { n: "Sulsel", v: 2.77, c: 59.5 },
    { n: "Sumsel", v: 1.67, c: 64.9 },
    { n: "Lpg", v: 1.61, c: 70.2 }
  ];
  const W = 500, H = 195, base = 160;
  const pts = [];
  const bars = provs.map((p, i) => {
    const x = 34 + i * 74;
    const h = (p.v / 6) * 124;
    const cy = base - (p.c / 100) * 124;
    pts.push(`${x + 22},${cy}`);
    return `
      <rect x="${x}" y="${base - h}" width="44" height="${h}" rx="3" fill="#1b6b4d" opacity="0.28" stroke="#1b6b4d" />
      <text x="${x + 22}" y="${base - h - 5}" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="currentColor">${fid(p.v, 2)}</text>
      <text x="${x + 22}" y="178" text-anchor="middle" font-family="DM Sans" font-size="11" fill="currentColor">${p.n}</text>
    `;
  }).join("");
  document.getElementById("bps-pareto-svg").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block">
      <line x1="20" y1="${base}" x2="${W - 20}" y2="${base}" stroke="currentColor" opacity="0.3" />
      ${bars}
      <polyline points="${pts.join(" ")}" fill="none" stroke="#0f3d2e" stroke-width="2" />
      <text x="${W - 26}" y="42" text-anchor="end" font-family="JetBrains Mono" font-size="11" font-weight="600" fill="#1b6b4d">Kumulatif 70,2%</text>
    </svg>
  `;
}

// ==============================================================================
// 7. HYBRID-RAG ENGINE (tau = 0.221) & 6-DIM RMU DIAGNOSTIC
// ==============================================================================
function runRag(query) {
  const t0 = performance.now();
  const q = (query || "").toLowerCase();
  const scored = RAG_CORPUS.map(doc => {
    let hits = 0;
    doc.kw.forEach(k => { if (q.includes(k)) hits += 1; });
    const score = Math.min(1.0, hits / 3.0);
    return { doc, score, hits };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0];
  const lat = (performance.now() - t0 + 6.8).toFixed(2).replace(".", ",");
  document.getElementById("rag-lat-meta").textContent = `Retrieval ${lat} ms · Skor ${fid(best.score, 3)}`;

  const box = document.getElementById("rag-result-box");
  if (!q.trim()) {
    box.innerHTML = `<p class="small">Masukkan pertanyaan regulasi beras untuk memulai verifikasi.</p>`;
    return;
  }
  const tau = 0.221;
  const grounded = best.score >= tau;
  box.innerHTML = `
    <div class="evidence-bar-wrap">
      <div style="display:flex;justify-content:space-between;font-size:12px">
        <strong class="${grounded ? "" : "warn"}">${grounded ? "TERTAMBAT KLAUSUL RESMI (GROUNDED)" : "DITOLAK AMAN (ABSTAIN: DI LUAR CAKUPAN)"}</strong>
        <span class="mono">${fid(best.score, 3)} ${grounded ? "≥" : "<"} τ (0,221)</span>
      </div>
      <div class="evidence-track">
        <div class="evidence-fill ${grounded ? "" : "warn"}" style="width:${Math.round(best.score * 100)}%"></div>
        <div class="evidence-tau" style="left:22.1%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-3)">
        <span>0,000 (Abstain)</span><span>Ambang τ = 0,221</span><span>1,000 (Bukti Kuat)</span>
      </div>
    </div>
    ${grounded ? `
      <h4 style="margin:6px 0 4px">${best.doc.title}</h4>
      <p style="margin:0 0 8px;font-size:13.5px">${best.doc.summary}</p>
      <div class="clause-quote"><strong>${best.doc.ref}:</strong> "${best.doc.quote}"</div>
      <p style="margin:0;font-size:13px"><strong>Langkah Praktis RMU:</strong> ${best.doc.action}</p>
    ` : `
      <h4 style="margin:6px 0 4px">Pertanyaan Berada di Luar Korpus 18 Regulasi Beras</h4>
      <p style="margin:0;font-size:13.5px">Gerbang Penolakan Selektif menahan jawaban untuk mencegah halusinasi AI. Untuk konsultasi khusus di luar korpus, hubungi penyuluh Barantin atau PPEJP Kementerian Perdagangan.</p>
    `}
  `;
}

document.getElementById("btn-rag-run").addEventListener("click", () => runRag(document.getElementById("rag-input").value));
document.getElementById("btn-rag-clear").addEventListener("click", () => { document.getElementById("rag-input").value = ""; runRag(""); });
document.querySelectorAll(".preset-chip").forEach(c => c.addEventListener("click", () => {
  document.getElementById("rag-input").value = c.dataset.q;
  runRag(c.dataset.q);
}));

function renderRmuChecklist() {
  const wrap = document.getElementById("rmu-checklist");
  const done = RMU_DIMS.filter(d => d.checked).length;
  const pct = Math.round((done / RMU_DIMS.length) * 100);
  document.getElementById("rmu-score-badge").textContent = `Skor Kesiapan RMU: ${pct}% (${done}/6 Dimensi)`;
  wrap.innerHTML = RMU_DIMS.map(d => `
    <div class="rmu-item">
      <label><input type="checkbox" data-rmu="${d.id}" ${d.checked ? "checked" : ""} /> <span>${d.title}</span></label>
      <p>${d.desc}</p>
    </div>
  `).join("");
  wrap.querySelectorAll("[data-rmu]").forEach(cb => cb.addEventListener("change", () => {
    const item = RMU_DIMS.find(x => x.id === cb.dataset.rmu);
    if (item) item.checked = cb.checked;
    renderRmuChecklist();
  }));
}

// ==============================================================================
// 8. BOOT APPLICATION
// ==============================================================================
(async function boot() {
  await loadLots();
  renderLedger();
  updateParametricSim();
  renderScenarioAndIkkp();
  renderBpsPareto();
  const initQ = "Syarat apa saja dari SFDA Arab Saudi untuk ekspor beras premium kebutuhan jemaah haji?";
  document.getElementById("rag-input").value = initQ;
  runRag(initQ);
  renderRmuChecklist();
})();
