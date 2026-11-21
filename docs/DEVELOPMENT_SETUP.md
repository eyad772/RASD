# Development Environment Setup

> **GeoAI Urban Growth & Telecom Infrastructure Intelligence Platform**

This guide provides step-by-step instructions for running and validating the GeoAI development environment on your local machine.

---

## 1. Prerequisites

Make sure the following tools are installed and working:

| Tool | Recommended Version | Verification Command | Notes |
| :--- | :--- | :--- | :--- |
| **Windows** | Windows 10/11 with WSL 2 | `wsl --status` | Docker Desktop uses WSL 2 backend |
| **Docker Desktop** | Latest (Engine 24+) | `docker --version` | Ensure Linux engine is running |
| **Docker Compose** | v2.20+ | `docker compose version` | Included with Docker Desktop |
| **Git** | 2.x+ | `git --version` | Git for Windows |
| **VS Code** | Latest | `code --version` | Recommended IDE |

---

## 2. Environment Configuration

All service credentials, ports, and connection strings are configured using environment variables.

1. Navigate to the Docker infrastructure directory:
   ```powershell
   cd infrastructure\docker
   ```

2. Copy the sample environment file to create your local `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```

3. Open `.env` in an editor and configure your local settings:
   ```env
   POSTGRES_DB=geoai
   POSTGRES_USER=geoai
   POSTGRES_PASSWORD=your_secure_local_password
   POSTGRES_PORT=5432
   BACKEND_PORT=8000
   FRONTEND_PORT=3000
   MARTIN_PORT=3001
   ```

> **Security Note:** `.env` is ignored by Git and will never be committed to source control. Never commit real passwords or API keys to the repository.

---

## 3. Starting the Services

From the `infrastructure\docker` directory, build the container images and start all services in the background:

```powershell
# 1. Validate the configuration file syntax
docker compose config

# 2. Build images and start all containers in detached mode
docker compose up --build -d

# 3. Check container statuses
docker compose ps
```

The system will automatically initialize the database, execute `init-db.sql` to enable PostGIS extensions, and launch the backend, frontend, and vector tile server.

---

## 4. Service Endpoints & Verification

Once all containers are up and running, verify each component:

### 1. Web Application (Frontend)
- **URL:** [http://localhost:3000](http://localhost:3000)
- **Verification:** Open the URL in your web browser. You should see the GeoAI Platform dashboard page with a green "Connected" indicator showing backend connectivity.
- **PowerShell Check:**
  ```powershell
  Invoke-WebRequest -Uri http://localhost:3000 -UseBasicParsing | Select-Object StatusCode
  ```
  *(Expected: `200`)*

### 2. Backend API
- **Health Check URL:** [http://localhost:8000/health](http://localhost:8000/health)
- **Database Readiness URL:** [http://localhost:8000/health/ready](http://localhost:8000/health/ready)
- **API Documentation:** [http://localhost:8000/docs](http://localhost:8000/docs)
- **PowerShell Check:**
  ```powershell
  Invoke-RestMethod -Uri http://localhost:8000/health
  Invoke-RestMethod -Uri http://localhost:8000/health/ready
  ```
  *(Expected: `status: ok` and `database: connected`)*

### 3. Spatial Database (PostgreSQL + PostGIS)
- **Host / Port:** `localhost:5432`
- **Database:** `geoai` (or configured value in `.env`)
- **Verification Command:**
  ```powershell
  docker compose exec database psql -U geoai -d geoai -c "SELECT PostGIS_Full_Version();"
  ```
  *(Expected output confirms PostGIS version, GEOS, and PROJ support)*

### 4. Vector Tile Server (Martin)
- **Catalog URL:** [http://localhost:3001/catalog](http://localhost:3001/catalog)
- **PowerShell Check:**
  ```powershell
  Invoke-RestMethod -Uri http://localhost:3001/catalog
  ```
  *(Expected: JSON object containing available tile layer sources)*

---

## 5. Managing Logs & Stopping Services

### Viewing Container Logs
To inspect real-time logs across all services or for a specific container:

```powershell
# Stream all logs
docker compose logs -f

# Stream backend logs only
docker compose logs -f backend

# Stream database logs only
docker compose logs -f database
```

### Stopping Services
To gracefully stop all containers while preserving database data:

```powershell
docker compose down
```

### Clean Reset (Deleting Data Volume)
If you want to completely erase the local PostgreSQL data and re-initialize from scratch:

```powershell
docker compose down -v
```

> **Warning:** `-v` deletes the persistent Docker volume (`postgres_data`). Any data added to the local database will be lost.

---

## 6. Troubleshooting Common Issues

### Issue 1: Port Already in Use
- **Symptom:** Error stating `Bind for 0.0.0.0:5432 failed: port is already allocated`.
- **Cause:** A local PostgreSQL instance or another service is already using the port.
- **Fix:** In `.env`, change the conflicting port (e.g., change `POSTGRES_PORT=5432` to `POSTGRES_PORT=5433`), then re-run `docker compose up -d`.

### Issue 2: Docker Desktop Engine Not Running
- **Symptom:** `error during connect: This error may indicate that the docker daemon is not running`.
- **Fix:** Start Docker Desktop from the Windows Start menu and wait until the whale icon in the system tray shows "Engine running".

### Issue 3: DNS or Image Download Timeouts
- **Symptom:** `dial tcp: lookup production.cloudfront.docker.com: no such host`.
- **Fix:** This typically indicates a temporary DNS resolution issue. Ensure your internet connection is stable, flush DNS in PowerShell (`Clear-DnsClientCache`), and retry `docker compose build`.

### Issue 4: Database Password Changed in `.env` But Not Applied
- **Cause:** Changing `POSTGRES_PASSWORD` in `.env` does not alter an existing, already initialized PostgreSQL volume.
- **Fix:** Run `docker compose down -v` followed by `docker compose up -d` to create a fresh database volume with the updated credentials.
