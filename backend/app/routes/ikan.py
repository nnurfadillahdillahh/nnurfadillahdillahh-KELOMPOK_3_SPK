from fastapi import APIRouter

from app.database.connection import supabase
from app.services.topsis import FALLBACK_FISH

router = APIRouter()


@router.get("/ikan")
def get_ikan():
    try:
        response = supabase.table("dataset_ikan").select("*").execute()
        data = response.data or []
        source = "database"
    except Exception:
        data = FALLBACK_FISH
        source = "fallback"

    return {
        "status": "success",
        "jumlah_data": len(data),
        "source": source,
        "data": data,
    }