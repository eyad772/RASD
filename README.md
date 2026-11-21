# GeoAI Urban Growth & Telecom Infrastructure Intelligence Platform

A geospatial artificial intelligence platform designed to analyze urban expansion patterns and provide data-driven insights for telecom infrastructure planning.

---

## 🎯 Project Objectives

- **Urban Growth Analysis** — Ingest and process multi-spectral satellite imagery to detect and forecast urban expansion.
- **Telecom Infrastructure Intelligence** — Correlate urban growth projections with network demand to identify underserved areas and screen cell tower candidates.
- **Integrated Decision Support** — Deliver spatial layers and interactive maps via modern web and tile-serving technologies.

---

## 📋 Project Status

| Component | Status | Details |
| :--- | :--- | :--- |
| **Development Environment** | ✅ Verified | Docker Desktop, Compose v2, Git, and WSL 2 active |
| **Docker Infrastructure** | ✅ Operational | PostgreSQL/PostGIS, FastAPI backend, React frontend, and Martin vector tile server running |
| **Architecture Documentation** | ✅ Detailed | Core vs. optional technologies, service communication, and storage strategies documented |
| **GeoAI & ML Models** | 🔲 Planned | Image preparation (P1), building mapping (P2), and urban growth prediction (P3) |
| **Telecom Analytics** | 🔲 Planned | Network demand estimation (P4) and candidate tower planning (P5) |

> **Note:** The current repository establishes the verified technical foundation and container infrastructure. No machine learning models or satellite datasets have been ingested yet.

---

## 🛠️ Technology Stack

- **Backend & APIs:** Python 3.12, FastAPI, Uvicorn
- **Spatial Database:** PostgreSQL 16 + PostGIS 3.4
- **Vector Tile Server:** Martin (Rust-based MVT server)
- **Frontend UI:** React 18, Nginx reverse proxy (MapLibre GL planned)
- **Geospatial Processing (Planned):** GDAL, Rasterio, GeoPandas, NumPy, pandas, SciPy
- **Deep Learning (Planned):** PyTorch
- **Orchestration & Tracking (Optional):** Prefect, MLflow

---

## 🚀 Quick Start

### 1. Prerequisites
- Docker Desktop with WSL 2 backend running.
- Git.

### 2. Configure Environment
```powershell
cd infrastructure\docker
Copy-Item .env.example .env
```

### 3. Launch Services
```powershell
docker compose up --build -d
```

### 4. Access Running Services
- **Web Dashboard:** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:8000/docs](http://localhost:8000/docs) (or [http://localhost:8000/health](http://localhost:8000/health))
- **Martin Vector Tile Catalog:** [http://localhost:3001/catalog](http://localhost:3001/catalog)
- **Database (PostGIS):** `localhost:5432`

---

## 📁 Repository Structure

```text
geoai-platform/
├── docs/
│   ├── ARCHITECTURE.md          # Comprehensive system architecture & workflow design
│   └── DEVELOPMENT_SETUP.md     # Step-by-step developer setup and troubleshooting
│
├── infrastructure/
│   └── docker/
│       ├── .env.example         # Template environment configuration
│       ├── docker-compose.yml   # Multi-container service definitions
│       ├── init-db.sql          # PostGIS extension & schema bootstrap
│       └── README.md            # Docker infrastructure guide
│
├── src/
│   ├── backend/                 # FastAPI backend placeholder
│   │   ├── app/
│   │   │   ├── __init__.py
│   │   │   └── main.py          # Health & readiness probes
│   │   ├── Dockerfile
│   │   └── requirements.txt
│   │
│   └── frontend/                # React dashboard placeholder
│       ├── public/
│       ├── src/
│       │   ├── App.css
│       │   ├── App.js
│       │   └── index.js
│       ├── Dockerfile           # Multi-stage build (Node -> Nginx)
│       ├── nginx.conf           # Reverse proxy configuration
│       └── package.json
│
├── .gitignore                   # Excludes env files, raster data, models, logs
└── README.md                    # Project overview & quick start
```

---

## 📚 Further Documentation

- **[System Architecture](docs/ARCHITECTURE.md)** — Detailed analysis of data flows, service boundaries, storage strategies, and the six-stage roadmap (P1–P6).
- **[Development Setup Guide](docs/DEVELOPMENT_SETUP.md)** — In-depth setup, verification commands, and troubleshooting common issues.
