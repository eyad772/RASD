# Development Environment Setup

> **GeoAI Urban Growth & Telecom Infrastructure Intelligence Platform**

This guide walks you through setting up the local development environment for the GeoAI platform.

---

## Prerequisites

Ensure the following tools are installed and working on your machine before proceeding.

| Tool             | Minimum Version | Verification Command       |
| ---------------- | --------------- | -------------------------- |
| Docker Desktop   | 20.x+           | `docker --version`         |
| Docker Compose   | v2.x+           | `docker compose version`   |
| Git              | 2.x+            | `git --version`            |
| WSL 2 (Windows)  | —               | `wsl --list --verbose`     |
| VS Code          | Latest           | `code --version`           |

### Installing Prerequisites

- **Docker Desktop**: Download from [docker.com](https://www.docker.com/products/docker-desktop/) and ensure WSL 2 backend is enabled.
- **Git**: Download from [git-scm.com](https://git-scm.com/downloads).
- **VS Code**: Download from [code.visualstudio.com](https://code.visualstudio.com/).

---

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd geoai-platform
```

### 2. Verify Your Environment

Run the following commands to confirm your tools are properly installed:

```powershell
docker --version
docker compose version
git --version
docker run hello-world
```

All commands should complete successfully without errors.

### 3. Configure Git (if not already done)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 4. Start Development Services

> 🚧 **Coming soon.** Docker Compose configurations will be added once the technology stack is finalized.

---

## Recommended VS Code Extensions

> Extensions will be recommended once the technology stack is decided. The following are general-purpose suggestions:

- **Docker** (`ms-azuretools.vscode-docker`) — Manage containers from VS Code.
- **Remote - WSL** (`ms-vscode-remote.remote-wsl`) — Develop inside WSL.
- **GitLens** (`eamodio.gitlens`) — Enhanced Git integration.
- **Markdown All in One** (`yzhang.markdown-all-in-one`) — Markdown authoring support.

---

## Troubleshooting

### Docker Desktop is not running

If `docker --version` succeeds but `docker run hello-world` fails, ensure Docker Desktop is running and the WSL 2 backend is enabled.

### WSL 2 integration issues

1. Open Docker Desktop → Settings → Resources → WSL Integration.
2. Ensure your preferred Linux distribution is enabled.
3. Restart Docker Desktop.

### Permission denied errors

On Windows, ensure your user account has been added to the `docker-users` group. You may need to log out and back in after the change.

---

## Next Steps

Once the technology stack is finalized, this document will be updated with:

- Language and framework installation steps.
- Database and service setup.
- Environment variable configuration.
- Running tests and linting.
