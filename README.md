# NutriFish SPK
## Sistem Pendukung Keputusan Pemilihan Ikan Konsumsi Berdasarkan Kandungan Gizi Menggunakan Metode AHP dan TOPSIS Berbasis Web

## 1. Deskripsi Proyek

NutriFish SPK merupakan sistem pendukung keputusan berbasis web yang dikembangkan untuk membantu masyarakat dalam memilih ikan konsumsi berdasarkan kandungan gizinya.

Sistem ini menerapkan kombinasi dua metode, yaitu **Analytical Hierarchy Process (AHP)** dan **Technique for Order Preference by Similarity to Ideal Solution (TOPSIS)**.

Metode AHP digunakan untuk menentukan bobot prioritas dari setiap kriteria berdasarkan tingkat kepentingannya. Selanjutnya, metode TOPSIS digunakan untuk menghitung nilai preferensi dan menentukan peringkat alternatif ikan berdasarkan bobot kriteria yang diperoleh dari AHP.

## 2. Tujuan Penelitian

1. Membantu masyarakat dalam memilih ikan konsumsi berdasarkan kandungan gizinya.
2. Menerapkan metode AHP untuk menentukan bobot prioritas setiap kriteria.
3. Menerapkan metode TOPSIS untuk menghitung nilai preferensi dan menentukan peringkat alternatif ikan.
4. Mengembangkan sistem pendukung keputusan berbasis web untuk menyajikan hasil rekomendasi ikan.

## 3. Dataset

Dataset penelitian bersumber dari **Tabel Komposisi Pangan Indonesia (TKPI) Tahun 2017**.

Informasi dataset:
- Sumber data: Tabel Komposisi Pangan Indonesia (TKPI) 2017.
- Jumlah alternatif: 25 jenis ikan konsumsi.
- Jumlah kriteria: 5 kriteria.
- Objek penelitian: Kandungan gizi ikan konsumsi.

### Kriteria Penilaian

| No. | Kriteria | Jenis |
|---|---|---|
| 1 | Air | Cost |
| 2 | Protein | Benefit |
| 3 | Energi | Benefit |
| 4 | Lemak | Cost |
| 5 | Besi | Benefit |

## 4. Metode yang Digunakan

### A. Analytical Hierarchy Process (AHP)

AHP digunakan untuk menentukan bobot prioritas setiap kriteria berdasarkan tingkat kepentingannya.

Tahapan perhitungan:
1. Membuat matriks perbandingan berpasangan.
2. Melakukan normalisasi matriks.
3. Menghitung bobot prioritas setiap kriteria.
4. Menghitung Consistency Index (CI).
5. Menghitung Consistency Ratio (CR).

Matriks perbandingan dinyatakan konsisten apabila nilai CR ≤ 0,10.

### B. Technique for Order Preference by Similarity to Ideal Solution (TOPSIS)

TOPSIS digunakan untuk menghitung nilai preferensi dan menentukan peringkat dari 25 alternatif ikan.

Tahapan perhitungan:
1. Membuat matriks keputusan.
2. Melakukan normalisasi matriks keputusan.
3. Menghitung matriks normalisasi terbobot menggunakan bobot AHP.
4. Menentukan solusi ideal positif dan negatif.
5. Menghitung jarak setiap alternatif terhadap solusi ideal positif dan negatif.
6. Menghitung nilai preferensi setiap alternatif.
7. Mengurutkan alternatif berdasarkan nilai preferensi.

## 5. Fitur Sistem

1. **Beranda:** Menampilkan halaman utama dan pengaturan tingkat kepentingan kriteria.
2. **Hasil Rekomendasi:** Menampilkan hasil perankingan ikan berdasarkan nilai preferensi TOPSIS.
3. **Detail Ikan & Nutrisi:** Menampilkan informasi jenis ikan dan kandungan gizinya.
4. **Riwayat:** Menampilkan riwayat hasil rekomendasi.

## 6. Teknologi yang Digunakan

- Python untuk pengembangan backend.
- FastAPI untuk layanan backend.
- HTML, CSS, dan JavaScript untuk antarmuka frontend.
- Supabase sebagai layanan database.
- Metode AHP dan TOPSIS untuk proses pengambilan keputusan.

## 7. Struktur Folder

