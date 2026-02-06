# 🚀 Deployment Guide - Mini CRM

This guide walks you through deploying your Mini CRM to various cloud platforms.

---

## Table of Contents
1. [Heroku Deployment](#heroku-deployment)
2. [Vercel + Render Deployment](#vercel--render-deployment)
3. [DigitalOcean Deployment](#digitalocean-deployment)
4. [AWS Deployment](#aws-deployment)
5. [Environment Variables](#environment-variables)
6. [Post-Deployment Checklist](#post-deployment-checklist)

---

## 🟣 Heroku Deployment

### Prerequisites
- Heroku account ([Sign up](https://heroku.com))
- Heroku CLI installed
- Git repository

### Step 1: Prepare Your App

Add `engines` to [package.json](package.json):
```json
{
  "engines": {
    "node": "18.x",
    "npm": "9.x"
  }
}
```

### Step 2: Install Heroku CLI

```bash
# Windows (using Chocolatey)
choco install heroku-cli

# macOS
brew tap heroku/brew && brew install heroku

# Or download from https://devcenter.heroku.com/articles/heroku-cli
```

### Step 3: Login and Create App

```bash
# Login to Heroku
heroku login

# Create a new app
heroku create mini-crm-your-name

# Add MongoDB addon (free tier)
heroku addons:create mongolab:sandbox
```

### Step 4: Set Environment Variables

```bash
heroku config:set JWT_SECRET=your_super_secret_key_here
heroku config:set NODE_ENV=production
```

MongoDB URI is automatically set by the addon.

### Step 5: Deploy

```bash
# Add Heroku remote
git remote add heroku https://git.heroku.com/mini-crm-your-name.git

# Push to Heroku
git push heroku main

# Open your app
heroku open
```

### Monitoring

```bash
# View logs
heroku logs --tail

# Check dyno status
heroku ps
```

---

## ⚡ Vercel + Render Deployment

This approach deploys frontend to Vercel and backend to Render.

### Part A: Deploy Backend to Render

#### Step 1: Prepare Backend

Create `render.yaml` in root:
```yaml
services:
  - type: web
    name: mini-crm-api
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: MONGODB_URI
        sync: false
      - key: JWT_SECRET
        generateValue: true
```

#### Step 2: Deploy to Render

1. Go to [Render Dashboard](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Fill in:
   - **Name**: mini-crm-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `MONGODB_URI` (your MongoDB Atlas URI)
   - `JWT_SECRET` (auto-generated or custom)
   - `NODE_ENV` = `production`
6. Click "Create Web Service"
7. Note your backend URL: `https://mini-crm-api.onrender.com`

### Part B: Deploy Frontend to Vercel

#### Step 1: Prepare Frontend

Update `client/.env.production`:
```env
REACT_APP_API_URL=https://mini-crm-api.onrender.com/api
```

Update `client/package.json` to use the URL:
```json
{
  "proxy": "https://mini-crm-api.onrender.com"
}
```

#### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to client folder
cd client

# Deploy
vercel

# Follow the prompts:
# - Setup and deploy? Y
# - Scope: Your account
# - Link to existing project? N
# - Project name: mini-crm
# - Directory: ./
# - Override settings? N
```

#### Step 3: Set Environment Variable

```bash
vercel env add REACT_APP_API_URL
# Enter: https://mini-crm-api.onrender.com/api
# Environment: Production
```

#### Step 4: Deploy to Production

```bash
vercel --prod
```

Your app will be live at: `https://mini-crm.vercel.app`

---

## 🌊 DigitalOcean Deployment

### Prerequisites
- DigitalOcean account
- SSH key configured

### Step 1: Create Droplet

1. Go to DigitalOcean Dashboard
2. Create Droplet:
   - **Image**: Ubuntu 22.04 LTS
   - **Plan**: Basic ($6/month)
   - **Datacenter**: Closest to you
   - **Authentication**: SSH Key
3. Note your droplet IP address

### Step 2: Connect and Setup

```bash
# Connect via SSH
ssh root@your_droplet_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-6.0.asc | gpg --dearmor -o /usr/share/keyrings/mongodb-server-6.0.gpg
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-6.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt update
apt install -y mongodb-org
systemctl start mongod
systemctl enable mongod

# Install PM2
npm install -g pm2

# Install Nginx
apt install -y nginx
```

### Step 3: Deploy Application

```bash
# Clone your repository
cd /var/www
git clone https://github.com/yourusername/mini-crm.git
cd mini-crm

# Install dependencies
npm install
cd client && npm install && npm run build
cd ..

# Create .env file
nano .env
# Add your environment variables, then save (Ctrl+X, Y, Enter)

# Start with PM2
pm2 start server.js --name mini-crm
pm2 save
pm2 startup
```

### Step 4: Configure Nginx

```bash
nano /etc/nginx/sites-available/mini-crm
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name your_domain.com;

    location / {
        root /var/www/mini-crm/client/build;
        try_files $uri /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and restart Nginx:
```bash
ln -s /etc/nginx/sites-available/mini-crm /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### Step 5: Setup SSL (Optional but Recommended)

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your_domain.com
```

---

## ☁️ AWS Deployment

### Using AWS Elastic Beanstalk

#### Step 1: Install EB CLI

```bash
pip install awsebcli
```

#### Step 2: Initialize EB

```bash
eb init

# Follow prompts:
# - Region: Your preferred region
# - Application name: mini-crm
# - Platform: Node.js
# - SSH: Yes
```

#### Step 3: Create Environment

```bash
eb create mini-crm-env

# Set environment variables
eb setenv MONGODB_URI=your_mongodb_uri JWT_SECRET=your_secret NODE_ENV=production
```

#### Step 4: Deploy

```bash
eb deploy
```

#### Step 5: Open Application

```bash
eb open
```

---

## 🔐 Environment Variables

### Required for All Deployments

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mini-crm

# Authentication
JWT_SECRET=your_super_long_random_secret_key_here

# Server
PORT=5000
NODE_ENV=production
```

### MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Whitelist IP: `0.0.0.0/0` (all IPs) for cloud deployments
5. Get connection string
6. Replace `<password>` with your database user password

### Generating Secure JWT Secret

```bash
# Linux/Mac
openssl rand -base64 64

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## ✅ Post-Deployment Checklist

### Testing
- [ ] Backend API health check works
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Can create leads
- [ ] Can view leads
- [ ] Can update leads
- [ ] Can delete leads
- [ ] Can add notes
- [ ] Statistics load correctly
- [ ] Search and filters work

### Security
- [ ] HTTPS enabled (SSL certificate)
- [ ] JWT secret is secure and not exposed
- [ ] Database credentials are secure
- [ ] CORS configured for your domain only
- [ ] Rate limiting enabled (optional)
- [ ] Input validation working

### Performance
- [ ] Frontend assets minified
- [ ] Gzip compression enabled
- [ ] Database indexed properly
- [ ] API response times acceptable

### Monitoring
- [ ] Error logging setup
- [ ] Uptime monitoring configured
- [ ] Database backups scheduled

---

## 🔧 Common Deployment Issues

### Issue: MongoDB Connection Failed

**Solution:**
```bash
# Check connection string format
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mini-crm?retryWrites=true&w=majority

# Verify IP whitelist in MongoDB Atlas
# Make sure 0.0.0.0/0 is whitelisted for cloud deployments
```

### Issue: Frontend Can't Connect to Backend

**Solution:**
```javascript
// Update API base URL in client/src/api.js
const API_URL = process.env.REACT_APP_API_URL || '/api';
```

### Issue: JWT Token Not Working

**Solution:**
```bash
# Ensure JWT_SECRET is set in production
# Generate new secret if needed
heroku config:set JWT_SECRET=$(openssl rand -base64 64)
```

### Issue: Build Fails on Heroku

**Solution:**
```json
// Add to package.json
{
  "scripts": {
    "heroku-postbuild": "cd client && npm install && npm run build"
  }
}
```

---

## 📊 Deployment Cost Comparison

| Platform | Free Tier | Paid (Starter) | Best For |
|----------|-----------|----------------|----------|
| **Heroku** | Yes (limited) | $7/month | Quick deployment |
| **Vercel + Render** | Yes | Free + $7/month | Modern stack |
| **DigitalOcean** | No | $6/month | Full control |
| **AWS** | 1 year free | Varies | Enterprise scale |

---

## 🎯 Recommended Deployment

### For Portfolio/Demo
**Vercel (Frontend) + Render (Backend) + MongoDB Atlas (Database)**
- ✅ Free tier available
- ✅ Easy setup
- ✅ Good performance
- ✅ Automatic deployments from Git

### For Production
**DigitalOcean Droplet**
- ✅ Full control
- ✅ Predictable pricing
- ✅ Better performance
- ✅ Can scale easily

---

## 📞 Support

If you encounter issues:
1. Check application logs
2. Verify environment variables
3. Test API endpoints individually
4. Check database connection
5. Review deployment platform documentation

---

## 🔄 Continuous Deployment

### Setup GitHub Actions for Auto-Deploy

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Heroku

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
```

---

**Your Mini CRM is now ready for the world! 🌍**

For questions, refer to the main [README.md](README.md) or open an issue on GitHub.
