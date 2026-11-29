import math
from typing import Dict, Iterable, List

CRITERIA = ["air", "protein", "energi", "lemak", "besi"]

FALLBACK_FISH = [
    {"nama_ikan": "Ikan Tuna", "nama_ilmiah": "Thunnus albacares", "air": 68.0, "protein": 28.2, "energi": 132.0, "lemak": 1.3, "besi": 1.7},
    {"nama_ikan": "Ikan Bandeng", "nama_ilmiah": "Chanos chanos", "air": 70.8, "protein": 20.0, "energi": 129.0, "lemak": 4.8, "besi": 2.0},
    {"nama_ikan": "Ikan Kembung", "nama_ilmiah": "Rastrelliger kanagurta", "air": 73.0, "protein": 21.4, "energi": 112.0, "lemak": 4.0, "besi": 1.3},
    {"nama_ikan": "Ikan Lele", "nama_ilmiah": "Clarias gariepinus", "air": 76.0, "protein": 17.0, "energi": 84.0, "lemak": 6.6, "besi": 1.2},
    {"nama_ikan": "Ikan Mas", "nama_ilmiah": "Cyprinus carpio", "air": 76.7, "protein": 18.3, "energi": 130.0, "lemak": 5.8, "besi": 1.2},
]


def _number(value, default: float = 0.0) -> float:
    try:
        number = float(value)
        return number if math.isfinite(number) else default
    except (TypeError, ValueError):
        return default


def _pick(row: Dict, *names: str, default: float = 0.0) -> float:
    for name in names:
        if name in row:
            return _number(row[name], default)
    return default


def normalize_fish_rows(rows: Iterable[Dict]) -> List[Dict]:
    normalized = []
    for row in rows:
        item = dict(row)
        item["air"] = _pick(row, "air", "kadar_air")
        item["protein"] = _pick(row, "protein", "kadar_protein")
        item["energi"] = _pick(row, "energi", "kadar_energi", "kalori")
        item["lemak"] = _pick(row, "lemak", "kadar_lemak")
        item["besi"] = _pick(row, "besi", "zat_besi", "kadar_besi", "fe")
        item["nama_ikan"] = row.get("jenis_ikan") or row.get("nama_ikan") or row.get("nama") or "Ikan Tidak Diketahui"
        item["nama_ilmiah"] = row.get("nama_ilmiah") or row.get("nama_latin") or ""
        normalized.append(item)
    return normalized


def calculate_topsis(rows: List[Dict], weights: Dict[str, float]) -> Dict:
    rows = normalize_fish_rows(rows)
    if not rows:
        rows = normalize_fish_rows(FALLBACK_FISH)

    # 1. Hitung pembagi normalisasi (akar dari jumlah kuadrat)
    column_norms = {
        criterion: math.sqrt(sum(_number(row.get(criterion)) ** 2 for row in rows))
        for criterion in CRITERIA
    }

    # 2. Hitung matriks ternormalisasi terbobot
    weighted = []
    for row in rows:
        weighted_row = dict(row)
        for criterion in CRITERIA:
            denominator = column_norms[criterion]
            normalized_value = _number(row.get(criterion)) / denominator if denominator else 0.0
            weighted_row[criterion] = normalized_value * _number(weights.get(criterion))
        weighted.append(weighted_row)

    # 3. Tentukan Solusi Ideal Positif dan Negatif
    ideal_positive = {}
    ideal_negative = {}
    
    # Atribut Cost: Semakin kecil semakin baik (Air dan Lemak)
    # Atribut Benefit: Semakin besar semakin baik (Protein, Energi, Besi)
    COST_CRITERIA = ["air", "lemak"]
    
    for criterion in CRITERIA:
        values = [row[criterion] for row in weighted]
        
        if criterion in COST_CRITERIA:
            ideal_positive[criterion] = min(values)
            ideal_negative[criterion] = max(values)
        else:
            ideal_positive[criterion] = max(values)
            ideal_negative[criterion] = min(values)

    # 4. Hitung Jarak (D+ dan D-) serta Nilai Preferensi
    results = []
    for index, row in enumerate(weighted):
        d_positive = math.sqrt(sum((row[criterion] - ideal_positive[criterion]) ** 2 for criterion in CRITERIA))
        d_negative = math.sqrt(sum((row[criterion] - ideal_negative[criterion]) ** 2 for criterion in CRITERIA))
        preference = d_negative / (d_positive + d_negative) if d_positive + d_negative else 0.0
        result = dict(rows[index])
        result.update({
            "d_positive": round(d_positive, 6),
            "d_negative": round(d_negative, 6),
            "nilai_preferensi": round(preference, 6),
        })
        results.append(result)

    # 5. Urutkan berdasarkan nilai preferensi tertinggi
    results.sort(key=lambda item: item["nilai_preferensi"], reverse=True)
    for rank, item in enumerate(results, start=1):
        item["peringkat"] = rank

    return {
        "ideal_positif": {key: round(value, 6) for key, value in ideal_positive.items()},
        "ideal_negatif": {key: round(value, 6) for key, value in ideal_negative.items()},
        "hasil": results, # <-- Pastikan 'hasil' berisi data yang sudah diterjemahkan
    }