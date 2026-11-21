# GeoAI Platform Architecture

## 1. System Overview

The **GeoAI Urban Growth & Telecom Infrastructure Intelligence Platform** turns multi-temporal satellite imagery and geospatial data into validated urban expansion forecasts and telecom infrastructure planning intelligence.

> **Status:** Initial technical foundation only. The runtime infrastructure, database, API, and frontend scaffolding are verified. Application-specific AI models, satellite ingestion pipelines, and RF network simulations are planned for subsequent phases.

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                             PRESENTATION LAYER                              │
│         React Single-Page Application (SPA) + MapLibre GL Visualization      │
└───────────────────────┬───────────────────────────────┬─────────────────────┘
                        │ HTTP / JSON                   │ Vector Tiles (MVT)
                        ▼                               ▼
┌─────────────────────────────────┐           ┌───────────────────────────────┐
│           API LAYER             │           │       VECTOR TILE SERVER      │
│     FastAPI Application Server  │           │     Martin (Rust-based MVT)   │
└───────────────┬─────────────────┘           └───────────────┬───────────────┘
                │ SQL / Psycopg                               │ Direct Tile SQL
                ▼                                             ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                                 DATA LAYER                                  │
│                 PostgreSQL 16 + PostGIS 3.4 Spatial Database                 │
│         (Stores vector features, site candidates, metadata, scenarios)      │
└───────────────────────────────────────▲─────────────────────────────────────┘
                                        │ Spatial Ingestion & Analysis
┌───────────────────────────────────────┴─────────────────────────────────────┐
│                    GEOAI PROCESSING & ORCHESTRATION                         │
│                           (Planned Services)                                │
│  • Pipelines: GDAL, Rasterio, GeoPandas, NumPy, pandas, SciPy               │
│  • Deep Learning: PyTorch                                                   │
│  • Orchestration: Prefect Workflows                                         │
│  • Experiment Tracking: MLflow (Optional)                                   │
│  • Raster & Model Storage: S3-compatible Object Storage / Local File Store  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Technology Stack

### Core Technologies

| Technology | Category | Role & Responsibility | Current Status |
| :--- | :--- | :--- | :--- |
| **Python 3.12** | Runtime | Primary language for backend APIs, geospatial computing, and data pipelines. | Configured in backend Docker container |
| **FastAPI** | Backend API | High-performance asynchronous REST API for health probes, layer metadata, scenario queries, and analysis triggering. | Deployed & verified (health endpoints) |
| **PostgreSQL 16 + PostGIS 3.4** | Spatial Database | Relational and geospatial database storing vector geometries, administrative boundaries, telecom assets, building footprints, and run metadata. | Deployed & verified (`postgis_full_version` confirmed) |
| **React 18** | Frontend UI | Component-based dashboard interface for users to inspect urban change scenarios and planning layers. | Deployed & verified (served via Nginx) |
| **MapLibre GL** | Geospatial Viz | WebGL-based map renderer for smooth display of vector tiles, satellite overlays, and planning candidates. | Planned for frontend integration |
| **Martin** | Vector Tile Server | High-throughput tile server written in Rust, generating Mapbox Vector Tiles (MVT) on-the-fly directly from PostGIS tables and functions. | Deployed & verified (`/catalog` active) |
| **GDAL & Rasterio** | Raster Processing | Geospatial data abstraction library and Python API for reading, reprojecting, clipping, masking, and tiling large raster datasets. | Planned for worker pipeline |
| **GeoPandas & SciPy** | Vector Analytics | Spatial dataframes and scientific computing for spatial joins, buffer generation, clustering, and distance calculations. | Planned for worker pipeline |
| **NumPy & pandas** | Data Processing | Numerical operations, tabular analytics, and temporal metric aggregations. | Planned for worker pipeline |
| **PyTorch** | Deep Learning | Deep neural network training and batch inference for land cover classification, building footprint segmentation, and change prediction. | Planned for model training & inference |

### Optional & Planned Technologies

| Technology | Category | Role & Responsibility | Status |
| :--- | :--- | :--- | :--- |
| **Prefect** | Orchestration | Coordinates multi-step, long-running pipelines (satellite ingestion, tile pre-processing, model training, accuracy validation). | Planned — not required for local basic scaffold |
| **MLflow** | MLOps | Tracks model parameters, loss curves, confusion matrices, and model weights during model experimentation. | Planned — optional tracking server |

---

## 3. Container Services & Communication

The initial local environment runs four containerized services configured via Docker Compose:

1. **`geoai-database` (`database`)**
   - **Base Image:** `postgis/postgis:16-3.4`
   - **Internal Port:** `5432` | **Host Port:** `${POSTGRES_PORT:-5432}`
   - **Data Volume:** `postgres_data` (persistent database storage)
   - **Initialization:** Automatically mounts `init-db.sql` to enable `postgis` and `postgis_topology` extensions and create the `geoai` schema.
   - **Healthcheck:** `pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}`.

2. **`geoai-backend` (`backend`)**
   - **Base Image:** `python:3.12-slim` (custom build from `src/backend/Dockerfile`)
   - **Internal Port:** `8000` | **Host Port:** `${BACKEND_PORT:-8000}`
   - **Connections:** Connects to `database:5432` via `psycopg` connection string.
   - **Endpoints:**
     - `GET /health`: Basic container health check.
     - `GET /health/ready`: Database connectivity verification probe.
   - **Healthcheck:** Python probe against `http://127.0.0.1:8000/health`.

