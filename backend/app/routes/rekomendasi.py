from fastapi import APIRouter, HTTPException

from app.database.connection import supabase
from app.services.ahp import hitung_ahp
from app.services.topsis import FALLBACK_FISH, calculate_topsis
from app.schemas.request import RecommendationRequest

router = APIRouter()


@router.post("/rekomendasi/")
def post_rekomendasi(payload: RecommendationRequest):
    bobot = payload.bobot.model_dump()

    # 1. Hitung AHP (bobot harus skala 1-5)
    try:
        ahp_result = hitung_ahp(bobot)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    # 2. Ambil data ikan dari DB, fallback ke FALLBACK_FISH
       # 2. Ambil data ikan dari DB, fallback ke FALLBACK_FISH
    try:
        response = supabase.table("dataset_ikan").select("*").execute()
        rows = response.data or []
        
        # --- PENERJEMAH NAMA KOLOM DATABASE ---
        # Memastikan backend mengirim nama kolom yang benar ke frontend
        for row in rows:
            # 1. Cari nama ikan
            if "nama_ikan" not in row or not row["nama_ikan"]:
                row["nama_ikan"] = row.get("nama") or row.get("name") or row.get("jenis") or "Ikan Tidak Diketahui"
            
            # 2. Cari nama ilmiah
            if "nama_ilmiah" not in row or not row["nama_ilmiah"]:
                row["nama_ilmiah"] = row.get("nama_latin") or row.get("latin") or "-"
        # ----------------------------------------
        
        source = "database"
    except Exception as e:
        print(f"Error DB: {e}")
        rows = FALLBACK_FISH
        source = "fallback"

    # 3. Hitung TOPSIS pakai bobot prioritas dari AHP
    topsis_result = calculate_topsis(rows, ahp_result["bobot"])

    return {
        "status": "success",
        "source": source,
        "cr": ahp_result["cr"],
        "konsisten": ahp_result["konsisten"],
        "lambda_max": ahp_result["lambda_max"],
        "ci": ahp_result["ci"],
        "matriks_ahp": ahp_result["matriks"],
        "kriteria": ahp_result["kriteria"],
        "bobot_prioritas": ahp_result["bobot"],
        "ideal_positif": topsis_result["ideal_positif"],
        "ideal_negatif": topsis_result["ideal_negatif"],
        "hasil": topsis_result["hasil"],
    }