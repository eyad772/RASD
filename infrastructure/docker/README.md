# Infrastructure — Docker Development Environment

This directory contains the Docker Compose configuration and supporting assets to run the GeoAI platform services locally.

---

## Services Overview

| Container Name | Service | Base Image | Port Mapping | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `geoai-database` | `database` | `postgis/postgis:16-3.4` | `5432:5432` | PostgreSQL with PostGIS extension for spatial vector data |
| `geoai-backend` | `backend` | Custom (`python:3.12-slim`) | `8000:8000` | FastAPI application server with health checks |
| `geoai-frontend` | `frontend` | Custom (`node:20` + `nginx:1.27`) | `3000:80` | React web application served via Nginx reverse proxy |
| `geoai-martin` | `martin` | `ghcr.io/maplibre/martin:v0.15.0` | `3001:3000` | High-performance vector tile server (MVT) |

---

## Directory Contents

- **`docker-compose.yml`**: Defines the services, networks, volumes, health checks, and startup order.
- **`.env.example`**: Template environment variables for local configuration.
- **`init-db.sql`**: Database startup script to ensure PostGIS extensions and application schemas exist.

---

## Quick Start

1. Create your local environment file:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Start the services:
   ```powershell
   docker compose up --build -d
   ```
3. Stop the services:
   ```powershell
   docker compose down
   ```

For detailed setup instructions and troubleshooting, see [DEVELOPMENT_SETUP.md](../../docs/DEVELOPMENT_SETUP.md).