3. **`geoai-frontend` (`frontend`)**
   - **Base Image:** Multi-stage build (`node:20-alpine` build stage -> `nginx:1.27-alpine` runtime)
   - **Internal Port:** `80` | **Host Port:** `${FRONTEND_PORT:-3000}`
   - **Reverse Proxy:** Nginx proxies `/api/*` directly to `backend:8000/*`, preventing cross-origin request issues in browser environments.

4. **`geoai-martin` (`martin`)**
   - **Base Image:** `ghcr.io/maplibre/martin:v0.15.0`
   - **Internal Port:** `3000` | **Host Port:** `${MARTIN_PORT:-3001}`
   - **Connections:** Connects to `database:5432` to discover spatial tables and expose tile endpoints.
   - **Endpoints:** `GET /catalog` returns available vector tile sources.

---

## 4. End-to-End Data Flow

The platform is designed around six structured development stages:

```text
[ Raw Imagery / Open Data ]
             │
             ▼
[ P1: Imagery Preparation ] ──> Cloud-optimized GeoTIFFs (COG) & Tiled chips
             │
             ▼
[ P2: Building & Land Cover Mapping ] ──> Segmentation masks & Vectorized polygons
             │
             ▼
[ P3: Urban Growth Prediction ] ──> Multi-temporal transition matrices & Growth probability grids
             │
             ▼
[ P4: Network Demand Estimation ] ──> Traffic density grids & Subscriber distribution models
             │
             ▼
[ P5: Cell Tower Planning ] ──> Candidate site screening & Coverage/gap analysis
             │
             ▼
[ P6: Platform Integration ] ──> PostGIS storage, Martin vector tiles, FastAPI, & React MapLibre UI
```

### Stage Details

- **P1: Imagery Preparation**
  - Ingests multi-spectral satellite imagery (e.g., Sentinel-2 or high-resolution open datasets).
  - Performs radiometric correction, cloud/shadow masking, co-registration, resampling, CRS harmonization, and tiling into normalized image chips.
- **P2: Building & Land Cover Mapping**
  - Applies computer vision models (e.g., U-Net, DeepLabV3+ implemented in PyTorch) for semantic segmentation of buildings, roads, vegetation, and bare land.
  - Generates accuracy metrics (Precision, Recall, IoU, F1) against ground truth validation sets.
- **P3: Urban Growth Prediction**
  - Compares multi-temporal land cover states to identify historic urban expansion vectors.
  - Generates predictive growth probability maps and spatial growth scenarios for future time horizons.
- **P4: Network Demand Estimation**
  - Correlates predicted urban growth and building density with estimated subscriber populations and traffic density.
  - Produces spatial demand heatmaps representing predicted busy-hour data throughput requirements.
- **P5: Cell Tower Planning**
  - Evaluates candidate tower locations against urban expansion zones, line-of-sight constraints, and current network gaps.
  - *Engineering boundary:* AI outputs serve as analytical screening recommendations and do not replace operator-grade radio frequency (RF) propagation engineering or regulatory validation.
- **P6: Platform Integration**
  - Aggregates validated vector features into PostgreSQL/PostGIS.
  - Streams vector tiles via Martin to the React + MapLibre frontend dashboard.
  - Exposes queryable scenario APIs via FastAPI.

---

## 5. Storage Strategy

To ensure scalability and performance, different data types use dedicated storage strategies:

1. **Vector & Tabular Data:**
   - Stored in **PostgreSQL + PostGIS**.
   - Includes administrative boundaries, building footprints, road vectors, candidate tower coordinates, and tabular summary metrics.
   - Indexed using spatial R-Tree indices (`GIST(geom)`).

2. **Large Raster Files:**
   - Raw and processed satellite imagery stored as **Cloud-Optimized GeoTIFFs (COGs)**.
   - Stored on disk or S3-compatible object storage (e.g., MinIO or AWS S3), rather than inside the relational database.
   - Spatially indexed via metadata footprints in PostGIS.

3. **Machine Learning Model Artifacts:**
   - Model weights (`.pt`, `.onnx`), training configs, and evaluation logs stored in dedicated model directories or managed via **MLflow**.
   - Excluded from Git via `.gitignore`.

4. **Provenance & Audit Metadata:**
   - Every run records source imagery metadata (date, provider, cloud cover %), model version, training hyperparameters, CRS, and checksums in database audit tables.

---

## 6. Security & Configuration Principles

1. **Environment Separation:**
   - All environment-dependent parameters (ports, database credentials, CORS origins) are loaded from `.env`.
   - `.env.example` provides safe default templates. Real secrets and passwords must never be committed to source control.
2. **Network Isolation:**
   - Docker Compose creates an isolated internal bridge network (`docker_default`).
   - Containers communicate via service names (`database`, `backend`) rather than exposed public IP addresses.
3. **Least Privilege:**
   - Database schemas isolate application-specific tables (`geoai` schema) from system schemas.
   - Production deployments will restrict database user permissions and enforce HTTPS/TLS across all public endpoints.
