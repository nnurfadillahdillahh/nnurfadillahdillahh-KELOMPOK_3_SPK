from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.ikan import router as ikan_router
from app.routes.rekomendasi import router as rekomendasi_router

app = FastAPI(
    title="SPK Pemilihan Ikan",
    description="API Sistem Pendukung Keputusan Pemilihan Ikan Konsumsi",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Ganti dengan daftar asal yang diizinkan jika perlu
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ikan_router)
app.include_router(rekomendasi_router)

@app.get("/")
def home():
    return {
        "message": "Backend SPK Pemilihan Ikan berhasil dijalankan"
    }