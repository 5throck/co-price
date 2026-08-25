# Deployment & Production Guidelines v4.1 — AIG Tactical Standard

This document provides detailed instructions for deploying and maintaining the **AIG v4.1 Platform** in production environments, specifically focusing on containerization, proxy security, and interface configuration.

---

## 1. Network Interface Configuration

To ensure accessibility through Cloudflare Tunnels, Reverse Proxies, or Docker bridging, the application is configured to listen on all interfaces.

### **Development/Network Access**
The `dev` script in `package.json` includes the `-H 0.0.0.0` flag:
```bash
# Allows listening on 127.0.0.1 (Local) and 0.0.0.0 (Network)
npm run dev
```

---

## 2. Production Build: Standalone Mode

The application uses Next.js **Standalone Output Mode**, which generates a minimal production server containing only the necessary files for Node.js execution.

### **Building**
```bash
npm run build
```
The output will be located in `.next/standalone`. This directory is ready for deployment as a Docker image or a direct Node.js service.

### **Configuration**
In `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  output: 'standalone',
};
```

---

## 3. Security & Proxy Optimization (Cloudflare)

If the application is deployed behind a proxy (CDN/Tunnel), the authentication and routing layers must be synchronized.

### **3.1. Base URL Consistency**
The `NEXTAUTH_URL` environment variable MUST match the public HTTPS address exactly.
- **Correct**: `https://price.bizknights.org`
- **Incorrect**: `http://localhost:9981`

### **3.2. Proxy Header Trust**
The system is built on Next.js 16 and NextAuth v4. NextAuth v4 has no `trustHost` option (that is a NextAuth v5 concept); trusted hosts are instead derived from the `NEXTAUTH_URL` environment variable, which must be set to the public HTTPS origin so Cloudflare's forwarded hostname (`X-Forwarded-Host`) resolves correctly.

### **3.3. Dynamic Cookie Protocol**
The authentication engine automatically switches to a high-security cookie protocol when HTTPS is detected:
- **Prefixes**: `__Secure-` for sessions and `__Host-` for CSRF markers.
- **Attributes**: `Secure: true`, `SameSite: 'Lax'`.
- **HMR Support**: The `allowedDevOrigins` in `next.config.ts` permits developer tools (Hot Module Replacement) to function across the production domain during staging/preview phases.

---

## 4. Manual Installation & Troubleshooting

### **Manual Setup**
```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma Client
npx prisma generate

# 3. Synchronize Database (SQLite)
npx prisma db push
```

### **Troubleshooting (Common Issues)**

#### **EADDRINUSE (Port occupied)**
If port `9981` is already in use, find the process and kill it:
```bash
lsof -i :9981
kill -9 <PID>
```

#### **UnauthorizedAccess (Windows PowerShell)**
If you encounter execution policy errors:
- Run PowerShell as **Administrator**.
- Execute: `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`

#### **Auth Loop (Login Persistence)**
If logging in results in a redirect back to `/login`:
1. Ensure `NEXTAUTH_URL` starts with `https`.
2. Clear browser cookies for the specific domain (`__Secure-` cookies from previous HTTP sessions can conflict).

---
*Last updated: 2026-04-10 | Agent Architecture Group*
