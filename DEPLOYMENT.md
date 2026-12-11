# Deployment Guide

This portfolio is deployed on both **GitHub Pages** and **Netlify**.

## 🚀 GitHub Pages Deployment

### Automatic Deployment
The site automatically deploys to GitHub Pages when you push to the `main` or `master` branch.

### Setup Steps
1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under "Source", select **GitHub Actions**
4. The workflow file at `.github/workflows/deploy.yml` handles deployment automatically

### Live URL
Your site will be available at: `https://mayurhiware79.github.io/mayur-portfolio/`

---

## 🌐 Netlify Deployment

### Method 1: Automatic Deployment (Recommended)
1. Go to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub account
4. Select the `mayur-portfolio` repository
5. Netlify will automatically detect the `netlify.toml` configuration
6. Click **"Deploy site"**

### Method 2: Manual Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Configuration
The `netlify.toml` file includes:
- Static file serving from root directory
- SPA routing fallback to index.html
- Security headers
- Cache optimization for assets

---

## 📝 Making Updates

After making changes to your portfolio:

```bash
# Stage all changes
git add .

# Commit with a descriptive message
git commit -m "Update portfolio content"

# Push to GitHub
git push origin main
```

Both GitHub Pages and Netlify will automatically redeploy your site.

---

## 🔧 Local Development

```bash
# Start local development server
npm start

# Or
npm run dev
```

Access the site at `http://localhost:3000`

---

## ✅ Deployment Checklist

- [x] GitHub Actions workflow configured
- [x] Netlify configuration file created
- [x] Repository connected to both platforms
- [x] Security headers configured
- [x] Cache optimization enabled
- [x] SPA routing configured

---

## 📞 Support

If you encounter any issues:
- Check GitHub Actions tab for deployment logs
- Review Netlify deploy logs in your Netlify dashboard
- Ensure all file paths are correct and lowercase