```text
PEMILIHAN_IKAN/
│
├── app/
│   └── config/
│
├── backend/
│
├── frontend/
│
├── public/
│
├── stitch_fish_nutrition_decision_system/
│
├── .gitignore
└── README.md
```

## 8. Persyaratan Menjalankan Aplikasi

Sebelum menjalankan aplikasi, pastikan perangkat sudah memiliki:

- Python.
- Visual Studio Code.
- Git.
- Browser (Google Chrome atau Microsoft Edge).
- Koneksi internet untuk layanan Supabase jika digunakan oleh aplikasi.

## 9. Cara Menjalankan Aplikasi

### A. Clone Repository

Buka terminal atau PowerShell, kemudian jalankan perintah:

```bash
git clone https://github.com/nnurfadillahdillahh/nnurfadillahdillahh-KELOMPOK_3_SPK.git
```

Masuk ke folder proyek:

```bash
cd nnurfadillahdillahh-KELOMPOK_3_SPK
```

### B. Membuka Proyek

Buka folder proyek menggunakan Visual Studio Code:

```bash
code .
```

### C. Membuat Virtual Environment

Jalankan perintah berikut pada terminal:

```bash
python -m venv .venv
```

Aktifkan virtual environment pada Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Jika menggunakan Command Prompt:

```cmd
.venv\Scripts\activate.bat
```

### D. Menginstal Dependencies

Pastikan terminal berada pada folder backend yang memiliki file `requirements.txt`, kemudian jalankan:

```bash
pip install -r requirements.txt
```

Jika file `requirements.txt` berada di folder utama proyek, jalankan perintah dari folder utama.

### E. Menjalankan Backend

Masuk ke folder backend:

```bash
cd backend
```

Jalankan server FastAPI (jika file utama bernama `main.py` dan objek aplikasinya bernama `app`):

```bash
uvicorn main:app --reload
```

Jika berhasil, backend dapat diakses melalui:

```text
http://127.0.0.1:8000
```

Dokumentasi API FastAPI dapat dibuka melalui:

```text
http://127.0.0.1:8000/docs
```

### F. Menjalankan Frontend

1. Buka folder `frontend` pada Visual Studio Code.
2. Cari file utama frontend, misalnya `index.html`.
3. Jalankan file menggunakan ekstensi Live Server pada Visual Studio Code, jika frontend menggunakan halaman HTML statis.
4. Buka alamat lokal yang ditampilkan oleh Live Server pada browser.

Pastikan backend sudah berjalan apabila frontend membutuhkan layanan API dari backend.

### G. Konfigurasi Database

Jika aplikasi menggunakan Supabase, pastikan konfigurasi URL dan API key Supabase sudah diatur sesuai kebutuhan aplikasi.

Gunakan file `.env` apabila proyek membutuhkannya. Jangan mengunggah file yang berisi API key atau informasi rahasia ke repository GitHub.

## 10. Link Hosting

Aplikasi NutriFish SPK dapat diakses melalui tautan berikut:

**Link Hosting:** https://pemilihan-ikan-spk.vercel.app/

## 11. Hasil Perankingan

Contoh hasil rekomendasi yang ditampilkan pada sistem:

| Peringkat | Alternatif Ikan | Nilai Preferensi |
|---|---|---:|
| 1 | Ikan baronang | 0,8240 |
| 2 | Ikan bambangan | 0,7900 |
| 3 | Ikan cakalang | 0,7753 |
| 4 | Ikan sidat | 0,7369 |
| 5 | Ikan layur | 0,6473 |

Nilai preferensi yang lebih tinggi menunjukkan peringkat alternatif yang lebih tinggi berdasarkan bobot dan prioritas kriteria yang digunakan.

## 12. Kesimpulan

NutriFish SPK merupakan sistem pendukung keputusan berbasis web yang menggabungkan metode AHP dan TOPSIS dalam proses pemilihan ikan konsumsi berdasarkan kandungan gizi.

AHP digunakan untuk menghasilkan bobot prioritas kriteria, sedangkan TOPSIS digunakan untuk menghitung nilai preferensi dan menentukan peringkat alternatif ikan. Melalui sistem ini, pengguna dapat memperoleh rekomendasi ikan berdasarkan prioritas kandungan gizi yang dipilih.
