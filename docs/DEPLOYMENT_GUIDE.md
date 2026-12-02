# ÉLITE DENTAL CLINIC MANAGEMENT PLATFORM
## Production Deployment & Hosting Architecture Guide

This guide provides step-by-step instructions for deploying the **Élite Dental Clinic** Next.js App Router application to **Vercel**, **Hostinger VPS**, or **Hostinger Node.js Hosting**, along with Supabase production configuration and DNS management.

---

## 1. Environment Variables Configuration

Copy `.env.example` to `.env.local` or populate environment variables in your hosting provider dashboard:

```env
# Required Public Variables
NEXT_PUBLIC_SUPABASE_URL=https://yftudklziamoxyjeeytd.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_iYWpzhB7AdCfWF_ysA83GA_Afp-p2C9
NEXT_PUBLIC_SITE_URL=https://doctorclinic.com
NEXT_PUBLIC_APP_NAME=Élite Dental Atelier

# Server-Only Private Variables (NEVER expose to browser)
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
RESEND_API_KEY=re_123456789_your_resend_api_key
CLINIC_NOTIFICATION_EMAIL=concierge@doctorclinic.com
```

---

## 2. Option A: Deploying on Vercel (Recommended)

Vercel provides native zero-config deployment for Next.js App Router applications.

### Steps:
1. **Connect Repository**: Push your repository to GitHub, GitLab, or Bitbucket.
2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new) and select the repository.
   - Select Framework Preset: **Next.js**.
   - Node.js Version: **18.x** or **20.x**.
3. **Configure Environment Variables**:
   - Add all public and server environment variables listed above.
4. **Deploy**:
   - Click **Deploy**. Vercel will execute `npm run build` automatically.

---

## 3. Option B: Deploying on Hostinger VPS (Ubuntu / Nginx / PM2)

For Hostinger Virtual Private Servers (VPS):

### 1. Prerequisites Installation
Connect to your VPS via SSH and install Node.js 20, PM2, and Nginx:
```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx git
sudo npm install -g pm2
```

### 2. Clone & Build Application
```bash
cd /var/www
sudo git clone <your-git-repo-url> dental-admin
cd dental-admin
sudo npm install
sudo nano .env.local  # Paste production environment variables
sudo npm run build
```

### 3. Start Application with PM2
```bash
pm2 start npm --name "elite-dental" -- start
pm2 save
pm2 startup
```

### 4. Nginx Reverse Proxy Setup
Edit Nginx server block at `/etc/nginx/sites-available/default`:
```nginx
server {
    listen 80;
    server_name doctorclinic.com www.doctorclinic.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Reload Nginx:
```bash
sudo nginx -t && sudo systemctl reload nginx
```

---

## 4. DNS & SSL Setup for Custom Domain (`doctorclinic.com`)

### DNS Records Configuration:
In your domain registrar (Hostinger DNS / GoDaddy / Cloudflare):

| Type | Host / Name | Value / Target | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` | `76.76.21.21` (Vercel) or `YOUR_VPS_IP` | Automatic |
| **CNAME** | `www` | `cname.vercel-dns.com` or `@` | Automatic |

### Free SSL Certificate via Let's Encrypt (Hostinger VPS):
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d doctorclinic.com -d www.doctorclinic.com
```

---

## 5. Supabase Production Database Checklist

1. **Row Level Security (RLS)**: Ensure RLS is enabled on all tables (`appointments`, `patients`, `follow_ups`, `clinic_settings`, `profiles`).
2. **Realtime Publication**: Verify tables are added to Supabase Realtime publication (`supabase_realtime`).
3. **Database Backups**: Enable Daily Backups & Point-in-Time Recovery (PITR) in Supabase Dashboard.
