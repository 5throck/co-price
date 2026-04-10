# 🐳 AIG Pricing Management Simulation — Deployment Guide

This guide describes how to deploy the **AIG Pricing Management Simulation** externally or install it on a private server using Docker.

## 📋 Prerequisites
- **Docker** and **Docker Compose** installed on the host machine.
- A **Domain Name** (optional, for production HTTPS).
- **Google OAuth Credentials** (optional, for SSO login).

---

## 🚀 Rapid Installation (Docker)

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd Pricing
```

### 2. Configure Environment Variables
Copy the example template and fill in your specific values:
```bash
cp .env.example .env
```
Edit the `.env` file:
- `NEXTAUTH_URL`: Set to `http://localhost:9981` (local) or your domain `https://example.com`.
- `NEXTAUTH_SECRET`: Generate a safe random string.

### 3. Launch with Docker Compose
```bash
docker-compose up -d --build
```
The application will be accessible at `http://localhost:9981`.

---

## 🔒 Production Security (Recommended)

### 1. HTTPS with Reverse Proxy
It is HIGHLY recommended to run this behind a reverse proxy (Nginx, Caddy, or Cloudflare Tunnel) to handle SSL/TLS.
- Ensure `NEXTAUTH_URL` starts with `https://`.
- NextAuth will automatically enable secure cookie flags when HTTPS is detected.

### 2. Database Backups
All data is stored in the `./prisma/dev.db` file (mounted via Docker volume).
- Regularly back up this file to prevent data loss.

---

## 🛠️ Maintenance & Troubleshooting

### View Logs
```bash
docker logs -f pricing-simulation
```

### Update to Latest Version
```bash
git pull origin main
docker-compose up -d --build
```

### Health Check
Monitor the status via the health endpoint:
`http://localhost:9981/api/health`

---
© 2026 AIG Strategic Financial Intelligence Group.
