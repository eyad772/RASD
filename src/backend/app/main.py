from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
import psycopg

app = FastAPI(title="GeoAI Platform API", description="Initial API foundation for the GeoAI platform.", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok", "service": "geoai-backend"}

@app.get("/health/ready")
def readiness():
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        return {"status": "degraded", "database": "not_configured"}
    try:
        with psycopg.connect(database_url, connect_timeout=3) as conn:
            conn.execute("SELECT 1")
        return {"status": "ok", "database": "connected"}
    except Exception as exc:
        return {"status": "not_ready", "database": "unavailable", "detail": str(exc)}
