# PANDU-PADI: Platform Pemantauan Stok, Simulasi Parametrik & Kompetensi Mutu Beras

Aplikasi web fungsional (*working prototype*) pendukung naskah esai **Tim Betelguese (President University, IT & IRE)** pada **Indonesia Youth Innovation Essay Competition (IYIEC) 2027** (Subtema 01: Teknologi, Digitalisasi, dan Kecerdasan Buatan).

- **Live Demo (Netlify):** https://pandu-padi-iyiec-2027.netlify.app
- **Repositori (GitHub):** https://github.com/prince-salman/pandu-padi-iyiec-2027

## Modul Interaktif Siap Uji (Zero-Auth)
1. **Beranda (Landing Page):** Ringkasan metrik real-time (total stok terpantau, skala per manusia, Indeks Ketahanan IKKP, proyeksi upah operator, checksum SHA-256), alur kerja 4 langkah, dan FAQ.
2. **Live Stock & Ledger (Full CRUD + Upload CSV/JSON + Ekspor):** Catat, sunting, hapus lot stok domestik, cadangan CBP, pesanan ekspor, dan pasokan pupuk bilateral; unggah berkas `.csv`/`.json` nyata; verifikasi checksum integritas `SHA-256` lokal dengan persistensi `localStorage`; ekspor `.csv`/`.json`.
3. **Simulasi Parametrik Intertwining & Skala Per Manusia:** Model saling mengunci (`Air × Pupuk Bilateral × Ruang × Waktu/Iklim`), perbandingan mode `Sawah Konvensional`, `Vertical Farming (Intro)`, dan `Portable Modular (Switches Place of Usage)` ke kabupaten defisit/3T, skala per manusia (`1` hingga `280 juta` jiwa), upah struktural (`+28,5%`), dana *maintenance flywheel* (`12%`), dampak ekosistem (`%`), serta uji sensitivitas 3 skema bobot IKKP (`≥ 80`).
4. **Bilateral Pupuk-Beras & Bisnis B2B2G:** Ketergantungan impor pupuk bilateral (`KCl 95%`, `Fosfat 90%`), konsentrasi 6 lumbung padi BPS (`χ² = 58,14`, `p < 0,0001`), radar pasar ekspor dunia, dan proyeksi bisnis B2B2G (petani & RMU kecil 100% gratis).
5. **Tutor AI Hybrid-RAG & Diagnostik RMU:** Pencarian hibrida dengan Gerbang Penolakan Selektif (`τ = 0,221`; McNemar `p = 0,00195`) pada 18 klausul regulasi beras + asesmen 6 dimensi RMU.
