
import numpy as np


def hitung_ahp(bobot_pengguna):

    kriteria = [
        "air",
        "protein",
        "energi",
        "lemak",
        "besi"
    ]

    nilai = np.array(
        [bobot_pengguna[k] for k in kriteria],
        dtype=float
    )

    if np.any(nilai < 1) or np.any(nilai > 5):
        raise ValueError("Bobot harus berada pada skala 1-5")

    jumlah = len(kriteria)

    # Membentuk matriks perbandingan berpasangan
    matriks = np.zeros((jumlah, jumlah))

    for i in range(jumlah):
        for j in range(jumlah):
            matriks[i][j] = nilai[i] / nilai[j]

    # Normalisasi matriks
    jumlah_kolom = matriks.sum(axis=0)
    matriks_normalisasi = matriks / jumlah_kolom

    # Menghitung bobot prioritas
    bobot = matriks_normalisasi.mean(axis=1)

    # Menghitung konsistensi
    hasil_kali = np.dot(matriks, bobot)
    lambda_max = np.mean(hasil_kali / bobot)

    ci = (lambda_max - jumlah) / (jumlah - 1)

    # Random Index untuk 5 kriteria
    ri = 1.12

    cr = ci / ri if ri != 0 else 0

    return {
        "kriteria": kriteria,
        "matriks": matriks.tolist(),
        "bobot": {
            kriteria[i]: float(bobot[i])
            for i in range(jumlah)
        },
        "lambda_max": float(lambda_max),
        "ci": float(ci),
        "cr": float(cr),
        "konsisten": bool(cr <= 0.1)
    }
